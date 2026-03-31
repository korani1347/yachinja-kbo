import { Trophy, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_STANDINGS = [
  { rank: 1, team: "KIA", games: 5, wins: 4, losses: 1, draws: 0, pct: "0.800", gb: "0.0", recent: "4승1패" },
  { rank: 2, team: "LG", games: 5, wins: 4, losses: 1, draws: 0, pct: "0.800", gb: "0.0", recent: "4승1패" },
  { rank: 3, team: "SSG", games: 4, wins: 3, losses: 1, draws: 0, pct: "0.750", gb: "0.5", recent: "3승1패" },
  { rank: 4, team: "한화", games: 4, wins: 3, losses: 1, draws: 0, pct: "0.750", gb: "0.5", recent: "3승1패" },
  { rank: 5, team: "KT", games: 5, wins: 3, losses: 2, draws: 0, pct: "0.600", gb: "1.0", recent: "3승2패" },
  { rank: 6, team: "두산", games: 5, wins: 2, losses: 3, draws: 0, pct: "0.400", gb: "2.0", recent: "2승3패" },
  { rank: 7, team: "삼성", games: 5, wins: 2, losses: 3, draws: 0, pct: "0.400", gb: "2.0", recent: "2승3패" },
  { rank: 8, team: "NC", games: 4, wins: 1, losses: 3, draws: 0, pct: "0.250", gb: "2.5", recent: "1승3패" },
  { rank: 9, team: "키움", games: 5, wins: 1, losses: 4, draws: 0, pct: "0.200", gb: "3.0", recent: "1승4패" },
  { rank: 10, team: "롯데", games: 4, wins: 0, losses: 4, draws: 0, pct: "0.000", gb: "3.5", recent: "4패" },
];

export default function Standings() {
  return (
    <section className="py-6">
      <div className="flex items-center justify-between px-4 mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <span className="font-['Bebas_Neue'] text-xl tracking-wide mt-1">LEAGUE STANDINGS</span>
        </h2>
      </div>

      <div className="px-4">
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto hide-scrollbar">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/30 text-muted-foreground text-xs">
                <tr>
                  <th className="px-3 py-3 font-medium text-center w-10">순위</th>
                  <th className="px-3 py-3 font-medium">팀명</th>
                  <th className="px-2 py-3 font-medium text-right">승</th>
                  <th className="px-2 py-3 font-medium text-right">무</th>
                  <th className="px-2 py-3 font-medium text-right">패</th>
                  <th className="px-3 py-3 font-medium text-right">승률</th>
                  <th className="px-3 py-3 font-medium text-right">게임차</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {MOCK_STANDINGS.map((row) => {
                  const isFirst = row.rank === 1;
                  const isFavorite = row.team === "롯데";
                  
                  return (
                    <tr 
                      key={row.rank} 
                      className={cn(
                        "transition-colors hover:bg-muted/20",
                        isFavorite && "bg-orange-950/20"
                      )}
                      data-testid={`standings-row-${row.team}`}
                    >
                      <td className="px-3 py-3 text-center font-led text-base">
                        {isFirst ? <span className="text-amber-500 font-bold flex justify-center"><Crown className="w-5 h-5 fill-amber-500" /></span> : <span className="text-muted-foreground">{row.rank}</span>}
                      </td>
                      <td className="px-3 py-3 font-bold flex items-center gap-1.5 whitespace-nowrap">
                        {row.team}
                        {isFavorite && <span className="w-1.5 h-1.5 rounded-full bg-orange-500 ml-1"></span>}
                      </td>
                      <td className="px-2 py-3 text-right text-muted-foreground">{row.wins}</td>
                      <td className="px-2 py-3 text-right text-muted-foreground">{row.draws}</td>
                      <td className="px-2 py-3 text-right text-muted-foreground">{row.losses}</td>
                      <td className="px-3 py-3 text-right font-led font-bold text-amber-500/90">{row.pct}</td>
                      <td className="px-3 py-3 text-right font-led text-muted-foreground">{row.gb}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
