import { Settings, Bell, Bookmark, ChevronRight, User } from "lucide-react";

export default function My() {
  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 pb-8 border-b border-border bg-gradient-to-b from-card to-background">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#041E42] border-2 border-orange-500 flex items-center justify-center text-xl font-bold">
            갈매기
          </div>
          <div>
            <h1 className="text-xl font-bold">갈매기짱</h1>
            <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-[#041E42] inline-block" />
              롯데 자이언츠 팬
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2">
        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 mt-4 px-2">Account</div>
        
        <button className="flex items-center justify-between p-4 bg-card rounded-xl border border-border hover:bg-muted/50 transition-colors" data-testid="btn-profile">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-muted-foreground" />
            <span>프로필 수정</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        <button className="flex items-center justify-between p-4 bg-card rounded-xl border border-border hover:bg-muted/50 transition-colors" data-testid="btn-notifications">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span>알림 설정</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">ON</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
        </button>

        <button className="flex items-center justify-between p-4 bg-card rounded-xl border border-border hover:bg-muted/50 transition-colors" data-testid="btn-bookmarks">
          <div className="flex items-center gap-3">
            <Bookmark className="w-5 h-5 text-muted-foreground" />
            <span>관심 경기</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 mt-6 px-2">App</div>

        <button className="flex items-center justify-between p-4 bg-card rounded-xl border border-border hover:bg-muted/50 transition-colors" data-testid="btn-settings">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-muted-foreground" />
            <span>설정</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
