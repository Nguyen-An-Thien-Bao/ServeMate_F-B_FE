import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import BaseButton from '../components/ui-base/base-button';
import { CustomSearchInput } from '../components/ui-base/base-search-input';
import ProductCard from '../components/ui-base/product-card';
import { useAlert } from '../contexts/alert-context';
import type { MenuItem } from '../components/ui-base/table/rows/orders-table-row';
import { ROUTE_PATHS } from '../routes/route-path';
import { usePostNewOrder } from '../services/orders-service';
import { usePublicMenu } from '../services/public-category-menu-service';

const CartListView = ({ cart, totalAmount, onRemove, onCreate }: any) => {
    const hasItems = cart.length > 0;

    return (
        <div className="h-full flex flex-col rounded-2xl border shadow-sm bg-white overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-800 uppercase">Selected:</span>
                    {hasItems && (
                        <span className="bg-stroke-brand-primary text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                            {cart.length}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-gray-50/50">
                {hasItems ? (
                    cart.map((item: any) => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
                        >
                            <div className="flex-1 pr-3">
                                <h4 className="text-sm font-bold text-gray-800 line-clamp-1">
                                    {item.name} x {item.quantity}
                                </h4>
                                <p className="text-stroke-bg-stroke-brand-primary font-black text-xs mt-1">
                                    Price: {(item.price * item.quantity).toLocaleString()}
                                </p>
                            </div>

                            <button
                                onClick={() => onRemove(item.id)}
                                className="cursor-pointer hover:opacity-50 w-9 h-9 flex items-center justify-center rounded-xl bg-red-50 text-red-600 active:bg-red-600 active:text-white transition-all"
                            >
                                ✕
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-300 italic text-sm">
                        Empty Now
                    </div>
                )}
            </div>

            <div className="p-4 border-t bg-white">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Total Price:</span>
                    <span className="text-2xl font-black text-stroke-bg-stroke-brand-primary">
                        {totalAmount.toLocaleString()}
                    </span>
                </div>

                <button
                    disabled={!hasItems}
                    onClick={onCreate}
                    className={`w-full py-4 rounded-2xl font-black text-sm transition-all
                        ${hasItems ? 'bg-stroke-brand-primary text-white' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                >
                    {hasItems ? 'Create Now' : 'Not Selected Yet'}
                </button>
            </div>
        </div>
    );
};

function PublicOrder() {
    const navigate = useNavigate();
    const { showError, showSuccess } = useAlert();
    const [searchParams] = useSearchParams();
    const code = searchParams.get('code') || '';

    const { data, isLoading } = usePublicMenu(code);

    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<{
        cateName: string;
        id: number | null;
    }>({
        cateName: 'All',
        id: null,
    });

    const [cart, setCart] = useState<any[]>([]);
    const { mutate: postNewOrder } = usePostNewOrder();

    const totalAmount = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

    // ✅ filter products từ public API
    const filteredProducts = useMemo(() => {
        if (!data?.menu_items) return [];

        let items = data.menu_items;

        if (activeCategory.id) {
            items = items.filter((i: any) => i.category === activeCategory.id);
        }

        if (searchQuery) {
            items = items.filter((i: any) => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        return items;
    }, [data, activeCategory, searchQuery]);

    const handleRemoveFromCart = (id: number) => {
        setCart((prev) =>
            prev
                .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
                .filter((item) => item.quantity > 0),
        );
    };

    const handleAddToCart = (product: any) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);

            if (existing) {
                return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
            }

            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const handleCreate = () => {
        if (!cart.length) return;

        const payload = {
            table: code, // 🔥 dùng luôn code từ QR
            items: cart.map((item) => ({
                menu_item: item.id,
                quantity: item.quantity,
            })),
        };

        postNewOrder(payload, {
            onSuccess: () => {
                setCart([]);
                showSuccess('Create successfully');
                navigate(ROUTE_PATHS.ORDER);
            },
            onError: () => showError('Create failed'),
        });
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="w-full min-h-full flex flex-col gap-y-4">
            <div className="flex flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-x-2">
                    <h3 className="mb-1 typo-h3 text-fill-white ">Create Order</h3>
                </div>
                <div className="flex gap-x-4 items-center justify-end">
                    <BaseButton onClick={handleCreate} className="text-sm! w-30 py-3.5 h-10 font-semibold!" bsize="sm">
                        Create
                    </BaseButton>
                </div>
            </div>

            <div className="flex-1 lg:max-h-[calc(100vh-110px)] flex flex-col gap-y-4">
                <div className="bg-white w-full p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-4">
                    <CustomSearchInput
                        placeholder="Search for dishes..."
                        value={searchQuery}
                        onChange={setSearchQuery}
                    />
                </div>

                <div className="min-h-[800px] flex flex-col lg:flex-row lg:flex-1 gap-4 overflow-hidden h-full">
                    <div className="flex flex-3 lg:flex-4 gap-4 overflow-hidden">
                        <div className="w-1/4 max-h-[800px] lg:max-h-full lg:w-1/5 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
                            <div className="p-4 border-b bg-gray-50 font-bold text-black text-[10px] lg:text-xs uppercase">
                                Category
                            </div>
                            <div className="flex-1 overflow-y-auto">
                                <button
                                    onClick={() => setActiveCategory({ cateName: 'All', id: null })}
                                    className={`w-full font-semibold p-3 text-left capitalize ${
                                        activeCategory.cateName === 'All'
                                            ? 'bg-blue-50 text-stroke-brand-primary border-l-3 border-stroke-brand-primary'
                                            : ''
                                    }`}
                                >
                                    All
                                </button>

                                {data?.categories?.map((cat: any) => (
                                    <button
                                        key={cat.id}
                                        onClick={() =>
                                            setActiveCategory({
                                                cateName: cat.name,
                                                id: cat.id,
                                            })
                                        }
                                        className={`w-full font-semibold p-3 text-left capitalize ${
                                            activeCategory.id === cat.id
                                                ? 'bg-blue-50 text-stroke-brand-primary border-l-3 border-stroke-brand-primary'
                                                : ''
                                        }`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="w-4/5 max-h-[800px] lg:max-h-full lg:w-full bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
                            <div className="p-4 border-b flex justify-between items-center">
                                <h2 className="font-bold text-base lg:text-lg">{activeCategory.cateName}</h2>
                                <span className="text-xs text-gray-400">{filteredProducts.length} Dishes</span>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4 grid auto-rows-[120px] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-50">
                                {filteredProducts?.map((product: any) => (
                                    <div
                                        key={product.id}
                                        onClick={() => handleAddToCart(product)}
                                        className="cursor-pointer active:scale-95 transition-transform"
                                    >
                                        <ProductCard data={product} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="hidden lg:flex lg:w-2/5 bg-white rounded-2xl shadow-sm flex-col">
                            <CartListView
                                cart={cart}
                                totalAmount={totalAmount}
                                onRemove={handleRemoveFromCart}
                                onCreate={handleCreate}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full lg:hidden bg-white rounded-2xl shadow-sm flex-col">
                <CartListView
                    cart={cart}
                    totalAmount={totalAmount}
                    onRemove={handleRemoveFromCart}
                    onCreate={handleCreate}
                />
            </div>
        </div>
    );
}

export default PublicOrder;
