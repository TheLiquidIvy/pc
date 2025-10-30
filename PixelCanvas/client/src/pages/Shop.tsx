import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlternatingText } from "@/components/AlternatingText";
import type { Product } from "@shared/schema";
import { Loader2, ShoppingCart } from "lucide-react";

const CATEGORIES = [
  { value: "all", label: "All Products" },
  { value: "clothes", label: "Clothes" },
  { value: "graphics", label: "Graphics" },
  { value: "pod", label: "POD Services" },
];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-6xl font-black tracking-tight">
            <AlternatingText text="Premium Shop" />
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover exclusive products from clothing to graphics and print-on-demand services
          </p>
        </div>

        <div className="mb-12">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 h-12">
              {CATEGORIES.map((category, index) => (
                <TabsTrigger
                  key={category.value}
                  value={category.value}
                  className={`text-sm font-medium ${
                    index % 2 === 0
                      ? "data-[state=active]:text-primary data-[state=active]:border-primary"
                      : "data-[state=active]:text-accent data-[state=active]:border-accent"
                  }`}
                  data-testid={`tab-${category.value}`}
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">
              No products available in this category yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <Card
                key={product.id}
                className="group overflow-hidden hover-elevate transition-all border border-card-border hover:scale-[1.02]"
                data-testid={`card-product-${product.id}`}
              >
                <Link href={`/products/${product.id}`}>
                  <a className="block">
                    <div className="aspect-square w-full overflow-hidden bg-muted relative">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                        data-testid={`img-product-${product.id}`}
                      />
                      {product.featured && (
                        <Badge className="absolute top-3 left-3 bg-primary" data-testid="badge-featured">
                          Featured
                        </Badge>
                      )}
                      {product.stock === 0 && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <Badge variant="destructive" className="text-sm">
                            Sold Out
                          </Badge>
                        </div>
                      )}
                    </div>

                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2" data-testid={`text-product-name-${product.id}`}>
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className={`text-2xl font-bold ${index % 2 === 0 ? "text-accent" : "text-primary"}`} data-testid={`text-price-${product.id}`}>
                          ${parseFloat(product.price).toFixed(2)}
                        </span>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.preventDefault();
                            window.location.href = `/products/${product.id}`;
                          }}
                          data-testid={`button-quick-view-${product.id}`}
                        >
                          <ShoppingCart className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </a>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
