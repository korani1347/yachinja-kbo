import { useState } from "react";
import { ShoppingCart, X, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import yachijaLogo from "@assets/ReactNativeBlobUtilTmp_pnuhq4dgw5rshdm10czwi_1774975290444.png";

interface Product {
  id: number;
  name: string;
  price: number;
  tag?: string;
  category: string;
  desc: string;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "야친자 레드 후디", price: 59000, tag: "HOT", category: "의류", desc: "2025 시즌 한정" },
  { id: 2, name: "야친자 오리지널 블랙 티셔츠", price: 35000, tag: "BEST", category: "의류", desc: "오버핏 / 남녀공용" },
  { id: 3, name: "야친자 시그니처 볼캡", price: 29000, tag: "NEW", category: "모자", desc: "스냅백 / 프리사이즈" },
  { id: 4, name: "야친자 폰 케이스", price: 19000, category: "액세서리", desc: "아이폰 · 갤럭시 공용" },
  { id: 5, name: "야친자 에코백", price: 24000, category: "액세서리", desc: "내구성 프리미엄 캔버스" },
  { id: 6, name: "야친자 스티커팩 (8종)", price: 9900, tag: "SALE", category: "소품", desc: "방수 고광택 코팅" },
];

const FILTERS = ["전체", "의류", "모자", "액세서리", "소품"];

interface CartItem extends Product { qty: number; }

