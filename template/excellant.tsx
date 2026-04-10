// import React, { useState, useMemo, useEffect } from 'react';
// import {
//     Search,
//     ShoppingBag,
//     Plus,
//     Minus,
//     Star,
//     Clock,
//     MapPin,
//     LayoutGrid,
//     X,
//     ChevronRight,
//     UtensilsCrossed,
// } from 'lucide-react';

// const MENU_ITEMS = [
//     {
//         id: 1,
//         name: 'Premium Wagyu Pho',
//         price: 125000,
//         category: 'Main Course',
//         img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=500',
//         rate: 4.9,
//         time: '15 min',
//     },
//     {
//         id: 2,
//         name: 'Truffle Banh Mi',
//         price: 85000,
//         category: 'Main Course',
//         img: 'https://images.unsplash.com/photo-1601050638917-3f0440ef469a?w=500',
//         rate: 4.8,
//         time: '10 min',
//     },
//     {
//         id: 3,
//         name: 'Egg Coffee Art',
//         price: 55000,
//         category: 'Drinks',
//         img: 'https://images.unsplash.com/photo-1512568448817-09747806147b?w=500',
//         rate: 4.9,
//         time: '5 min',
//     },
//     {
//         id: 4,
//         name: 'Salted Cream Latte',
//         price: 65000,
//         category: 'Drinks',
//         img: 'https://images.unsplash.com/photo-1544787210-2211d7c329d7?w=500',
//         rate: 4.7,
//         time: '7 min',
//     },
//     {
//         id: 5,
//         name: 'Spring Rolls',
//         price: 45000,
//         category: 'Appetizer',
//         img: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?w=500',
//         rate: 4.5,
//         time: '12 min',
//     },
//     {
//         id: 6,
//         name: 'Bun Cha Hanoi',
//         price: 95000,
//         category: 'Main Course',
//         img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
//         rate: 4.6,
//         time: '20 min',
//     },
// ];

// const CATEGORIES = [
//     'All',
//     'Main Course',
//     'Appetizer',
//     'Drinks',
//     'Dessert',
//     'Breakfast',
//     'Vegan',
//     'Seafood',
//     'Chef Special',
//     'Combos',
// ];

// const UltimateFoodUI = () => {
//     const [activeCat, setActiveCat] = useState('All');
//     const [selectedTable, setSelectedTable] = useState('01');
//     const [isCatMenuOpen, setIsCatMenuOpen] = useState(false);
//     const [cart, setCart] = useState([]);
//     const [isCartOpen, setIsCartOpen] = useState(false);
//     const navigate = useNavigate();
//     const { showError, showSuccess } = useAlert();
//     const [searchParams] = useSearchParams();
//     const code = searchParams.get('code') || '';

//     const { data, isLoading } = usePublicMenu(code);

//     const [searchQuery, setSearchQuery] = useState('');
//     const [activeCategory, setActiveCategory] = useState<{
//         cateName: string;
//         id: number | null;
//     }>({
//         cateName: 'All',
//         id: null,
//     });

//     const [cart, setCart] = useState<any[]>([]);
//     const { mutate: postNewOrder } = usePostNewOrder();

//     const totalAmount = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

//     // ✅ filter products từ public API
//     const filteredProducts = useMemo(() => {
//         if (!data?.menu_items) return [];

//         let items = data.menu_items;

//         if (activeCategory.id) {
//             items = items.filter((i: any) => i.category === activeCategory.id);
//         }

//         if (searchQuery) {
//             items = items.filter((i: any) => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
//         }

//         return items;
//     }, [data, activeCategory, searchQuery]);

//     const handleRemoveFromCart = (id: number) => {
//         setCart((prev) =>
//             prev
//                 .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
//                 .filter((item) => item.quantity > 0),
//         );
//     };

//     const handleAddToCart = (product: any) => {
//         setCart((prev) => {
//             const existing = prev.find((item) => item.id === product.id);

//             if (existing) {
//                 return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
//             }

//             return [...prev, { ...product, quantity: 1 }];
//         });
//     };

//     const handleCreate = () => {
//         if (!cart.length) return;

//         const payload = {
//             table: code, // 🔥 dùng luôn code từ QR
//             items: cart.map((item) => ({
//                 menu_item: item.id,
//                 quantity: item.quantity,
//             })),
//         };

//         postNewOrder(payload, {
//             onSuccess: () => {
//                 setCart([]);
//                 showSuccess('Create successfully');
//                 navigate(ROUTE_PATHS.ORDER);
//             },
//             onError: () => showError('Create failed'),
//         });
//     };

//     if (isLoading) return <div>Loading...</div>;

//     // Filter Logic
//     const filteredData = useMemo(
//         () => MENU_ITEMS.filter((item) => activeCat === 'All' || item.category === activeCat),
//         [activeCat],
//     );

