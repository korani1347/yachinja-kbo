import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

const PRODUCTS = [
  { id: 1, name: "야친자 오리지널 블랙 티셔츠", price: "35,000", tag: "BEST" },
  { id: 2, name: "야친자 시그니처 볼캡", price: "29,000", tag: "NEW" },
  { id: 3, name: "야친자 레드 후디", price: "59,000", tag: null },
  { id: 4, name: "야친자 폰 케이스", price: "19,000", tag: null },
  { id: 5, name: "야친자 에코백", price: "24,000", tag: null },
  { id: 6, name: "야친자 스티커팩", price: "9,900", tag: "SALE" },
];

export function ShopPage() {
  return (
    <div className="flex flex-col gap-6 pb-24 min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/50 py-4 px-4 flex justify-between items-center">
        <h1 className="font-bangers text-2xl text-white tracking-widest uppercase">Yachinja Shop</h1>
        <button className="relative p-1 text-white hover:text-primary transition-colors">
          <ShoppingCart size={20} />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-primary text-[8px] font-bold flex items-center justify-center rounded-full text-white">
            2
          </span>
        </button>
      </header>

      <main className="px-4 flex flex-col gap-6">
        {/* Banner */}
        <div className="w-full bg-gradient-to-r from-primary to-rose-900 rounded-xl p-6 text-white relative overflow-hidden shadow-lg shadow-primary/20 border border-primary/30">
          <div className="relative z-10">
            <h2 className="font-bangers text-3xl mb-1 drop-shadow-md">NEW DROP!</h2>
            <p className="text-sm font-bold opacity-90 mb-4">가을야구 한정판 굿즈 출시</p>
            <Button variant="secondary" size="sm" className="bg-black text-white hover:bg-black/80 font-bold border border-zinc-700">
              구경하기
            </Button>
          </div>
          <div className="absolute -right-10 -bottom-10 font-bangers text-9xl text-white/10 rotate-12 select-none pointer-events-none">
            YCJ
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          <button className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold whitespace-nowrap">전체</button>
          <button className="px-4 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold whitespace-nowrap border border-zinc-700">의류</button>
          <button className="px-4 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold whitespace-nowrap border border-zinc-700">모자</button>
          <button className="px-4 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold whitespace-nowrap border border-zinc-700">액세서리</button>
          <button className="px-4 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold whitespace-nowrap border border-zinc-700">응원도구</button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col gap-2">
              <div className="bg-card aspect-[4/5] rounded-xl border border-border relative overflow-hidden flex items-center justify-center">
                {/* Image Placeholder */}
                <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center opacity-30">
                  <ShoppingCart size={24} className="text-zinc-500" />
                </div>
                
                {/* Tags */}
                {product.tag && (
                  <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[9px] font-bold ${
                    product.tag === 'BEST' ? 'bg-accent text-black' : 
                    product.tag === 'SALE' ? 'bg-primary text-white' : 
                    'bg-white text-black'
                  }`}>
                    {product.tag}
                  </div>
                )}
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-white font-bold h-8 text-xs rounded-full px-4">
                    장바구니
                  </Button>
                </div>
              </div>
              
              <div className="flex flex-col gap-1 px-1">
                <h3 className="text-xs font-medium text-zinc-300 line-clamp-2 leading-tight">{product.name}</h3>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-accent font-bangers text-lg tracking-wide">{product.price}₩</p>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-8 text-xs mt-1">
                  구매하기
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}