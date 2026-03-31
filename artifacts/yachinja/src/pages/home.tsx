import { useState, useEffect } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import yachijaLogo from "@assets/ReactNativeBlobUtilTmp_pnuhq4dgw5rshdm10czwi_1774975290444.png";

const KBO_GAMES = [
  { id: 1, home: "KIA", away: "SSG", homeScore: 5, awayScore: 2, status: "8회말", inProgress: true },
  { id: 2, home: "LG", away: "두산", homeScore: 3, awayScore: 4, status: "종료", inProgress: false },
  { id: 3, home: "삼성", away: "한화", homeScore: 1, awayScore: 1, status: "5회초", inProgress: true },
  { id: 4, home: "NC", away: "롯데", homeScore: 2, awayScore: 0, status: "3회말", inProgress: true },
  { id: 5, home: "KT", away: "키움", homeScore: 6, awayScore: 3, status: "7회말", inProgress: true },
];

export function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = document.querySelector(".home-scroll");
    if (!el) return;
    const handler = () => setScrolled(el.scrollTop > 20);
    el.addEventListener("scroll", handler);
    return () => el.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="flex flex-col gap-0 pb-24 home-scroll">
      {/* Header */}
      <header
        className={cn(
          "sticky top-0 z-50 py-3 px-4 flex items-center justify-between transition-all duration-300",
          scrolled
            ? "bg-black/95 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/50"
            : "bg-transparent"
        )}
      >
        <img
          src={yachijaLogo}
          alt="YACHINJA"
          className="h-8 w-auto object-contain"
          data-testid="logo-header"
        />
        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-white/60 tracking-widest">
          KBO
        </div>
      </header>

      {/* Hero Banner — logo front and center */}
      <section className="relative -mt-14 overflow-hidden" style={{ height: "340px" }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent z-10" />
        <img
          src={yachijaLogo}
          alt="YACHINJA"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          data-testid="hero-logo"
        />
        {/* Bottom overlay text */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 z-20">
          <p className="text-white/50 text-[10px] font-bold tracking-[0.3em] uppercase mb-1">야구에 미친 자</p>
          <p className="text-white/80 text-xs">2025 시즌 공식 굿즈 라인업 오픈</p>
        </div>
      </section>

      <main className="flex flex-col gap-8 px-4 pt-6">
        {/* Live Scores Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold flex items-center gap-2">
              <span className="live-dot" />
              LIVE 스코어
            </h2>
            <span className="text-xs text-muted-foreground font-medium">전체보기</span>
          </div>

          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4">
            {KBO_GAMES.map((game) => (
              <div
                key={game.id}
                className={cn(
                  "min-w-[160px] p-4 rounded-xl border flex flex-col gap-2 relative overflow-hidden",
                  game.inProgress
                    ? "bg-card/80 border-primary/40 shadow-[0_0_20px_-6px_rgba(227,25,55,0.35)]"
                    : "bg-card/40 border-border/30 opacity-70"
                )}
              >
                {game.inProgress && (
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-bl-full blur-2xl pointer-events-none" />
                )}
                <div className="text-xs font-bold">
                  <span className={game.inProgress ? "text-primary" : "text-muted-foreground"}>
                    {game.status}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 mt-1">
                  <div className="flex justify-between items-center font-bold text-base">
                    <span className="text-white/90">{game.away}</span>
                    <span className={cn("font-bangers text-xl", game.awayScore > game.homeScore ? "text-accent" : "text-white/40")}>
                      {game.awayScore}
                    </span>
                  </div>
                  <div className="h-px bg-white/5" />
                  <div className="flex justify-between items-center font-bold text-base">
                    <span className="text-white/90">{game.home}</span>
                    <span className={cn("font-bangers text-xl", game.homeScore >= game.awayScore ? "text-accent" : "text-white/40")}>
                      {game.homeScore}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* News */}
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-bold">야친자 HOT 이슈</h2>
          <div className="rounded-xl overflow-hidden relative group cursor-pointer border border-border/30">
            <div className="aspect-[16/9] bg-zinc-900 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1508344928928-7137b29de682?q=80&w=1000&auto=format&fit=crop"
                alt="Baseball stadium"
                className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
              <div className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-sm w-fit mb-2 uppercase tracking-wider">
                Breaking
              </div>
              <h3 className="font-bold text-base leading-tight mb-1 text-white">역대급 명승부, 가을야구를 향한 피튀기는 전쟁</h3>
              <p className="text-xs text-zinc-400">오늘 경기 결과에 따라 순위가 요동칩니다.</p>
            </div>
          </div>
        </section>

        {/* Featured Merch — 로고 이미지 상품 카드 */}
        <section className="pb-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold">인기 굿즈</h2>
            <Link href="/shop" className="text-xs text-primary font-bold tracking-wide">더보기 →</Link>
          </div>

          {/* Featured drop card — full width with logo */}
          <Link href="/shop">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 mb-3 group cursor-pointer">
              <img
                src={yachijaLogo}
                alt="YACHINJA 후디"
                className="w-full aspect-[4/3] object-cover object-center group-hover:scale-105 transition-transform duration-500"
                data-testid="img-featured-hoodie"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-bold text-primary/80 tracking-[0.2em] uppercase">Limited Drop</span>
                  <p className="text-white font-bold text-sm mt-0.5">야친자 레드 후디</p>
                </div>
                <span className="font-bangers text-accent text-xl tracking-wide">59,000₩</span>
              </div>
              <div className="absolute top-3 right-3 bg-primary text-white text-[9px] font-bold px-2 py-1 rounded-full tracking-wide">
                HOT
              </div>
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card/60 rounded-xl border border-border/40 overflow-hidden flex flex-col">
              <div className="aspect-square bg-zinc-900/80 flex items-center justify-center relative overflow-hidden">
                <img src={yachijaLogo} alt="" className="w-full h-full object-cover opacity-40 scale-110" />
                <span className="absolute font-bangers text-4xl text-white/20 tracking-widest">TEE</span>
              </div>
              <div className="p-3">
                <h4 className="text-xs font-medium text-zinc-300 line-clamp-1 mb-1">야친자 오리지널 블랙</h4>
                <p className="text-accent font-bangers text-lg">35,000₩</p>
              </div>
            </div>
            <div className="bg-card/60 rounded-xl border border-border/40 overflow-hidden flex flex-col">
              <div className="aspect-square bg-zinc-900/80 flex items-center justify-center relative overflow-hidden">
                <img src={yachijaLogo} alt="" className="w-full h-full object-cover opacity-40 scale-110" />
                <span className="absolute font-bangers text-4xl text-white/20 tracking-widest">CAP</span>
                <div className="absolute top-2 right-2 bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm">NEW</div>
              </div>
              <div className="p-3">
                <h4 className="text-xs font-medium text-zinc-300 line-clamp-1 mb-1">야친자 시그니처 볼캡</h4>
                <p className="text-accent font-bangers text-lg">29,000₩</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