//     const updateCart = (item, delta) => {
//         setCart((prev) => {
//             const exist = prev.find((i) => i.id === item.id);
//             if (exist) {
//                 const newQty = exist.qty + delta;
//                 return newQty <= 0
//                     ? prev.filter((i) => i.id !== item.id)
//                     : prev.map((i) => (i.id === item.id ? { ...i, qty: newQty } : i));
//             }
//             return delta > 0 ? [...prev, { ...item, qty: 1 }] : prev;
//         });
//     };

//     const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

//     return (
//         <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#121212]">
//             {/* --- HEADER --- */}
//             <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
//                 <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 h-20 flex items-center gap-4 lg:gap-8">
//                     {/* Logo */}
//                     <div className="flex items-center gap-2 shrink-0">
//                         <div className="w-10 h-10 bg-[#80af33] rounded-2xl flex items-center justify-center shadow-lg shadow-green-100">
//                             <UtensilsCrossed size={20} color="white" />
//                         </div>
//                         <h1 className="hidden md:block text-xl font-black tracking-tighter uppercase italic">
//                             Flavor<span className="text-[#80af33]">Flow</span>
//                         </h1>
//                     </div>

//                     {/* TABLE SELECTOR (LEFT OF SEARCH) */}
//                     <div className="flex items-center gap-2 px-3 lg:px-4 py-2 bg-gray-50 border border-gray-100 rounded-2xl shrink-0">
//                         <MapPin size={16} className="text-[#80af33]" />
//                         <div className="flex flex-col">
//                             <span className="text-[9px] font-black uppercase text-gray-400 leading-none">Table</span>
//                             <select
//                                 className="bg-transparent font-black text-sm outline-none cursor-pointer"
//                                 value={selectedTable}
//                                 onChange={(e) => setSelectedTable(e.target.value)}
//                             >
//                                 {['01', '02', '03', '04', '05'].map((t) => (
//                                     <option key={t} value={t}>
//                                         #{t}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>
//                     </div>

//                     {/* SEARCH BAR (WITH MARGIN) */}
//                     <div className="flex-1 relative ml-2 lg:ml-4 group">
//                         <Search
//                             className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#80af33] transition-colors"
//                             size={18}
//                         />
//                         <input
//                             type="text"
//                             placeholder="Search dishes..."
//                             className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#80af33]/20 focus:ring-4 focus:ring-[#80af33]/5 outline-none transition-all text-sm font-medium"
//                         />
//                     </div>

//                     {/* CART BUTTON */}
//                     <button
//                         onClick={() => setIsCartOpen(true)}
//                         className="relative w-12 h-12 flex items-center justify-center bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-[#80af33] transition-all group"
//                     >
//                         <ShoppingBag size={20} className="group-hover:text-[#80af33]" />
//                         {cart.length > 0 && (
//                             <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#d45151] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
//                                 {cart.reduce((a, b) => a + b.qty, 0)}
//                             </span>
//                         )}
//                     </button>
//                 </div>
//             </header>

//             {/* --- CONTENT --- */}
//             <main className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-8">
//                 {/* SMART CATEGORY SELECTOR (Giải quyết bài toán nhiều Category) */}
//                 <div className="flex items-center gap-4 mb-10 sticky top-[80px] z-40 bg-[#FAFAFA]/90 backdrop-blur-md py-2">
//                     <div className="flex-1 flex gap-3 overflow-x-auto no-scrollbar scroll-smooth">
//                         {CATEGORIES.map((cat) => (
//                             <button
//                                 key={cat}
//                                 onClick={() => setActiveCat(cat)}
//                                 className={`px-8 py-3 rounded-full font-bold text-xs whitespace-nowrap transition-all uppercase tracking-widest
//                   ${activeCat === cat ? 'bg-[#121212] text-white shadow-xl' : 'bg-white text-gray-400 border border-gray-100 hover:text-gray-900'}`}
//                             >
//                                 {cat}
//                             </button>
//                         ))}
//                     </div>

//                     {/* GRID TOGGLE: Dành cho khi quá nhiều Category */}
//                     <button
//                         onClick={() => setIsCatMenuOpen(true)}
//                         className="w-12 h-12 shrink-0 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors"
//                     >
//                         <LayoutGrid size={20} />
//                     </button>
//                 </div>

