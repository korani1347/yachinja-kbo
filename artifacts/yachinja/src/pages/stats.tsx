import { cn } from "@/lib/utils";

const TEAMS = [
  { rank: 1, name: "KIA", played: 144, win: 87, draw: 2, lose: 55, winRate: "0.613", gap: "-" },
  { rank: 2, name: "삼성", played: 144, win: 78, draw: 2, lose: 64, winRate: "0.549", gap: "9.0" },
  { rank: 3, name: "LG", played: 144, win: 76, draw: 2, lose: 66, winRate: "0.535", gap: "11.0" },
  { rank: 4, name: "두산", played: 144, win: 74, draw: 2, lose: 68, winRate: "0.521", gap: "13.0" },
  { rank: 5, name: "KT", played: 144, win: 72, draw: 2, lose: 70, winRate: "0.507", gap: "15.0" },
  { rank: 6, name: "SSG", played: 144, win: 72, draw: 2, lose: 70, winRate: "0.507", gap: "15.0" },
  { rank: 7, name: "롯데", played: 144, win: 66, draw: 4, lose: 74, winRate: "0.471", gap: "20.0" },
  { rank: 8, name: "한화", played: 144, win: 66, draw: 2, lose: 76, winRate: "0.465", gap: "21.0" },
  { rank: 9, name: "NC", played: 144, win: 61, draw: 2, lose: 81, winRate: "0.430", gap: "26.0" },
  { rank: 10, name: "키움", played: 144, win: 58, draw: 0, lose: 86, winRate: "0.403", gap: "30.0" },
];

export function StatsPage() {
  return (
    <div className="flex flex-col gap-6 pb-24 min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/50 py-4 px-4">
        <h1 className="text-xl font-bold text-white tracking-tight">정규시즌 순위</h1>
      </header>

      <main className="px-4">
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto hide-scrollbar">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-muted-foreground uppercase bg-zinc-900/50">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold text-center w-12">순위</th>
                  <th scope="col" className="px-2 py-3 font-bold w-24">팀명</th>
                  <th scope="col" className="px-2 py-3 font-bold text-center">경기</th>
                  <th scope="col" className="px-2 py-3 font-bold text-center">승</th>
                  <th scope="col" className="px-2 py-3 font-bold text-center">무</th>
                  <th scope="col" className="px-2 py-3 font-bold text-center">패</th>
                  <th scope="col" className="px-2 py-3 font-bold text-center text-accent">승률</th>
                  <th scope="col" className="px-4 py-3 font-bold text-center">승차</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {TEAMS.map((team, idx) => (
                  <tr 
                    key={team.name} 
                    className={cn(
                      "bg-card hover:bg-zinc-800/50 transition-colors",
                      idx < 5 ? "border-l-2 border-l-primary" : "border-l-2 border-l-transparent",
                      team.name === "KIA" ? "bg-primary/5" : ""
                    )}
                  >
                    <td className={cn(
                      "px-4 py-3 font-bangers text-lg text-center",
                      idx === 0 ? "text-accent" : "text-white"
                    )}>
                      {team.rank}
                    </td>
                    <td className="px-2 py-3 font-bold text-white whitespace-nowrap">
                      {team.name}
                    </td>
                    <td className="px-2 py-3 text-zinc-400 text-center">{team.played}</td>
                    <td className="px-2 py-3 text-white font-medium text-center">{team.win}</td>
                    <td className="px-2 py-3 text-zinc-400 text-center">{team.draw}</td>
                    <td className="px-2 py-3 text-zinc-400 text-center">{team.lose}</td>
                    <td className="px-2 py-3 font-bold text-accent text-center">{team.winRate}</td>
                    <td className="px-4 py-3 text-zinc-400 text-center">{team.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <p className="text-[10px] text-muted-foreground mt-3 text-right">
          * 1위~5위 팀은 가을야구 진출
        </p>
      </main>
    </div>
  );
}