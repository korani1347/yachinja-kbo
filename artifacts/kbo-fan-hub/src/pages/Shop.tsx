import { useState } from "react";
import { ShoppingCart, X, Plus, Minus, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

const TEAMS = [
  { id: "all", name: "전체", color: "#22c55e" },
  { id: "kia", name: "KIA", color: "#EA0029" },
  { id: "lg", name: "LG", color: "#C30452" },
  { id: "doosan", name: "두산", color: "#131230" },
  { id: "ssg", name: "SSG", color: "#CE0E2D" },
  { id: "samsung", name: "삼성", color: "#074CA1" },
  { id: "nc", name: "NC", color: "#071D4E" },
  { id: "kt", name: "KT", color: "#555555" },
  { id: "lotte", name: "롯데", color: "#041E42" },
  { id: "hanwha", name: "한화", color: "#FF6600" },
  { id: "kiwoom", name: "키움", color: "#570514" },
];

interface Product {
  id: number;
  teamId: string;
  teamName: string;
  teamColor: string;
  name: string;
  price: number;
  category: string;
  badge?: string;
}

const PRODUCTS: Product[] = [
  { id: 1, teamId: "kia", teamName: "KIA", teamColor: "#EA0029", name: "KIA 타이거즈 홈 유니폼", price: 89000, category: "유니폼", badge: "BEST" },
  { id: 2, teamId: "lg", teamName: "LG", teamColor: "#C30452", name: "LG 트윈스 레플리카 유니폼", price: 79000, category: "유니폼" },
  { id: 3, teamId: "doosan", teamName: "두산", teamColor: "#131230", name: "두산 베어스 볼캡", price: 35000, category: "모자", badge: "NEW" },
  { id: 4, teamId: "ssg", teamName: "SSG", teamColor: "#CE0E2D", name: "SSG 랜더스 응원 티셔츠", price: 45000, category: "티셔츠" },
  { id: 5, teamId: "samsung", teamName: "삼성", teamColor: "#074CA1", name: "삼성 라이온즈 후드집업", price: 69000, category: "후드" },
  { id: 6, teamId: "nc", teamName: "NC", teamColor: "#071D4E", name: "NC 다이노스 응원 타월", price: 15000, category: "응원용품", badge: "BEST" },
  { id: 7, teamId: "kt", teamName: "KT", teamColor: "#555555", name: "KT 위즈 시그니처 볼캡", price: 38000, category: "모자" },
  { id: 8, teamId: "lotte", teamName: "롯데", teamColor: "#041E42", name: "롯데 자이언츠 원정 유니폼", price: 85000, category: "유니폼", badge: "NEW" },
  { id: 9, teamId: "hanwha", teamName: "한화", teamColor: "#FF6600", name: "한화 이글스 야구공 (공식)", price: 18000, category: "용품" },
  { id: 10, teamId: "kiwoom", teamName: "키움", teamColor: "#570514", name: "키움 히어로즈 응원 티셔츠", price: 42000, category: "티셔츠" },
  { id: 11, teamId: "kia", teamName: "KIA", teamColor: "#EA0029", name: "KIA 타이거즈 머플러 스카프", price: 28000, category: "응원용품" },
  { id: 12, teamId: "lg", teamName: "LG", teamColor: "#C30452", name: "LG 트윈스 응원 메가폰", price: 12000, category: "응원용품", badge: "SALE" },
  { id: 13, teamId: "samsung", teamName: "삼성", teamColor: "#074CA1", name: "삼성 라이온즈 볼캡 (2025)", price: 36000, category: "모자" },
  { id: 14, teamId: "nc", teamName: "NC", teamColor: "#071D4E", name: "NC 다이노스 키링 세트", price: 9900, category: "소품", badge: "NEW" },
  { id: 15, teamId: "kt", teamName: "KT", teamColor: "#555555", name: "KT 위즈 폰케이스 (갤럭시/아이폰)", price: 22000, category: "소품" },
  { id: 16, teamId: "lotte", teamName: "롯데", teamColor: "#041E42", name: "롯데 자이언츠 응원봉 (야광)", price: 8000, category: "응원용품", badge: "BEST" },
];

interface CartItem extends Product {
  quantity: number;
}

export default function Shop() {
  const [selectedTeam, setSelectedTeam] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);

  const filtered = selectedTeam === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.teamId === selectedTeam);

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  }

  function updateQty(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((i) => i.id === id ? { ...i, quantity: i.quantity + delta } : i)
        .filter((i) => i.quantity > 0)
    );
  }

  const badgeColor = (badge?: string) => {
    if (badge === "BEST") return "bg-amber-500 text-black";
    if (badge === "NEW") return "bg-green-500 text-white";
    if (badge === "SALE") return "bg-red-500 text-white";
    return "";
  };

  return (
    <div className="flex flex-col w-full pb-12 animate-in fade-in duration-500">
      {/* Section Header */}
      <div className="flex items-center justify-between px-4 pt-5 pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-primary" />
          <span className="font-['Bebas_Neue'] text-xl tracking-wider text-white">GOODS SHOP</span>
        </div>
        <button
          onClick={() => setCartOpen(true)}
          className="relative flex items-center gap-1.5 bg-card border border-border rounded-full px-3 py-1.5 text-sm text-white hover:border-primary/50 transition-colors"
          data-testid="btn-open-cart"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>장바구니</span>
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary rounded-full text-xs font-bold text-white flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Team Filter Tabs */}
      <div className="overflow-x-auto hide-scrollbar px-4 pb-3">
        <div className="flex gap-2 min-w-max">
          {TEAMS.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTeam(t.id)}
              data-testid={`filter-team-${t.id}`}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200",
                selectedTeam === t.id
                  ? "text-white border-transparent"
                  : "text-muted-foreground border-border hover:border-white/30"
              )}
              style={selectedTeam === t.id ? { backgroundColor: t.color, borderColor: t.color } : {}}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-3 px-4">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-card border border-border rounded-xl overflow-hidden flex flex-col"
            data-testid={`card-product-${product.id}`}
          >
            {/* Product Image Area */}
            <div
              className="relative aspect-square flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${product.teamColor}33, ${product.teamColor}11)` }}
            >
              {/* Team logo placeholder */}
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white font-['Bebas_Neue'] text-xl shadow-lg"
                style={{ backgroundColor: product.teamColor }}
              >
                {product.teamName.substring(0, 2)}
              </div>
              {/* Category tag */}
              <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full">
                {product.category}
              </span>
              {/* Badge */}
              {product.badge && (
                <span className={cn("absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full", badgeColor(product.badge))}>
                  {product.badge}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="p-3 flex flex-col gap-2 flex-1">
              <p className="text-white text-xs font-medium leading-snug line-clamp-2">{product.name}</p>
              <p className="text-amber-400 font-bold text-sm">{product.price.toLocaleString()}원</p>
              <button
                onClick={() => addToCart(product)}
                data-testid={`btn-add-cart-${product.id}`}
                className={cn(
                  "mt-auto w-full py-2 rounded-lg text-xs font-semibold transition-all duration-300",
                  addedId === product.id
                    ? "bg-green-500 text-white scale-95"
                    : "bg-primary/20 text-primary border border-primary/30 hover:bg-primary hover:text-white"
                )}
              >
                {addedId === product.id ? "담겼습니다!" : "장바구니 담기"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70" onClick={() => setCartOpen(false)} />

          {/* Drawer */}
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-background border-l border-border flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
                <span className="font-['Bebas_Neue'] text-lg tracking-wider text-white">장바구니</span>
                {totalItems > 0 && (
                  <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={() => setCartOpen(false)}
                data-testid="btn-close-cart"
                className="text-muted-foreground hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-muted-foreground gap-3">
                  <ShoppingCart className="w-10 h-10 opacity-30" />
                  <p className="text-sm">장바구니가 비어있습니다</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 bg-card border border-border rounded-xl p-3" data-testid={`cart-item-${item.id}`}>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-['Bebas_Neue'] text-sm shrink-0"
                      style={{ backgroundColor: item.teamColor }}
                    >
                      {item.teamName.substring(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium leading-snug line-clamp-1">{item.name}</p>
                      <p className="text-amber-400 text-xs font-bold mt-0.5">{(item.price * item.quantity).toLocaleString()}원</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        data-testid={`btn-qty-minus-${item.id}`}
                        className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/50 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-white text-sm font-bold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        data-testid={`btn-qty-plus-${item.id}`}
                        className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/50 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Checkout Footer */}
            {cart.length > 0 && (
              <div className="px-4 py-4 border-t border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">총 결제금액</span>
                  <span className="text-amber-400 font-bold text-lg">{totalPrice.toLocaleString()}원</span>
                </div>
                <button
                  data-testid="btn-checkout"
                  className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:opacity-90 active:scale-95 transition-all text-sm"
                >
                  구매하기
                </button>
                <button
                  onClick={() => setCart([])}
                  data-testid="btn-clear-cart"
                  className="w-full py-2 text-muted-foreground text-xs hover:text-white transition-colors"
                >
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
