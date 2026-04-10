from django.db import models
from rbac.models import User
from products.models import MenuItem
from tables.models import Table


class Order(models.Model):

    STATUS_CHOICES = [
        ("processing", "Processing"),
        ("Done", "Done"),
    ]

    PAYMENT_STATUS_CHOICES = [
        ("unpaid", "Unpaid"),
        ("paid", "Paid"),
        ("failed", "Failed"),
    ]

    table = models.ForeignKey(
        Table,
        to_field="code",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="orders"
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="processing"
    )

    payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS_CHOICES,
        default="unpaid"
    )

    total_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    stripe_session_id = models.CharField(
        max_length=255,
        blank=True,
        null=True
    )

    paid_at = models.DateTimeField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order #{self.id} - {self.table.name}"


class OrderItem(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("preparing", "Preparing"),
        ("done", "Done"),
    ]

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name="items"
    )

    menu_item = models.ForeignKey(
        MenuItem,
        on_delete=models.CASCADE
    )

    quantity = models.PositiveIntegerField(default=1)

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0 
    )
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    chef = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, limit_choices_to={"role": "chef"})
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.menu_item.name} x {self.quantity}"
    
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.order.items.filter(status__in=["pending", "preparing"]).exists():
            self.order.status = "processing"
        else:
            self.order.status = "done"
        self.order.save()

from django.db import models
from orders.models import Order

class Payment(models.Model):

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("succeeded", "Succeeded"),
        ("failed", "Failed"),
    ]

    
    PAYMENT_METHOD_CHOICES = [
        ("cash", "Cash"),
        ("stripe", "Stripe"),
    ]

    order = models.OneToOneField(
        Order,
        on_delete=models.CASCADE,
        related_name="payment"
    )

    method = models.CharField(
        max_length=20,
        choices=PAYMENT_METHOD_CHOICES,
        default="cash"
    )

    stripe_payment_intent = models.CharField(max_length=255, blank=True)

    amount = models.DecimalField(max_digits=10, decimal_places=2)

    currency = models.CharField(max_length=10, default="usd")

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Payment for Order {self.order.id} - {self.status}"

from rest_framework import serializers
from orders.models import Order, OrderItem
from products.models import MenuItem
from products.serializers import MenuItemSerializer
from rbac.serializers import UserSerializer
from tables.models import Table
from tables.serializers import TableSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    menu_item = MenuItemSerializer(read_only=True)
    chef = UserSerializer(read_only=True)
    class Meta:
        model = OrderItem
        fields = ["id", "menu_item", "quantity", "price", "status", "chef", "created_at", "updated_at"]
        read_only_fields = ["price", "chef"]

class OrderItemUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = "__all__"

    def update(self, instance, validated_data):
        user = self.context["request"].user
        if user.role == "chef" and instance.chef is None:
            instance.chef = user
        return super().update(instance, validated_data)
    
class OrderItemCreateSerializer(serializers.ModelSerializer):
    menu_item = serializers.PrimaryKeyRelatedField(
        queryset=MenuItem.objects.all()
    )

    class Meta:
        model = OrderItem
        fields = ["menu_item", "quantity"] 

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemCreateSerializer(many=True, write_only=True)
    items_detail = OrderItemSerializer(source="items", many=True, read_only=True)
    # items = OrderItemCreateSerializer(many=True)
    table = serializers.SlugRelatedField(
        queryset=Table.objects.all(),
        slug_field="code",
        write_only=True
    )

    table_detail = TableSerializer(source="table", read_only=True)
    class Meta:
        model = Order
        fields = [
            "id",
            "table",
            "table_detail",
            "status",
            "payment_status",
            "total_price",
            "items",
            "items_detail",
            "created_at",
            "updated_at"
        ]
        read_only_fields = [
            "payment_status",
            "total_price",
        ]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        request = self.context.get('request')

        if request and request.user.is_authenticated:
            user = request.user

            if user.role == "tenantAdmin":
                tenant_admin = user
            elif user.role == "waiter":
                tenant_admin = user.created_by  # waiter

            self.fields['table'].queryset = Table.objects.filter(
                tenant_admin=tenant_admin
            )

    def create(self, validated_data):
        items_data = validated_data.pop("items")
        request = self.context["request"]

        order = Order.objects.create(
            table=validated_data.get("table"),
            status="pending",
            payment_status="unpaid",
        )

        total_price = 0

        for item in items_data:
            menu_item = item["menu_item"]
            quantity = item["quantity"]
            price = menu_item.price

            total_price += price * quantity

            OrderItem.objects.create(
                order=order,
                menu_item=menu_item,
                quantity=quantity,
                price=price
            )

        order.total_price = total_price
        order.save()

        return order