export function ShopPage() {
  const [filter, setFilter] = useState("전체");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [flashId, setFlashId] = useState<number | null>(null);

  const filtered = filter === "전체" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function addToCart(p: Product) {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...p, qty: 1 }];
    });
    setFlashId(p.id);
    setTimeout(() => setFlashId(null), 1100);
  }

  function changeQty(id: number, d: number) {
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: i.qty + d } : i).filter((i) => i.qty > 0)
    );
  }

  const tagStyle = (tag?: string) => {
    if (tag === "HOT")  return "bg-primary text-white";
    if (tag === "BEST") return "bg-accent text-black";
    if (tag === "NEW")  return "bg-white text-black";
    if (tag === "SALE") return "bg-rose-700 text-white";
    return "";
  };

  return (
    <div className="flex flex-col pb-24 min-h-screen">

      {/* ── HERO ── */}
      <div className="relative overflow-hidden" style={{ height: 380 }}>
        {/* Background: full-bleed logo */}
        <img
          src={yachijaLogo}
          alt="YACHINJA"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
          data-testid="shop-hero-logo"
        />

        {/* Dramatic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />

        {/* Header row inside hero */}
        <div className="absolute top-0 left-0 right-0 px-4 pt-4 flex items-center justify-between z-20">
          <img src={yachijaLogo} alt="YACHINJA" className="h-7 w-auto object-contain" data-testid="shop-header-logo" />
          <button
            onClick={() => setCartOpen(true)}
            data-testid="btn-open-cart"
            className="relative p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
          >
            <ShoppingCart size={18} className="text-white" />
            {totalQty > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                {totalQty}
              </span>
            )}
          </button>
        </div>

        {/* Bottom hero text */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-6 z-20">
          <p className="text-white/40 text-[10px] tracking-[0.35em] uppercase font-bold mb-1">2025 Official Drop</p>
          <h1 className="font-bangers text-4xl text-white tracking-wider leading-none mb-1 drop-shadow-[0_0_20px_rgba(227,25,55,0.5)]">
            YACHINJA<br />GOODS SHOP
          </h1>
          <p className="text-white/50 text-xs">야구에 미친 자만을 위한 한정 굿즈</p>
        </div>
      </div>

      {/* ── FILTERS ── */}
      <div className="px-4 pt-5 pb-3">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-testid={`filter-${f}`}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all duration-200",
                filter === f
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-zinc-400 border-zinc-700 hover:border-zinc-500"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── PRODUCT GRID ── */}
      <div className="grid grid-cols-2 gap-3 px-4">
        {filtered.map((product) => (
          <div key={product.id} className="group flex flex-col" data-testid={`card-product-${product.id}`}>
            {/* Image area */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-950 border border-white/5">
              {/* Logo image faded into bg */}
              <img
                src={yachijaLogo}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-20 scale-110 group-hover:opacity-30 group-hover:scale-100 transition-all duration-500"
              />

              {/* Product label overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                <span className="font-bangers text-white/15 text-5xl tracking-widest select-none">
                  {product.category === "의류" ? "TEE" : product.category === "모자" ? "CAP" : "YCJ"}
                </span>
              </div>

              {/* Subtle red glow at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />

              {/* Tag */}
              {product.tag && (
                <span className={cn("absolute top-2.5 left-2.5 text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wide z-20", tagStyle(product.tag))}>
                  {product.tag}
                </span>
              )}

              {/* Hover CTA */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-30">
                <button
                  onClick={() => addToCart(product)}
                  data-testid={`btn-add-hover-${product.id}`}
                  className="bg-primary text-white text-xs font-bold px-5 py-2 rounded-full hover:bg-primary/90 transition-colors"
                >
                  장바구니 담기
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="pt-2.5 px-0.5 pb-1">
              <p className="text-[10px] text-zinc-500 mb-0.5">{product.desc}</p>
              <h3 className="text-xs font-medium text-zinc-200 line-clamp-1 mb-2">{product.name}</h3>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bangers text-accent text-lg tracking-wide">
                  {product.price.toLocaleString()}₩
                </span>
                <button
                  onClick={() => addToCart(product)}
                  data-testid={`btn-add-${product.id}`}
                  className={cn(
                    "text-[10px] font-bold px-3 py-1.5 rounded-full border transition-all duration-300",
                    flashId === product.id
                      ? "bg-green-500 border-green-500 text-white scale-95"
                      : "border-primary/40 text-primary hover:bg-primary hover:text-white hover:border-primary"
                  )}
                >
                  {flashId === product.id ? "담김!" : "+ 담기"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── CART DRAWER ── */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-[340px] bg-zinc-950 border-l border-white/10 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">

            {/* Drawer header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <img src={yachijaLogo} alt="YACHINJA" className="h-5 w-auto object-contain opacity-80" />
                <span className="text-white/40 text-xs">CART</span>
                {totalQty > 0 && (
                  <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{totalQty}</span>
                )}
              </div>
              <button onClick={() => setCartOpen(false)} data-testid="btn-close-cart" className="text-zinc-500 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-36 gap-3 text-zinc-600">
                  <ShoppingCart size={32} className="opacity-40" />
                  <p className="text-sm">장바구니가 비어있어요</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 bg-white/5 border border-white/8 rounded-xl p-3" data-testid={`cart-item-${item.id}`}>
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-zinc-900">
                      <img src={yachijaLogo} alt="" className="w-full h-full object-cover opacity-60" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium line-clamp-1">{item.name}</p>
                      <p className="text-accent text-xs font-bold mt-0.5">{(item.price * item.qty).toLocaleString()}₩</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button onClick={() => changeQty(item.id, -1)} data-testid={`btn-minus-${item.id}`} className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors">
                        <Minus size={10} />
                      </button>
                      <span className="text-white text-xs font-bold w-4 text-center">{item.qty}</span>
                      <button onClick={() => changeQty(item.id, 1)} data-testid={`btn-plus-${item.id}`} className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors">
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Checkout */}
            {cart.length > 0 && (
              <div className="px-4 py-4 border-t border-white/10 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 text-sm">총 결제금액</span>
                  <span className="text-accent font-bangers text-xl tracking-wide">{totalPrice.toLocaleString()}₩</span>
                </div>
                <button data-testid="btn-checkout" className="w-full py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 active:scale-95 transition-all text-sm tracking-wide">
                  구매하기
                </button>
                <button onClick={() => setCart([])} data-testid="btn-clear-cart" className="w-full text-zinc-600 text-xs hover:text-zinc-400 transition-colors py-1">
                  장바구니 비우기
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
