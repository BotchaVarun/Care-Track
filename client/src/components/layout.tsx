import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { Activity, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();

  if (!user && location !== "/" && location !== "/login" && location !== "/signup") {
    return null; // Let the auth guard handle redirection
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-slate-900">
              Care<span className="text-blue-600">Track</span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-slate-600 hover:text-blue-600 hover:bg-blue-50">
                    Dashboard
                  </Button>
                </Link>
                <Button 
                  onClick={logout} 
                  variant="outline" 
                  size="sm"
                  className="gap-2 border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              location !== "/login" && location !== "/signup" && (
                <div className="flex gap-3">
                  <Link href="/login">
                    <Button variant="ghost" className="text-slate-600">Log In</Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )
            )}
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 animate-in fade-in duration-500">
        {children}
      </main>
    </div>
  );
}
