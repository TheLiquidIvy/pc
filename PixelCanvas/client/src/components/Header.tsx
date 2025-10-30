import { Link, useLocation } from "wouter";
import { ShoppingCart, User, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { CartItem } from "@shared/schema";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Header() {
  const [location] = useLocation();
  const { user, isAuthenticated, isLoading, isAdmin } = useAuth();

  const { data: cartItems = [] } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
    enabled: isAuthenticated,
  });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" data-testid="link-home">
          <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3 transition-all">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center font-mono text-sm font-bold text-primary-foreground">
                PS
              </div>
              <span className="text-xl font-bold">
                <span className="text-primary">Portfolio</span>
                <span className="text-accent">Shop</span>
              </span>
            </div>
          </a>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/portfolio" data-testid="link-portfolio">
            <a className={`text-sm font-medium transition-colors hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
              location === "/portfolio" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}>
              Portfolio
            </a>
          </Link>
          <Link href="/shop" data-testid="link-shop">
            <a className={`text-sm font-medium transition-colors hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
              location === "/shop" ? "text-accent" : "text-muted-foreground hover:text-foreground"
            }`}>
              Shop
            </a>
          </Link>
          {isAuthenticated && (
            <Link href="/dashboard" data-testid="link-dashboard">
              <a className={`text-sm font-medium transition-colors hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
                location === "/dashboard" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}>
                Dashboard
              </a>
            </Link>
          )}
          {isAdmin && (
            <Link href="/admin" data-testid="link-admin">
              <a className={`text-sm font-medium transition-colors hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
                location === "/admin" ? "text-accent" : "text-muted-foreground hover:text-foreground"
              }`}>
                Admin
              </a>
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated && (
            <Link href="/cart" data-testid="link-cart">
              <Button size="icon" variant="ghost" className="relative" data-testid="button-cart">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge
                    variant="default"
                    className="absolute -top-1 -right-1 h-5 min-w-5 flex items-center justify-center rounded-full p-0 text-xs"
                    data-testid="badge-cart-count"
                  >
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>
          )}

          {isLoading ? (
            <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
          ) : isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="icon" variant="ghost" className="rounded-full" data-testid="button-user-menu">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} className="object-cover" />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user.firstName?.charAt(0) || user.email?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel data-testid="text-user-email">
                  {user.email || "User"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" data-testid="link-menu-dashboard">
                    <a className="flex items-center gap-2 w-full cursor-pointer">
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </a>
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin" data-testid="link-menu-admin">
                      <a className="flex items-center gap-2 w-full cursor-pointer">
                        <LayoutDashboard className="h-4 w-4" />
                        Admin Panel
                      </a>
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <a href="/api/logout" className="flex items-center gap-2 cursor-pointer text-destructive" data-testid="link-logout">
                    <LogOut className="h-4 w-4" />
                    Log out
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="default" data-testid="button-login">
              <a href="/api/login">
                <User className="h-4 w-4 mr-2" />
                Log in
              </a>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
