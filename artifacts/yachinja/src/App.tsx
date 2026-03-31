import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Home, Trophy, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";

import { HomePage } from "@/pages/home";
import { StatsPage } from "@/pages/stats";
import { ShopPage } from "@/pages/shop";
import { MyPage } from "@/pages/my";

const queryClient = new QueryClient();

function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "홈", icon: Home },
    { path: "/stats", label: "기록", icon: Trophy },
    { path: "/shop", label: "샵", icon: ShoppingBag },
    { path: "/my", label: "마이", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border z-50 px-2 py-2 pb-safe max-w-[430px] mx-auto">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;
          
          return (
            <a 
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, "", item.path);
                window.dispatchEvent(new PopStateEvent("popstate"));
              }}
              className={cn(
                "flex flex-col items-center gap-1 p-2 w-16 transition-all duration-200",
                isActive ? "text-primary" : "text-muted-foreground hover:text-white"
              )}
            >
              <Icon 
                size={24} 
                className={cn(
                  "transition-all duration-300", 
                  isActive ? "drop-shadow-[0_0_8px_rgba(227,25,55,0.6)] scale-110" : ""
                )} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={cn(
                "text-[10px] font-bold tracking-tight",
                isActive ? "text-primary" : "text-muted-foreground"
              )}>
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/stats" component={StatsPage} />
      <Route path="/shop" component={ShopPage} />
      <Route path="/my" component={MyPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="min-h-screen bg-black w-full flex justify-center overflow-x-hidden">
            <div className="w-full max-w-[430px] bg-background relative shadow-2xl shadow-primary/5 min-h-[100dvh] flex flex-col">
              <div className="flex-1 w-full">
                <Router />
              </div>
              <BottomNav />
            </div>
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;