from rest_framework import serializers

from orders.serializers import OrderSerializer
from .models import Payment

class PaymentSerializer(serializers.ModelSerializer):
    order = OrderSerializer(read_only=True)
    class Meta:
        model = Payment
        fields = "__all__"
        read_only_fields = ["status", "stripe_payment_intent"]

from django.shortcuts import render
from requests import Response
from rest_framework import generics
from config.permissions import OwnerOrAdminPermission
from orders.models import Order, OrderItem
from orders.serializers import OrderItemSerializer, OrderItemUpdateSerializer, OrderSerializer
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from rest_framework.filters import SearchFilter


class OrderListCreateView(generics.ListCreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    filter_backends = [SearchFilter]
    search_fields = ["table__name", "payment_status", "status"]

    def get_queryset(self):
        user = self.request.user
        try:
            if user.is_superuser:
                return Order.objects.all()

            if user.role == "tenantAdmin":
                return Order.objects.filter(
                    table__tenant_admin=user
                )

            if user.role in ["waiter", "chef"]:
                return Order.objects.filter(
                    table__tenant_admin=user.created_by
                )
            return Order.objects.none()
            
        except:
            return Order.objects.none()


class OrderDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated, OwnerOrAdminPermission]

    def get_queryset(self):
        user = self.request.user

        if user.is_superuser:
            return Order.objects.all()

        if user.role == "admin":
            return Order.objects.filter(
                table__tenant_admin=user
            )

        if user.role == "tenantAdmin":
            return Order.objects.filter(table__tenant_admin=user)

        if user.role in ["staff", "chef"]:
            return Order.objects.filter(
                table__tenant_admin=user.created_by
            )

        return Order.objects.none()
    
class OrderItemListView(generics.ListAPIView):
    queryset = OrderItem.objects.all()
    serializer_class = OrderItemSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [SearchFilter]
    search_fields = ["menu_item__name", "status", "chef__username"]

    def get_queryset(self):
        user = self.request.user

        if user.is_superuser:
            return OrderItem.objects.all()

        if user.role == "tenantAdmin":
            return OrderItem.objects.filter(
                order__table__tenant_admin=user
            )

        if user.role in ["chef", "waiter"]:
            return OrderItem.objects.filter(
                order__table__tenant_admin=user.created_by
            )

        return OrderItem.objects.none()


class OrderItemDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = OrderItem.objects.all()
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.request.method in ["PATCH", "PUT"]:
            return OrderItemUpdateSerializer
        return OrderItemSerializer
    
    def destroy(self, request, *args, **kwargs):
        user = request.user

        if user.role == "chef":
            return Response(
                {"error": "Chef cannot delete order item"},
                status=403
            )

        return super().destroy(request, *args, **kwargs)
    
    def get_queryset(self):
        user = self.request.user

        if user.is_superuser:
            return OrderItem.objects.all()

        if user.role == "tenantAdmin":
            return OrderItem.objects.filter(
                order__table__tenant_admin=user
            )

        if user.role in ["chef", "waiter"]:
            return OrderItem.objects.filter(
                order__table__tenant_admin=user.created_by
            )

        return OrderItem.objects.none()

from django.utils import timezone
import stripe
from django.conf import settings
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.filters import SearchFilter
from orders.models import Order
from payments.services import PaymentService
from .models import Payment
from .serializers import PaymentSerializer
from rest_framework.decorators import api_view, permission_classes

