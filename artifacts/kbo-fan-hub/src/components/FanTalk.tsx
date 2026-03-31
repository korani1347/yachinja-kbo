import { MessageSquare, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const TEAM_COLORS: Record<string, string> = {
  "KIA": "#EA0029", "LG": "#C30452", "두산": "#131230", "SSG": "#CE0E2D",
  "삼성": "#074CA1", "NC": "#071D4E", "KT": "#000000", "롯데": "#041E42",
  "한화": "#FF6600", "키움": "#570514"
};

const MOCK_POSTS = [
  { id: 1, user: "갈매기짱", team: "롯데", time: "2분 전", msg: "오늘 롯데 제발... 선발만 잘 버텨줘라 제발", isMe: false },
  { id: 2, user: "잠실왕", team: "LG", time: "3분 전", msg: "임찬규 오늘 완봉승 각이다 ㅋㅋㅋ 진짜", isMe: true },
  { id: 3, user: "눕동마스터", team: "KIA", time: "5분 전", msg: "양현종 진짜 레전드... 40살에 이 퍼포먼스가 말이 돼?", isMe: false },
  { id: 4, user: "심판OUT", team: "두산", time: "7분 전", msg: "저 볼 판정 실화냐?? 완전 스트라이크였는데 눈 달린 거 맞냐고", isMe: true },
  { id: 5, user: "오원석팬", team: "SSG", time: "10분 전", msg: "오원석 오늘 7이닝 무실점 ㄷㄷ 진짜 에이스 등극", isMe: false },
  { id: 6, user: "야구바라기", team: "한화", time: "12분 전", msg: "문동주 직구 158km 실화? 이 녀석 올해 20승 각", isMe: true },
];

export default function FanTalk() {
  const [val, setVal] = useState("");

  return (
    <section className="py-6 flex flex-col">
      <div className="flex items-center justify-between px-4 mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <span className="font-['Bebas_Neue'] text-xl tracking-wide mt-1">FAN TALK</span>
        </h2>
      </div>

      <div className="bg-card/50 mx-4 rounded-xl border border-border flex flex-col h-[400px]">
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {MOCK_POSTS.map((post) => (
            <div key={post.id} className={cn("flex flex-col max-w-[85%]", post.isMe ? "self-end items-end" : "self-start items-start")} data-testid={`chat-msg-${post.id}`}>
              <div className="flex items-center gap-2 mb-1.5 px-1">
                {!post.isMe && (
                  <>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: TEAM_COLORS[post.team] }} />
                    <span className="text-xs font-medium text-muted-foreground">{post.user}</span>
                    <span className="text-[10px] text-muted-foreground/60">{post.time}</span>
                  </>
                )}
                {post.isMe && (
                  <>
                    <span className="text-[10px] text-muted-foreground/60">{post.time}</span>
                    <span className="text-xs font-medium text-muted-foreground">{post.user}</span>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: TEAM_COLORS[post.team] }} />
                  </>
                )}
              </div>
              <div className={cn(
                "px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                post.isMe 
                  ? "bg-primary text-primary-foreground rounded-tr-sm" 
                  : "bg-muted text-foreground rounded-tl-sm"
              )}>
                {post.msg}
              </div>
            </div>
          ))}
        </div>
        
        {/* Fake input area */}
        <div className="p-3 border-t border-border bg-background/50 rounded-b-xl">
          <div className="flex gap-2 relative">
            <input 
              type="text" 
              placeholder="응원 메시지를 남겨보세요" 
              className="flex-1 bg-muted/50 border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary/50 transition-colors"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              data-testid="input-chat"
            />
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-full aspect-square flex items-center justify-center transition-colors" data-testid="btn-send-chat">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
