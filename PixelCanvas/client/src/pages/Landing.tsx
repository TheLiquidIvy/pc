import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Palette, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { AlternatingText } from "@/components/AlternatingText";
import { Header } from "@/components/Header";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 px-4 bg-gradient-to-b from-card to-background">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center space-y-8">
              <h1 className="text-6xl md:text-7xl font-black tracking-tight">
                <AlternatingText text="Creative Portfolio Premium Shop" />
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                Explore cutting-edge creative projects and discover premium products 
                with a <span className="text-primary font-semibold">bold</span>, 
                <span className="text-accent font-semibold"> futuristic</span> aesthetic
              </p>

              <div className="flex flex-wrap gap-4 justify-center pt-4">
                <Button asChild size="lg" variant="default" className="bg-primary hover:bg-primary" data-testid="button-view-portfolio">
                  <Link href="/portfolio">
                    <a className="flex items-center gap-2">
                      <Palette className="h-5 w-5" />
                      View Portfolio
                      <ArrowRight className="h-5 w-5" />
                    </a>
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10" data-testid="button-browse-shop">
                  <Link href="/shop">
                    <a className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5" />
                      Browse Shop
                      <ArrowRight className="h-5 w-5" />
                    </a>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold text-center mb-12">
              <AlternatingText text="Why Choose Us" />
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-8 hover-elevate transition-all border border-primary/20">
                <div className="h-12 w-12 rounded-md bg-primary/10 flex items-center justify-center mb-6">
                  <Palette className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">
                  Stunning Projects
                </h3>
                <p className="text-muted-foreground">
                  Browse through a curated collection of creative projects showcasing innovative design and development work.
                </p>
              </Card>

              <Card className="p-8 hover-elevate transition-all border border-accent/20">
                <div className="h-12 w-12 rounded-md bg-accent/10 flex items-center justify-center mb-6">
                  <ShoppingBag className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-accent">
                  Premium Products
                </h3>
                <p className="text-muted-foreground">
                  Shop exclusive clothing, graphics, and print-on-demand services with unique designs and quality materials.
                </p>
              </Card>

              <Card className="p-8 hover-elevate transition-all border border-primary/20">
                <div className="h-12 w-12 rounded-md bg-primary/10 flex items-center justify-center mb-6">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">
                  Seamless Experience
                </h3>
                <p className="text-muted-foreground">
                  Enjoy a streamlined shopping experience with secure checkout and fast, reliable order processing.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-card">
          <div className="container mx-auto max-w-4xl text-center space-y-8">
            <h2 className="text-5xl font-bold">
              <AlternatingText text="Ready to Get Started" />
            </h2>
            <p className="text-xl text-muted-foreground">
              Create an account to save your favorite items and track your orders
            </p>
            <Button asChild size="lg" variant="default" data-testid="button-login-cta">
              <a href="/api/login" className="inline-flex items-center gap-2">
                Sign Up / Log In
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-6xl text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} <span className="text-primary">Portfolio</span>
            <span className="text-accent">Shop</span>. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
