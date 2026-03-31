import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";

import Home from "@/pages/Home";
import Live from "@/pages/Live";
import StandingsPage from "@/pages/StandingsPage";
import My from "@/pages/My";
import Shop from "@/pages/Shop";
import NotFound from "@/pages/not-found";
import Header from "@/components/Header";

const queryClient = new QueryClient();

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full max-w-md mx-auto bg-background border-x border-border/50 relative shadow-2xl overflow-hidden">
      <Header />
      <main className="flex-1 flex flex-col overflow-y-auto hide-scrollbar pb-8">
        {children}
      </main>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/live" component={Live} />
      <Route path="/standings" component={StandingsPage} />
      <Route path="/shop" component={Shop} />
      <Route path="/my" component={My} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppLayout>
            <Router />
          </AppLayout>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
