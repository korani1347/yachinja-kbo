import { Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_GAMES = [
  {
    id: 1,
    away: "LG",
    home: "KIA",
    awayScore: 2,
    homeScore: 5,
    inning: "8회말",
    status: "live",
    bases: [false, true, false],
    batter: "최형우",
    pitcher: "고우석",
    awayColor: "#C30452",
    homeColor: "#EA0029",
  },
  {
    id: 2,
    away: "두산",
    home: "삼성",
    awayScore: 4,
    homeScore: 4,
    inning: "11회초",
    status: "live",
    bases: [true, false, true],
    batter: "피렐라",
    pitcher: "최원준",
    awayColor: "#131230",
    homeColor: "#074CA1",
  },
  {
    id: 3,
    away: "SSG",
    home: "NC",
    awayScore: 7,
    homeScore: 3,
    inning: "종료",
    status: "final",
    bases: [false, false, false],
    batter: "-",
    pitcher: "오원석(승)",
    awayColor: "#CE0E2D",
    homeColor: "#071D4E",
  },
  {
    id: 4,
    away: "한화",
    home: "롯데",
    awayScore: 0,
    homeScore: 0,
    inning: "경기전 18:30",
    status: "upcoming",
    bases: [false, false, false],
    batter: "-",
    pitcher: "-",
    awayColor: "#FF6600",
    homeColor: "#041E42",
  },
  {
    id: 5,
    away: "KT",
    home: "키움",
    awayScore: 3,
    homeScore: 6,
    inning: "종료",
    status: "final",
    bases: [false, false, false],
    batter: "-",
    pitcher: "안우진(승)",
    awayColor: "#000000",
    homeColor: "#570514",
  },
];

function DiamondSVG({ bases }: { bases: boolean[] }) {
  // [1B, 2B, 3B]
  return (
    <svg width="24" height="24" viewBox="0 0 40 40" className="rotate-45 drop-shadow-md">
      {/* Outline */}
      <rect x="5" y="5" width="30" height="30" fill="none" stroke="#4b5563" strokeWidth="2" />
      {/* Home Plate */}
      <polygon points="35,35 38,35 35,38" fill="#e2e8f0" />
      
      {/* 1st Base (bottom right in unrotated, so after rotate it's right) */}
      <circle cx="35" cy="5" r="4" fill={bases[0] ? "#fbbf24" : "#1f2937"} stroke={bases[0] ? "#fbbf24" : "#4b5563"} strokeWidth="1" />
      {/* 2nd Base (top right) */}
      <circle cx="5" cy="5" r="4" fill={bases[1] ? "#fbbf24" : "#1f2937"} stroke={bases[1] ? "#fbbf24" : "#4b5563"} strokeWidth="1" />
      {/* 3rd Base (top left) */}
      <circle cx="5" cy="35" r="4" fill={bases[2] ? "#fbbf24" : "#1f2937"} stroke={bases[2] ? "#fbbf24" : "#4b5563"} strokeWidth="1" />
    </svg>
  );
}

export default function LiveScoreboard() {
  return (
    <section className="py-6">
      <div className="flex items-center justify-between px-4 mb-3">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Activity className="w-5 h-5 text-red-500 animate-pulse" />
          <span className="font-['Bebas_Neue'] text-xl tracking-wide mt-1">LIVE SCORE</span>
        </h2>
      </div>

      <div className="flex overflow-x-auto hide-scrollbar px-4 gap-4 pb-4 snap-x">
        {MOCK_GAMES.map((game) => (
          <div
            key={game.id}
            className={cn(
              "shrink-0 w-72 rounded-xl bg-card border border-border p-4 flex flex-col gap-3 snap-center relative overflow-hidden",
              game.status === "live" && "ring-1 ring-primary/50 shadow-[0_0_15px_rgba(34,197,94,0.15)]"
            )}
            data-testid={`card-game-${game.id}`}
          >
            {/* Status Badge */}
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "text-xs font-bold px-2 py-0.5 rounded",
                  game.status === "live" ? "bg-amber-500/20 text-amber-500" :
                  game.status === "upcoming" ? "bg-blue-500/20 text-blue-400" :
                  "bg-muted/30 text-muted-foreground"
                )}
              >
                {game.inning}
              </span>
              {game.status === "live" && (
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              )}
            </div>

            {/* Score */}
            <div className="flex flex-col gap-2 my-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-6 rounded-sm" style={{ backgroundColor: game.awayColor }} />
                  <span className="font-bold text-lg">{game.away}</span>
                </div>
                <span className={cn(
                  "font-led text-3xl",
                  game.status !== "upcoming" ? "text-amber-500" : "text-muted-foreground"
                )}>
                  {game.awayScore}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-6 rounded-sm" style={{ backgroundColor: game.homeColor }} />
                  <span className="font-bold text-lg">{game.home}</span>
                </div>
                <span className={cn(
                  "font-led text-3xl",
                  game.status !== "upcoming" ? "text-amber-500" : "text-muted-foreground"
                )}>
                  {game.homeScore}
                </span>
              </div>
            </div>

            {/* Match Info Line */}
            <div className="h-[1px] w-full bg-border/50 my-1" />
            
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground w-6">P</span>
                  <span className="font-medium text-white">{game.pitcher}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground w-6">B</span>
                  <span className="font-medium text-white">{game.batter}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-center bg-background rounded-lg p-2 border border-border/50">
                <DiamondSVG bases={game.bases} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
