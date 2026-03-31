import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_RESULTS = [
  { id: 1, date: "03.30", away: "두산", home: "KIA", awayScore: 2, homeScore: 8, awayH: 7, homeH: 12, awayE: 1, homeE: 0, winner: "KIA", winPitcher: "양현종", losePitcher: "최원준" },
  { id: 2, date: "03.30", away: "LG", home: "삼성", awayScore: 5, homeScore: 3, awayH: 9, homeH: 7, awayE: 0, homeE: 1, winner: "LG", winPitcher: "임찬규", losePitcher: "원태인" },
  { id: 3, date: "03.30", away: "SSG", home: "NC", awayScore: 7, homeScore: 3, awayH: 11, homeH: 6, awayE: 0, homeE: 2, winner: "SSG", winPitcher: "오원석", losePitcher: "박진우" },
  { id: 4, date: "03.29", away: "키움", home: "KT", awayScore: 4, homeScore: 5, awayH: 8, homeH: 10, awayE: 1, homeE: 0, winner: "KT", winPitcher: "소형준", losePitcher: "하영민" },
  { id: 5, date: "03.29", away: "롯데", home: "한화", awayScore: 1, homeScore: 6, awayH: 5, homeH: 9, awayE: 2, homeE: 0, winner: "한화", winPitcher: "문동주", losePitcher: "박세웅" }
];

export default function MatchResults() {
  return (
    <section className="py-4">
      <div className="flex items-center justify-between px-4 mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-muted-foreground" />
          <span className="font-['Bebas_Neue'] text-xl tracking-wide mt-1">RECENT RESULTS</span>
        </h2>
      </div>

      <div className="px-4 flex flex-col gap-3">
        {MOCK_RESULTS.map((match) => (
          <div key={match.id} className="bg-card border border-border rounded-lg overflow-hidden flex flex-col" data-testid={`match-result-${match.id}`}>
            {/* Header row */}
            <div className="bg-muted/20 px-3 py-1.5 flex justify-between items-center text-xs text-muted-foreground border-b border-border/50">
              <span className="font-medium">{match.date}</span>
              <div className="flex gap-3">
                <span className="flex items-center gap-1"><span className="text-[10px] bg-primary/20 text-primary px-1 rounded">승</span> {match.winPitcher}</span>
                <span className="flex items-center gap-1"><span className="text-[10px] bg-destructive/20 text-destructive px-1 rounded">패</span> {match.losePitcher}</span>
              </div>
            </div>

            {/* Score row */}
            <div className="grid grid-cols-[1fr_auto_1fr] p-3 items-center">
              {/* Away */}
              <div className={cn("flex flex-col gap-1 items-end", match.winner === match.away ? "text-white" : "text-muted-foreground")}>
                <span className="font-bold text-base">{match.away}</span>
                <div className="flex gap-2 text-[10px] opacity-80">
                  <span>H {match.awayH}</span>
                  <span>E {match.awayE}</span>
                </div>
              </div>

              {/* Score */}
              <div className="flex items-center gap-3 px-6">
                <span className={cn("font-led text-2xl", match.winner === match.away ? "text-amber-500" : "text-muted-foreground")}>{match.awayScore}</span>
                <span className="text-muted-foreground/50 text-sm">:</span>
                <span className={cn("font-led text-2xl", match.winner === match.home ? "text-amber-500" : "text-muted-foreground")}>{match.homeScore}</span>
              </div>

              {/* Home */}
              <div className={cn("flex flex-col gap-1 items-start", match.winner === match.home ? "text-white" : "text-muted-foreground")}>
                <span className="font-bold text-base">{match.home}</span>
                <div className="flex gap-2 text-[10px] opacity-80">
                  <span>H {match.homeH}</span>
                  <span>E {match.homeE}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
