import Standings from "@/components/Standings";

export default function StandingsPage() {
  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Standings />
      
      <div className="px-4 py-8 text-center text-muted-foreground text-sm">
        <p>팀/개인 상세 기록은 준비중입니다.</p>
      </div>
    </div>
  );
}