stripe.api_key = settings.STRIPE_SECRET_KEY

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def mark_order_paid(request, pk):
    try:
        order = Order.objects.get(pk=pk)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)

    user = request.user
    if user.role not in ["tenantAdmin", "waiter"]:
        return Response({"error": "Permission denied"}, status=403)

    order.payment_status = "paid"
    order.paid_at = timezone.now()
    order.save()

    payment, created = Payment.objects.get_or_create(
        order=order,
        defaults={
            "amount": order.total_price,
            "status": "succeeded"
        }
    )

    if not created:
        payment.status = "succeeded"
        payment.amount = order.total_price
        payment.save()

    return Response({
        "message": "Order marked as paid (cash)"
    })

class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [SearchFilter]
    search_fields = ["status", "amount"]

    def get_queryset(self):
        user = self.request.user
        if user.is_superuser or user.role == "admin":
            return Payment.objects.all()
        return Payment.objects.filter(order__table__tenant_admin=user)

    def create(self, request, *args, **kwargs):
        order_id = request.data.get("order")

        try:
            order = Order.objects.get(id=order_id)
        except Order.DoesNotExist:
            return Response({"error": "Order not found"}, status=404)

        # Multi-tenant check
        if order.table.tenant_admin != request.user:
            return Response({"error": "Not your order"}, status=403)

        amount = int(order.total_price * 100)

        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency="usd",
            metadata={
                "order_id": str(order.id),
                "user_id": str(request.user.id),
            }
        )

        payment = Payment.objects.create(
            order=order,
            amount=amount,
            stripe_payment_intent=intent.id
        )

        return Response({
            "client_secret": intent.client_secret,
            "payment_id": payment.id
        })
    

@api_view(['POST'])
@permission_classes([AllowAny])  # public QR
def create_payment_intent(request):
    items = request.data.get("items", [])
    table = request.data.get("table")

    if not items or not table:
        return Response({"error": "Invalid data"}, status=400)

    try:
        intent = PaymentService.create_payment_intent(table, items)

        return Response({
            "client_secret": intent.client_secret
        })

    except Exception as e:
        return Response({"error": str(e)}, status=500)

import stripe
import json
from django.conf import settings
from orders.models import Order, OrderItem
from products.models import MenuItem
from .models import Payment

stripe.api_key = settings.STRIPE_SECRET_KEY


class PaymentService:

    @staticmethod
    def calculate_total(items):
        total = 0

        for item in items:
            menu_item = MenuItem.objects.get(id=item["menu_item"])
            total += menu_item.price * item["quantity"]

        return total

    # CREATE STRIPE PAYMENT INTENT
    @staticmethod
    def create_payment_intent(table, items):
        total = PaymentService.calculate_total(items)

        intent = stripe.PaymentIntent.create(
            amount=int(total * 100),
            currency="usd",
            metadata={
                "table": str(table),
                "items": json.dumps(items),
            }
        )

        return intent

    # CREATE ORDER AFTER PAYMENT SUCCESS
    @staticmethod
    def create_order_from_payment(intent):
        metadata = intent["metadata"]

        table = metadata.get("table")
        items = json.loads(metadata.get("items", "[]"))

        # prevent from duplicate webhook
        if Payment.objects.filter(stripe_payment_intent=intent["id"]).exists():
            return None

        order = Order.objects.create(
            table_id=table,
            payment_status="paid",
            status="pending"
        )

        total_price = 0

        for item in items:
            menu_item = MenuItem.objects.get(id=item["menu_item"])
            price = menu_item.price

            OrderItem.objects.create(
                order=order,
                menu_item=menu_item,
                quantity=item["quantity"],
                price=price
            )

            total_price += price * item["quantity"]

        order.total_price = total_price
        order.save()

        Payment.objects.create(
            order=order,
            amount=total_price,
            stripe_payment_intent=intent["id"],
            status="succeeded",
            method="stripe"
        )

        return order

