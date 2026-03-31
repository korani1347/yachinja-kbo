import LiveScoreboard from "@/components/LiveScoreboard";
import MatchResults from "@/components/MatchResults";
import Standings from "@/components/Standings";
import FanTalk from "@/components/FanTalk";

export default function Home() {
  return (
    <div className="flex flex-col pb-12 w-full animate-in fade-in duration-500">
      <LiveScoreboard />
      
      <div className="px-4">
        <div className="h-px w-full bg-border/50" />
      </div>

      <MatchResults />

      <div className="px-4">
        <div className="h-px w-full bg-border/50" />
      </div>

      <Standings />

      <div className="px-4">
        <div className="h-px w-full bg-border/50" />
      </div>

      <FanTalk />
    </div>
  );
}
