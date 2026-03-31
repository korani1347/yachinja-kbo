import LiveScoreboard from "@/components/LiveScoreboard";

export default function Live() {
  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-muted/10 p-6 flex flex-col items-center justify-center border-b border-border/50 mb-4">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
          <div className="w-8 h-8 rounded-full bg-primary animate-ping" />
        </div>
        <h1 className="font-['Bebas_Neue'] text-3xl tracking-widest text-white">LIVE COVERAGE</h1>
        <p className="text-muted-foreground text-sm mt-2">Expanded game view coming soon</p>
      </div>
      
      <LiveScoreboard />
    </div>
  );
}