//                 {/* MASONRY GRID */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//                     {filteredData.map((item) => (
//                         <div
//                             key={item.id}
//                             className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 group"
//                         >
//                             <div className="relative h-60 overflow-hidden m-3 rounded-[2rem]">
//                                 <img
//                                     src={item.img}
//                                     alt={item.name}
//                                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                                 />
//                                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black flex items-center gap-1 shadow-sm">
//                                     <Star size={12} fill="#80af33" stroke="none" /> {item.rate}
//                                 </div>
//                             </div>
//                             <div className="p-6 pt-2">
//                                 <div className="flex items-center gap-2 mb-2">
//                                     <Clock size={12} className="text-gray-300" />
//                                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
//                                         {item.time}
//                                     </span>
//                                 </div>
//                                 <h3 className="text-xl font-extrabold mb-4 line-clamp-1">{item.name}</h3>
//                                 <div className="flex items-center justify-between">
//                                     <span className="text-2xl font-black tracking-tighter">
//                                         {item.price.toLocaleString()}đ
//                                     </span>
//                                     <button
//                                         onClick={() => updateCart(item, 1)}
//                                         className="w-12 h-12 bg-[#80af33] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-100 hover:scale-110 active:scale-95 transition-all"
//                                     >
//                                         <Plus size={22} />
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </main>

//             {/* --- CATEGORY OVERLAY MENU (For Mobile/Desktop with many items) --- */}
//             {isCatMenuOpen && (
//                 <div className="fixed inset-0 z-[100] bg-white p-8 animate-in slide-in-from-bottom duration-300 overflow-y-auto">
//                     <div className="flex justify-between items-center mb-12">
//                         <h2 className="text-3xl font-black uppercase italic tracking-tighter">Categories</h2>
//                         <button
//                             onClick={() => setIsCatMenuOpen(false)}
//                             className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"
//                         >
//                             <X />
//                         </button>
//                     </div>
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                         {CATEGORIES.map((cat) => (
//                             <button
//                                 key={cat}
//                                 onClick={() => {
//                                     setActiveCat(cat);
//                                     setIsCatMenuOpen(false);
//                                 }}
//                                 className={`p-10 rounded-[2.5rem] border-2 transition-all flex flex-col items-center gap-4
//                   ${activeCat === cat ? 'border-[#80af33] bg-green-50' : 'border-gray-50 bg-gray-50'}`}
//                             >
//                                 <div
//                                     className={`w-14 h-14 rounded-2xl flex items-center justify-center ${activeCat === cat ? 'bg-[#80af33] text-white' : 'bg-white text-gray-300'}`}
//                                 >
//                                     <UtensilsCrossed size={28} />
//                                 </div>
//                                 <span className="font-black text-sm uppercase">{cat}</span>
//                             </button>
//                         ))}
//                     </div>
//                 </div>
//             )}

//             {/* --- CART DRAWER --- */}
//             <div
//                 className={`fixed inset-0 z-[100] transition-all duration-500 ${isCartOpen ? 'visible' : 'invisible'}`}
//             >
//                 <div
//                     className={`absolute inset-0 bg-black/10 backdrop-blur-sm transition-opacity duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0'}`}
//                     onClick={() => setIsCartOpen(false)}
//                 />
//                 <aside
//                     className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
//                 >
//                     <div className="flex flex-col h-full p-8">
//                         <div className="flex justify-between items-center mb-10">
//                             <h2 className="text-3xl font-black tracking-tighter">Your Order</h2>
//                             <button onClick={() => setIsCartOpen(false)} className="p-2">
//                                 <X size={24} />
//                             </button>
//                         </div>
//                         <div className="flex-1 overflow-y-auto space-y-6 no-scrollbar">
//                             {cart.map((item) => (
//                                 <div key={item.id} className="flex gap-4 items-center animate-in slide-in-from-right-4">
//                                     <img src={item.img} className="w-20 h-20 rounded-2xl object-cover" alt="" />
//                                     <div className="flex-1">
//                                         <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
//                                         <p className="text-[#80af33] font-black">{item.price.toLocaleString()}đ</p>
//                                     </div>
//                                     <div className="flex items-center bg-gray-50 rounded-xl p-1">
//                                         <button onClick={() => updateCart(item, -1)} className="p-2 hover:text-red-500">
//                                             <Minus size={14} />
//                                         </button>
//                                         <span className="mx-2 text-sm font-black">{item.qty}</span>
//                                         <button
//                                             onClick={() => updateCart(item, 1)}
//                                             className="p-2 hover:text-green-500"
//                                         >
//                                             <Plus size={14} />
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                         <div className="mt-10 pt-8 border-t space-y-6">
//                             <div className="flex justify-between items-center">
//                                 <span className="font-bold text-gray-400">Total Price</span>
//                                 <span className="text-4xl font-black tracking-tighter text-[#121212]">
//                                     {total.toLocaleString()}đ
//                                 </span>
//                             </div>
//                             <button className="w-full py-5 bg-[#121212] text-white font-black rounded-3xl shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 group">
//                                 CONFIRM ORDER{' '}
//                                 <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
//                             </button>
//                         </div>
//                     </div>
//                 </aside>
//             </div>
//         </div>
//     );
// };

// export default UltimateFoodUI;
