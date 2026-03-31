import { Link, useLocation } from "wouter";
import { User, Trophy, Activity, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

const TEAMS = [
  { id: "kia", name: "KIA", color: "#EA0029" },
  { id: "lg", name: "LG", color: "#C30452" },
  { id: "doosan", name: "두산", color: "#131230" },
  { id: "ssg", name: "SSG", color: "#CE0E2D" },
  { id: "samsung", name: "삼성", color: "#074CA1" },
  { id: "nc", name: "NC", color: "#071D4E" },
  { id: "kt", name: "KT", color: "#000000" },
  { id: "lotte", name: "롯데", color: "#041E42" },
  { id: "hanwha", name: "한화", color: "#FF6600" },
  { id: "kiwoom", name: "키움", color: "#570514" },
];

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 flex flex-col bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 h-14">
        <Link href="/" className="flex items-center gap-2" data-testid="link-home">
          <span className="font-['Bebas_Neue'] text-2xl tracking-wider text-white">
            KBO FAN HUB
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/live" className={cn("text-muted-foreground hover:text-white transition-colors", location === "/live" && "text-white")} data-testid="link-live">
            <Activity className="w-5 h-5" />
          </Link>
          <Link href="/standings" className={cn("text-muted-foreground hover:text-white transition-colors", location === "/standings" && "text-white")} data-testid="link-standings">
            <Trophy className="w-5 h-5" />
          </Link>
          <Link href="/shop" className={cn("text-muted-foreground hover:text-white transition-colors", location === "/shop" && "text-primary")} data-testid="link-shop">
            <ShoppingBag className="w-5 h-5" />
          </Link>
          <Link href="/my" className={cn("text-muted-foreground hover:text-white transition-colors", location === "/my" && "text-white")} data-testid="link-my">
            <User className="w-5 h-5" />
          </Link>
        </nav>
      </div>

      {/* Team Strip */}
      <div className="w-full overflow-x-auto hide-scrollbar border-t border-border/50 bg-card/30">
        <div className="flex px-4 py-2 gap-3 min-w-max">
          {TEAMS.map((team) => (
            <button
              key={team.id}
              className="flex items-center justify-center w-9 h-9 rounded-full font-bold text-xs text-white relative group overflow-hidden transition-transform hover:scale-110 shrink-0"
              style={{ backgroundColor: team.color }}
              data-testid={`btn-team-${team.id}`}
            >
              {/* Add a slight inner shadow/border for dimension */}
              <div className="absolute inset-0 border border-white/20 rounded-full" />
              {team.name.substring(0, 2)}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
