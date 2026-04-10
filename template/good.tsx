import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, CheckCircle, Plus, Minus, Utensils } from 'lucide-react';

const MENU_ITEMS = [
    {
        id: 1,
        name: 'Phở Thìn Lò Đúc',
        price: 65000,
        category: 'Món chính',
        img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400',
    },
    {
        id: 2,
        name: 'Bánh Mì Hội An',
        price: 35000,
        category: 'Món chính',
        img: 'https://images.unsplash.com/photo-1601050638917-3f0440ef469a?w=400',
    },
    {
        id: 3,
        name: 'Cà Phê Muối',
        price: 45000,
        category: 'Đồ uống',
        img: 'https://images.unsplash.com/photo-1512568448817-09747806147b?w=400',
    },
    {
        id: 4,
        name: 'Trà Sen Vàng',
        price: 55000,
        category: 'Đồ uống',
        img: 'https://images.unsplash.com/photo-1544787210-2211d7c329d7?w=400',
    },
    {
        id: 5,
        name: 'Gỏi Cuốn Tôm Thịt',
        price: 20000,
        category: 'Khai vị',
        img: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?w=400',
    },
    {
        id: 6,
        name: 'Nước Ép Cam',
        price: 30000,
        category: 'Đồ uống',
        img: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400',
    },
];

