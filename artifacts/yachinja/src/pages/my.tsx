import { Settings, ChevronRight, Heart, Bell, Ticket, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MyPage() {
  return (
    <div className="flex flex-col gap-6 pb-24 min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm py-4 px-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white tracking-tight">마이페이지</h1>
        <button className="p-1 text-zinc-400 hover:text-white transition-colors">
          <Settings size={22} />
        </button>
      </header>

      <main className="px-4 flex flex-col gap-6">
        {/* Profile Card */}
        <div className="bg-card rounded-2xl p-5 border border-border flex items-center gap-4 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
          
          <div className="w-16 h-16 rounded-full border-2 border-primary overflow-hidden bg-zinc-900 flex-shrink-0 flex items-center justify-center relative z-10">
            <span className="font-bangers text-2xl text-zinc-600">Y</span>
          </div>
          
          <div className="flex flex-col flex-grow z-10">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold text-white">야구광인</h2>
              <span className="bg-accent/20 text-accent px-1.5 py-0.5 rounded text-[10px] font-bold border border-accent/20">Lv.12</span>
            </div>
            <p className="text-xs text-zinc-400">가입일: 2024.03.15</p>
          </div>
          
          <button className="z-10 p-2 text-zinc-400">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-zinc-900 rounded-xl p-3 flex flex-col items-center justify-center gap-1 border border-zinc-800">
            <Ticket size={20} className="text-primary mb-1" />
            <span className="text-xl font-bangers text-white">12</span>
            <span className="text-[10px] text-zinc-400 font-bold">직관 횟수</span>
          </div>
          <div className="bg-zinc-900 rounded-xl p-3 flex flex-col items-center justify-center gap-1 border border-zinc-800">
            <Heart size={20} className="text-primary mb-1" />
            <span className="text-xl font-bangers text-white">154</span>
            <span className="text-[10px] text-zinc-400 font-bold">좋아요</span>
          </div>
          <div className="bg-zinc-900 rounded-xl p-3 flex flex-col items-center justify-center gap-1 border border-zinc-800">
            <MapPin size={20} className="text-primary mb-1" />
            <span className="text-[14px] font-bold text-white mt-1 h-6 flex items-center">챔필</span>
            <span className="text-[10px] text-zinc-400 font-bold">자주 가는 구장</span>
          </div>
        </div>

        {/* My Team */}
        <section>
          <h3 className="text-sm font-bold text-zinc-400 mb-3 px-1">마이 팀</h3>
          <div className="bg-card rounded-xl border border-border p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-900 rounded-full flex items-center justify-center font-bold text-white text-xs border border-red-500">
                KIA
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">KIA 타이거즈</span>
                <span className="text-xs text-zinc-400">현재 1위 (87승 2무 55패)</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="text-xs h-8 border-zinc-700 bg-transparent">변경</Button>
          </div>
        </section>

        {/* Menu List */}
        <section>
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border/50 cursor-pointer hover:bg-zinc-800/50">
              <div className="flex items-center gap-3">
                <Ticket size={18} className="text-zinc-400" />
                <span className="text-sm font-medium text-white">예매 내역</span>
              </div>
              <ChevronRight size={16} className="text-zinc-500" />
            </div>
            <div className="flex items-center justify-between p-4 border-b border-border/50 cursor-pointer hover:bg-zinc-800/50">
              <div className="flex items-center gap-3">
                <Heart size={18} className="text-zinc-400" />
                <span className="text-sm font-medium text-white">관심 상품</span>
              </div>
              <ChevronRight size={16} className="text-zinc-500" />
            </div>
            <div className="flex items-center justify-between p-4 border-b border-border/50 cursor-pointer hover:bg-zinc-800/50">
              <div className="flex items-center gap-3">
                <Bell size={18} className="text-zinc-400" />
                <span className="text-sm font-medium text-white">알림 설정</span>
              </div>
              <ChevronRight size={16} className="text-zinc-500" />
            </div>
          </div>
        </section>

        <div className="flex justify-center mt-4">
          <button className="text-xs text-zinc-500 underline underline-offset-4">로그아웃</button>
        </div>
      </main>
    </div>
  );
}