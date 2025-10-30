import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AlternatingText } from "@/components/AlternatingText";
import type { Order, OrderItem } from "@shared/schema";
import { Loader2, Package, Clock, Truck, CheckCircle, XCircle } from "lucide-react";

interface OrderWithItems extends Order {
  items: OrderItem[];
}

const statusConfig = {
  pending: { label: "Pending", icon: Clock, color: "text-yellow-500", bg: "bg-yellow-500/10" },
  processing: { label: "Processing", icon: Package, color: "text-primary", bg: "bg-primary/10" },
  shipped: { label: "Shipped", icon: Truck, color: "text-accent", bg: "bg-accent/10" },
  delivered: { label: "Delivered", icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/10" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
};

export default function UserDashboard() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: orders = [], isLoading } = useQuery<OrderWithItems[]>({
    queryKey: ["/api/orders"],
    enabled: isAuthenticated,
  });

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <h1 className="text-6xl font-black mb-12 text-center">
          <AlternatingText text="My Dashboard" />
        </h1>

        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          <Card className="lg:col-span-1 p-8 text-center space-y-4">
            <Avatar className="h-24 w-24 mx-auto">
              <AvatarImage src={user?.profileImageUrl || undefined} alt={user?.firstName || "User"} className="object-cover" />
              <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold" data-testid="text-user-name">
                {user?.firstName || user?.lastName
                  ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
                  : "User"}
              </h2>
              <p className="text-sm text-muted-foreground" data-testid="text-user-email">
                {user?.email}
              </p>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
              <p className="text-3xl font-bold text-primary" data-testid="text-order-count">
                {orders.length}
              </p>
            </div>
          </Card>

          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold mb-6">
              <AlternatingText text="Order History" />
            </h2>

            {orders.length === 0 ? (
              <Card className="p-12 text-center">
                <Package className="h-16 w-16 mx-auto mb-6 text-muted-foreground" />
                <h3 className="text-2xl font-bold mb-4">No orders yet</h3>
                <p className="text-muted-foreground">
                  Your orders will appear here once you make a purchase
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const status = statusConfig[order.status as keyof typeof statusConfig] || statusConfig.pending;
                  const StatusIcon = status.icon;

                  return (
                    <Card key={order.id} className="p-6" data-testid={`card-order-${order.id}`}>
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Order ID: <span className="font-mono">{order.id.slice(0, 8)}</span>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.createdAt!).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <Badge className={`${status.bg} ${status.color}`} data-testid={`badge-status-${order.id}`}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {status.label}
                        </Badge>
                      </div>

                      <div className="space-y-3 mb-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex gap-3" data-testid={`order-item-${item.id}`}>
                            <div className="w-16 h-16 rounded-md overflow-hidden bg-muted border border-card-border flex-shrink-0">
                              <img
                                src={item.productImage}
                                alt={item.productName}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{item.productName}</p>
                              <p className="text-sm text-muted-foreground">
                                Quantity: {item.quantity}
                                {item.variant && ` • ${item.variant}`}
                              </p>
                            </div>
                            <div className="text-accent font-semibold">
                              ${parseFloat(item.price).toFixed(2)}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-border pt-4">
                        <div className="flex justify-between items-center">
                          <div className="text-sm text-muted-foreground">
                            <p>
                              {order.shippingName}
                            </p>
                            <p>
                              {order.shippingAddress}, {order.shippingCity}
                            </p>
                            <p>
                              {order.shippingPostalCode}, {order.shippingCountry}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground mb-1">Total</p>
                            <p className="text-2xl font-bold text-primary" data-testid={`text-total-${order.id}`}>
                              ${parseFloat(order.total).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