@csrf_exempt
def stripe_webhook(request):
    payload = request.body
    sig_header = request.META.get("HTTP_STRIPE_SIGNATURE")
    endpoint_secret = settings.STRIPE_WEBHOOK_SECRET

    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, endpoint_secret
        )
    except Exception:
        return HttpResponse(status=400)

    # PAYMENT SUCCESS
    if event["type"] == "payment_intent.succeeded":
        intent = event["data"]["object"]

        PaymentService.create_order_from_payment(intent)

    return HttpResponse(status=200)

import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Plus, Minus, Star, Clock, MapPin, LayoutGrid, X, ChevronRight } from 'lucide-react';
import { usePostNewOrder } from '../services/orders-service';
import { useAlert } from '../contexts/alert-context';
import { ROUTE_PATHS } from '../routes/route-path';
import { usePublicMenu } from '../services/public-category-menu-service';
import type { MenuItem } from '../components/ui-base/table/rows/orders-table-row';
import PaymentCardForm from '../components/payment-card';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useCreatePaymentIntent } from '../services/payments-service';

const PublicOrderPage = () => {
    const navigate = useNavigate();
    const { showError, showSuccess } = useAlert();
    const [searchParams] = useSearchParams();
    const [isPaymentSelectOpen, setIsPaymentSelectOpen] = useState(false);
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const code = searchParams.get('code') || '';
    const { data, isLoading } = usePublicMenu(code);
    const { mutate: postNewOrder } = usePostNewOrder();
    const { mutateAsync: createIntent } = useCreatePaymentIntent();
    const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

    // --- STATES ---
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<{ name: string; id: null | string | number }>({
        name: 'All',
        id: null,
    });
    const [isCatMenuOpen, setIsCatMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cart, setCart] = useState([]);

    // --- LOGIC: FILTER PRODUCTS ---
    const filteredProducts = useMemo(() => {
        if (!data?.menu_items) return [];
        let items = data.menu_items;

        if (activeCategory.id) {
            items = items.filter((i) => i.category === activeCategory.id);
        }

        if (searchQuery) {
            items = items.filter((i) => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }
        return items;
    }, [data, activeCategory, searchQuery]);

    // --- LOGIC: CART ACTIONS ---
    const handleUpdateCart = (product: MenuItem, delta: number) => {
        setCart((prev: any) => {
            const existing = prev.find((item: MenuItem) => item.id === product.id);
            if (existing) {
                const newQty = existing.quantity + delta;
                return newQty <= 0
                    ? prev.filter((item: any) => item.id !== product.id)
                    : prev.map((item: any) => (item.id === product.id ? { ...item, quantity: newQty } : item));
            }
            return delta > 0 ? [...prev, { ...product, quantity: 1 }] : prev;
        });
    };

    const totalAmount = useMemo(() => cart.reduce((sum, item: any) => sum + item.price * item.quantity, 0), [cart]);

    const handleConfirmOrder = () => {
        if (!cart.length) return;
        setIsPaymentSelectOpen(true);
    };

    const handleCashOrder = () => {
        setIsPaymentSelectOpen(false);
        setIsCartOpen(false);
        console.log('Paid with cash');
        if (!cart.length) return;
        const payload = {
            table: code,
            items: cart.map((item: any) => ({
                menu_item: item.id,
                quantity: item.quantity,
            })),
        };

        postNewOrder(payload, {
            onSuccess: () => {
                setCart([]);
                showSuccess('Order created successfully');
            },
            onError: () => showError('Failed to create order'),
        });
    };

    const handleCardOrder = async () => {
        setIsPaymentSelectOpen(false);
        setIsCartOpen(false);
        setIsPaymentOpen(true);
        console.log('Paid with Card');
        try {
            const data = await createIntent({
                table: code,
                items: cart.map((item: any) => ({
                    menu_item: item.id,
                    quantity: item.quantity,
                })),
            });

            setClientSecret(data.client_secret);
            setIsPaymentOpen(true);
        } catch (err) {
            showError('Failed to init payment');
        }
    };

    if (isLoading)
        return (
            <div className="min-h-screen flex items-center justify-center font-black animate-pulse text-[#80af33]">
                LOADING MENU...
            </div>
        );

    return (
        <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#121212]">
            {/* --- HEADER --- */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
                <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 h-20 flex items-center gap-4">
                    {/* TABLE INDICATOR */}
                    <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-100 rounded-2xl shrink-0">
                        <MapPin size={16} className="text-[#80af33]" />
                        <div className="flex flex-col">
                            <span className="text-[9px] font-black uppercase text-gray-400 leading-none">Table</span>
                            <span className="font-black text-sm uppercase">#{code || 'N/A'}</span>
                        </div>
                    </div>

                    {/* SEARCH BAR */}
                    <div className="flex-1 relative ml-2 group">
                        <Search
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#80af33]"
                            size={18}
                        />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search dishes..."
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#80af33]/20 focus:ring-4 focus:ring-[#80af33]/5 outline-none transition-all text-sm font-medium"
                        />
                    </div>

                    {/* CART TOGGLE */}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative w-12 h-12 flex items-center justify-center bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-[#80af33] transition-all"
                    >
                        <ShoppingBag size={20} />
                        {cart.length > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-red text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                                {cart.reduce((a: any, b: any) => a + b.quantity, 0)}
                            </span>
                        )}
                    </button>
                </div>
            </header>

            <main className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-8">
                {/* CATEGORY SELECTOR */}
                <div className="flex items-center gap-4 mb-10 bg-[#FAFAFA]/90 backdrop-blur-md py-2">
                    <div className="flex-1 flex gap-3 overflow-x-auto no-scrollbar scroll-smooth">
                        <button
                            onClick={() => setActiveCategory({ name: 'All', id: null })}
                            className={`px-8 py-3 rounded-full font-bold text-xs whitespace-nowrap transition-all uppercase tracking-widest
                                ${!activeCategory.id ? 'bg-[#121212] text-white shadow-xl' : 'bg-white text-gray-400 border border-gray-100'}`}
                        >
                            All
                        </button>
                        {data?.categories?.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory({ name: cat.name, id: cat.id })}
                                className={`px-8 py-3 rounded-full font-bold text-xs whitespace-nowrap transition-all uppercase tracking-widest
                                    ${activeCategory.id === cat.id ? 'bg-[#121212] text-white shadow-xl' : 'bg-white text-gray-400 border border-gray-100'}`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => setIsCatMenuOpen(true)}
                        className="w-12 h-12 shrink-0 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm"
                    >
                        <LayoutGrid size={20} />
                    </button>
                </div>

                {/* PRODUCT GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map((item: any) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 group"
                        >
                            <div className="relative h-60 overflow-hidden m-3 rounded-4xl">
                                {item.image_url ? (
                                    <img
                                        src={item.image_url || '/placeholder-food.jpg'}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                ) : (
                                    <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold">
                                        No Image
                                    </p>
                                )}
                            </div>
                            <div className="p-6 pt-2">
                                <h3 className="text-xl font-extrabold mb-4 line-clamp-1">{item.name}</h3>
                                <div className="flex items-center justify-between ">
                                    <span className="text-2xl font-black tracking-tighter">
                                        {item.price.toLocaleString()}đ
                                    </span>
                                    <button
                                        onClick={() => {
                                            handleUpdateCart(item, 1);
                                        }}
                                        className="cursor-pointer w-12 h-12 bg-[#80af33] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-100 hover:scale-110 active:scale-95 transition-all"
                                    >
                                        <Plus size={22} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* --- CATEGORY OVERLAY --- */}
            {isCatMenuOpen && (
                <div className="fixed inset-0 z-100 bg-white p-8 animate-in slide-in-from-bottom duration-300 overflow-y-auto">
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-3xl font-black uppercase tracking-tighter italic">Menu Categories</h2>
                        <button
                            onClick={() => setIsCatMenuOpen(false)}
                            className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"
                        >
                            <X />
                        </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {data?.categories?.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => {
                                    setActiveCategory({ name: cat.name, id: cat.id });
                                    setIsCatMenuOpen(false);
                                }}
                                className={`p-10 rounded-[2.5rem] border-2 transition-all flex flex-col items-center gap-4
                                    ${activeCategory.id === cat.id ? 'border-[#80af33] bg-green-50' : 'border-gray-50 bg-gray-50'}`}
                            >
                                <span className="font-black text-sm uppercase">{cat.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* --- CART DRAWER --- */}
            <div className={`fixed inset-0 z-100 transition-all duration-500 ${isCartOpen ? 'visible' : 'invisible'}`}>
                <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
                <aside
                    className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    <div className="flex flex-col h-full p-8">
                        <div className="flex justify-between items-center mb-10">
                            <h2 className="text-3xl font-black tracking-tighter">My Order</h2>
                            <button onClick={() => setIsCartOpen(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-6 no-scrollbar">
                            {cart.map((item: any) => (
                                <div key={item.id} className="flex gap-4 items-center">
                                    <img src={item.image} className="w-20 h-20 rounded-2xl object-cover" alt="" />
                                    <div className="flex-1">
                                        <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                                        <p className="text-[#80af33] font-black">{item.price.toLocaleString()}đ</p>
                                    </div>
                                    <div className="flex items-center bg-gray-50 rounded-xl p-1">
                                        <button
                                            onClick={() => handleUpdateCart(item, -1)}
                                            className="p-2 hover:text-red-500"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="mx-2 text-sm font-black">{item.quantity}</span>
                                        <button
                                            onClick={() => handleUpdateCart(item, 1)}
                                            className="p-2 hover:text-green-500"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10 pt-8 border-t space-y-6">
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-gray-400">Total</span>
                                <span className="text-4xl font-black tracking-tighter">
                                    {totalAmount.toLocaleString()}đ
                                </span>
                            </div>
                            <button
                                onClick={handleConfirmOrder}
                                disabled={cart.length === 0}
                                className="w-full py-5 bg-[#121212] text-white font-black rounded-3xl shadow-2xl disabled:opacity-20 transition-all flex items-center justify-center gap-3 group"
                            >
                                CONFIRM ORDER{' '}
                                <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>
                    </div>
                </aside>
            </div>

            {isPaymentSelectOpen && (
                <div className="fixed inset-0 z-[200]">
                    {/* overlay */}
                    <div
                        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
                        onClick={() => setIsPaymentSelectOpen(false)}
                    />

                    {/* modal */}
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                        <div className="w-full max-w-sm bg-white rounded-[2.5rem] p-8 shadow-2xl border border-gray-100 space-y-6 animate-in zoom-in-95">
                            {/* header */}
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-black">Select Payment</h2>
                                <button onClick={() => setIsPaymentSelectOpen(false)}>
                                    <X />
                                </button>
                            </div>

                            {/* total */}
                            <div className="text-center">
                                <p className="text-gray-400 text-sm">Total</p>
                                <p className="text-3xl font-black text-[#80af33]">{totalAmount.toLocaleString()}đ</p>
                            </div>

                            {/* cash button */}
                            <button
                                onClick={handleCashOrder}
                                className="w-full py-4 bg-gray-100 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                            >
                                💵 Pay with Cash
                            </button>

                            {/* card button */}
                            <button
                                onClick={handleCardOrder}
                                className="w-full py-4 bg-[#80af33] text-white rounded-2xl font-bold shadow-lg hover:scale-105 active:scale-95 transition-all"
                            >
                                💳 Pay with Card
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isPaymentOpen && clientSecret && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <PaymentCardForm
                        clientSecret={clientSecret}
                        onClose={() => setIsPaymentOpen(false)}
                        onSuccess={() => {
                            postNewOrder(
                                {
                                    table: code,
                                    // method: 'card',
                                    // payment_status: 'paid',
                                    items: cart.map((item: any) => ({
                                        menu_item: item.id,
                                        quantity: item.quantity,
                                    })),
                                },
                                {
                                    onSuccess: () => {
                                        setCart([]);
                                        showSuccess('Payment success and order created!');
                                    },
                                    onError: () => showError('Payment success but failed to create order'),
                                },
                            );
                        }}
                    />
                </Elements>
            )}
        </div>
    );
};

export default PublicOrderPage;