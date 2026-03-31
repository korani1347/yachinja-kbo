import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Home, Trophy, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";

const KBO_GAMES = [
  { id: 1, home: "KIA", away: "SSG", homeScore: 5, awayScore: 2, status: "8회말", inProgress: true },
  { id: 2, home: "LG", away: "두산", homeScore: 3, awayScore: 4, status: "종료", inProgress: false },
  { id: 3, home: "삼성", away: "한화", homeScore: 1, awayScore: 1, status: "5회초", inProgress: true },
  { id: 4, home: "NC", away: "롯데", homeScore: 2, awayScore: 0, status: "3회말", inProgress: true },
  { id: 5, home: "KT", away: "키움", homeScore: 6, awayScore: 3, status: "7회말", inProgress: true },
];

export function HomePage() {
  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/50 py-3 px-4 flex items-center justify-between">
        <h1 className="font-bangers text-3xl text-primary tracking-wider uppercase drop-shadow-[0_0_8px_rgba(227,25,55,0.5)]">
          Yachinja
        </h1>
        <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-xs font-bold text-accent">
          KBO
        </div>
      </header>

      <main className="flex flex-col gap-8 px-4">
        {/* Live Scores Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="live-dot"></span>
              LIVE 스코어
            </h2>
            <span className="text-xs text-muted-foreground font-medium">전체보기</span>
          </div>
          
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4">
            {KBO_GAMES.map((game) => (
              <div 
                key={game.id} 
                className={cn(
                  "min-w-[160px] p-4 rounded-xl border flex flex-col gap-2 relative overflow-hidden bg-card/80",
                  game.inProgress ? "border-primary/50 shadow-[0_0_15px_-5px_rgba(227,25,55,0.3)]" : "border-border/50 opacity-80"
                )}
              >
                {game.inProgress && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full blur-xl pointer-events-none"></div>
                )}
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className={game.inProgress ? "text-primary" : "text-muted-foreground"}>
                    {game.status}
                  </span>
                </div>
                
                <div className="flex flex-col gap-2 mt-1">
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>{game.away}</span>
                    <span className={cn("text-xl font-bangers", game.awayScore > game.homeScore ? "text-accent" : "text-muted-foreground")}>
                      {game.awayScore}
                    </span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>{game.home}</span>
                    <span className={cn("text-xl font-bangers", game.homeScore >= game.awayScore ? "text-accent" : "text-muted-foreground")}>
                      {game.homeScore}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Content / News */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">야친자 HOT 이슈</h2>
          <div className="rounded-xl overflow-hidden relative group cursor-pointer border border-border">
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
              <h3 className="font-bold text-lg leading-tight mb-1 text-white">역대급 명승부, 가을야구를 향한 피튀기는 전쟁</h3>
              <p className="text-xs text-zinc-400 line-clamp-1">오늘 경기 결과에 따라 순위가 요동칩니다.</p>
            </div>
          </div>
        </section>

        {/* Featured Merch preview */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold">인기 굿즈</h2>
            <Link href="/shop" className="text-xs text-primary font-bold">더보기</Link>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card rounded-xl border border-border overflow-hidden flex flex-col">
              <div className="aspect-square bg-zinc-900 p-4 flex items-center justify-center">
                <div className="w-full h-full bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-700 font-bangers text-2xl">TEE</div>
              </div>
              <div className="p-3">
                <h4 className="text-xs font-bold line-clamp-1 mb-1">야친자 오리지널 블랙</h4>
                <p className="text-accent font-bangers text-lg">35,000₩</p>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border overflow-hidden flex flex-col">
              <div className="aspect-square bg-zinc-900 p-4 flex items-center justify-center relative">
                <div className="absolute top-2 right-2 bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm z-10">HOT</div>
                <div className="w-full h-full bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-700 font-bangers text-2xl">CAP</div>
              </div>
              <div className="p-3">
                <h4 className="text-xs font-bold line-clamp-1 mb-1">야친자 시그니처 볼캡</h4>
                <p className="text-accent font-bangers text-lg">29,000₩</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}