const FoodOrderApp = () => {
    const [selectedTable, setSelectedTable] = useState('01');
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('Tất cả');
    const [cart, setCart] = useState([]);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);

    const categories = ['Tất cả', 'Món chính', 'Đồ uống', 'Khai vị'];

    const filteredItems = useMemo(() => {
        return MENU_ITEMS.filter(
            (item) =>
                (activeTab === 'Tất cả' || item.category === activeTab) &&
                item.name.toLowerCase().includes(searchTerm.toLowerCase()),
        );
    }, [activeTab, searchTerm]);

    const updateCart = (item, delta) => {
        setCart((prev) => {
            const existing = prev.find((i) => i.id === item.id);
            if (existing) {
                const newQty = existing.qty + delta;
                return newQty <= 0
                    ? prev.filter((i) => i.id !== item.id)
                    : prev.map((i) => (i.id === item.id ? { ...i, qty: newQty } : i));
            }
            return delta > 0 ? [...prev, { ...item, qty: 1 }] : prev;
        });
    };

    const totalPrice = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

    // Style helper: Áp dụng biến CSS từ root
    const styles = {
        container: { backgroundColor: 'var(--color-bg-white-var)', fontFamily: 'var(--font-poppins)' },
        header: {
            backgroundColor: 'var(--color-bg-white)',
            borderBottom: '1px solid var(--color-stroke-gray-quaternary)',
        },
        card: {
            backgroundColor: 'var(--color-bg-white)',
            borderRadius: 'var(--radius-m)',
            border: '1px solid var(--color-stroke-gray-quaternary)',
        },
        buttonPrimary: {
            backgroundColor: 'var(--color-main-1)',
            color: 'var(--color-text-white-high)',
            borderRadius: 'var(--radius-s)',
        },
    };

    return (
        <div className="min-h-screen pb-10" style={styles.container}>
            {/* Header */}
            <header className="sticky top-0 z-40 shadow-sm" style={styles.header}>
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--color-main-1)' }}>
                                <Utensils color="white" size={24} />
                            </div>
                            <span
                                className="text-xl font-bold tracking-tight"
                                style={{ color: 'var(--color-text-black-high)' }}
                            >
                                GreenDine
                            </span>
                        </div>

                        <div
                            className="flex items-center px-4 py-2 rounded-full"
                            style={{
                                backgroundColor: 'var(--color-main-5)',
                                border: '1px solid var(--color-stroke-brand-secondary)',
                            }}
                        >
                            <span className="text-xs font-bold mr-2" style={{ color: 'var(--color-main-1)' }}>
                                BÀN
                            </span>
                            <select
                                className="bg-transparent font-bold outline-none text-sm"
                                value={selectedTable}
                                onChange={(e) => setSelectedTable(e.target.value)}
                            >
                                {['01', '02', '03', '04', '05'].map((t) => (
                                    <option key={t} value={t}>
                                        {t}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="relative w-full md:w-96">
                        <Search
                            className="absolute left-3 top-1/2 -translate-y-1/2"
                            size={18}
                            color="var(--color-gray-2)"
                        />
                        <input
                            type="text"
                            placeholder="Tìm kiếm món ăn..."
                            className="w-full pl-10 pr-4 py-2.5 outline-none transition-all"
                            style={{
                                borderRadius: 'var(--radius-m)',
                                border: '1px solid var(--color-stroke-gray-quaternary)',
                                backgroundColor: 'var(--color-bg-white)',
                            }}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Menu */}
                <div className="lg:col-span-8">
                    <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className="px-6 py-2.5 font-semibold transition-all duration-200 whitespace-nowrap"
                                style={{
                                    borderRadius: 'var(--radius-l)',
                                    backgroundColor:
                                        activeTab === cat ? 'var(--color-main-1)' : 'var(--color-fill-vibrant-primary)',
                                    color: activeTab === cat ? 'var(--color-text-white-high)' : 'var(--color-gray-1)',
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredItems.map((item) => (
                            <div
                                key={item.id}
                                className="group overflow-hidden transition-all duration-300 hover:shadow-lg"
                                style={{ ...styles.card, boxShadow: 'var(--shadow-slot-active)' }}
                            >
                                <div className="h-44 overflow-hidden relative">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div
                                        className="absolute bottom-2 left-2 px-2 py-1 text-[10px] font-bold uppercase rounded"
                                        style={{
                                            backgroundColor: 'var(--color-main-6)',
                                            color: 'var(--color-main-1)',
                                            border: '1px solid var(--color-main-4)',
                                        }}
                                    >
                                        {item.category}
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3
                                        className="font-bold text-base mb-3"
                                        style={{ color: 'var(--color-text-black-high)' }}
                                    >
                                        {item.name}
                                    </h3>
                                    <div className="flex justify-between items-center">
                                        <span
                                            className="text-lg font-bold"
                                            style={{ color: 'var(--color-text-black-medium)' }}
                                        >
                                            {item.price.toLocaleString()}đ
                                        </span>
                                        <button
                                            onClick={() => updateCart(item, 1)}
                                            className="p-2 transition-colors"
                                            style={{ ...styles.buttonPrimary }}
                                        >
                                            <Plus size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Order Summary */}
                <div className="lg:col-span-4">
                    <div
                        className="sticky top-28 p-6 border"
                        style={{ ...styles.card, borderColor: 'var(--color-main-4)' }}
                    >
                        <div
                            className="flex items-center gap-2 mb-6 pb-4 border-b border-dashed"
                            style={{ borderColor: 'var(--color-gray-4)' }}
                        >
                            <ShoppingBag style={{ color: 'var(--color-main-1)' }} />
                            <h2 className="text-lg font-bold">Chi tiết đơn hàng</h2>
                        </div>

                        <div className="space-y-4 max-h-[350px] overflow-y-auto mb-6 pr-2">
                            {cart.length === 0 ? (
                                <div className="text-center py-10" style={{ color: 'var(--color-gray-3)' }}>
                                    <p>Giỏ hàng đang trống</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-3 animate-in fade-in duration-300"
                                    >
                                        <img
                                            src={item.img}
                                            className="w-14 h-14 rounded-lg object-cover shadow-sm"
                                            alt=""
                                        />
                                        <div className="flex-1">
                                            <h4
                                                className="font-bold text-sm"
                                                style={{ color: 'var(--color-text-black-medium)' }}
                                            >
                                                {item.name}
                                            </h4>
                                            <p
                                                className="text-xs font-semibold"
                                                style={{ color: 'var(--color-main-1)' }}
                                            >
                                                {(item.price * item.qty).toLocaleString()}đ
                                            </p>
                                        </div>
                                        <div
                                            className="flex items-center rounded-lg p-1"
                                            style={{ backgroundColor: 'var(--color-fill-vibrant-primary)' }}
                                        >
                                            <button
                                                onClick={() => updateCart(item, -1)}
                                                className="p-1 hover:text-red-500"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="mx-2 text-sm font-bold w-4 text-center">{item.qty}</span>
                                            <button
                                                onClick={() => updateCart(item, 1)}
                                                className="p-1 hover:text-green-500"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="pt-4 space-y-3">
                            <div className="flex justify-between" style={{ color: 'var(--color-gray-2)' }}>
                                <span className="text-sm">Tổng số món:</span>
                                <span className="font-bold">{cart.reduce((a, b) => a + b.qty, 0)}</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="font-bold">Tổng cộng:</span>
                                <span className="text-2xl font-black" style={{ color: 'var(--color-main-1)' }}>
                                    {totalPrice.toLocaleString()}đ
                                </span>
                            </div>
                            <button
                                disabled={cart.length === 0}
                                onClick={() => setIsPaymentOpen(true)}
                                className="w-full py-4 font-bold mt-4 transition-all active:scale-[0.98] disabled:opacity-30"
                                style={{
                                    ...styles.buttonPrimary,
                                    boxShadow: cart.length > 0 ? 'var(--shadow-slot-hover)' : 'none',
                                    fontSize: '14px',
                                    letterSpacing: '1px',
                                }}
                            >
                                TẠO ĐƠN HÀNG
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Payment Modal */}
            {isPaymentOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
                    <div
                        className="bg-white p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-300"
                        style={{ borderRadius: 'var(--radius-l)' }}
                    >
                        <div className="flex justify-center mb-4">
                            <CheckCircle size={60} color="var(--color-accent-green)" />
                        </div>
                        <h2 className="text-2xl font-bold text-center mb-1">Xác nhận thanh toán</h2>
                        <p className="text-center mb-8" style={{ color: 'var(--color-gray-2)' }}>
                            Bàn số <strong>{selectedTable}</strong> - Vui lòng kiểm tra lại đơn hàng.
                        </p>

                        <div
                            className="p-4 mb-8"
                            style={{
                                backgroundColor: 'var(--color-main-6)',
                                borderRadius: 'var(--radius-m)',
                                border: '1px dashed var(--color-main-3)',
                            }}
                        >
                            <div className="flex justify-between text-lg font-bold">
                                <span>Tổng tiền:</span>
                                <span style={{ color: 'var(--color-main-1)' }}>{totalPrice.toLocaleString()}đ</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setIsPaymentOpen(false)}
                                className="py-3 font-bold transition-colors"
                                style={{ color: 'var(--color-gray-1)', borderRadius: 'var(--radius-s)' }}
                            >
                                Quay lại
                            </button>
                            <button
                                onClick={() => {
                                    alert('Đặt món thành công!');
                                    setIsPaymentOpen(false);
                                    setCart([]);
                                }}
                                className="py-3 font-bold shadow-lg transition-transform active:scale-95"
                                style={{ ...styles.buttonPrimary, backgroundColor: 'var(--color-accent-green)' }}
                            >
                                Thanh toán
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FoodOrderApp;
