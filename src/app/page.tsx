import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-24 md:py-32 lg:py-40 bg-[url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-background/80 md:bg-background/60 backdrop-blur-sm" />
          <div className="container relative mx-auto px-4 text-center md:text-left">
            <Badge className="mb-4 bg-primary/20 text-primary hover:bg-primary/30 border-primary shadow-[0_0_10px_rgba(60,249,31,0.3)]">
              Experience the Glow
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 text-white text-shadow-sm">
              Electrifying Flavors <br className="hidden md:block" />
              <span className="text-primary drop-shadow-[0_0_20px_rgba(60,249,31,0.8)]">Every Single Bite</span>
            </h1>
            <p className="max-w-[600px] mx-auto md:mx-0 text-gray-300 text-lg md:text-xl mb-8">
              Step into the neon-lit future of dining. RestoAz brings a cyberpunk aesthetic to world-class culinary art.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Button size="lg" className="w-full sm:w-auto bg-primary text-black hover:bg-primary/90 shadow-[0_0_20px_rgba(60,249,31,0.6)]">
                View Menu
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 hover:bg-white/10">
                Book a Table
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Dishes Section */}
        <section className="w-full py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Signature <span className="text-primary">Dishes</span></h2>
                <p className="text-muted-foreground">Curated entirely for the ultimate taste experience.</p>
              </div>
              <Button variant="ghost" className="hidden sm:inline-flex text-primary hover:text-primary/80 hover:bg-primary/10">
                See all dishes
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Dish 1 */}
              <Card className="bg-card border-white/5 overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="h-48 bg-muted w-full relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1544025162-8314152dbb09?auto=format&fit=crop&q=80" alt="Special Dish" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">Neon Noodle Bowl</CardTitle>
                    <span className="text-primary font-bold">$18.00</span>
                  </div>
                  <CardDescription>Spicy ramen with impossible meat and futuristic glowing broth.</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="secondary" className="w-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors">
                    Add to Order
                  </Button>
                </CardFooter>
              </Card>

              {/* Dish 2 */}
              <Card className="bg-card border-white/5 overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="h-48 bg-muted w-full relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80" alt="Pizza" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">Cyber Slice</CardTitle>
                    <span className="text-primary font-bold">$22.00</span>
                  </div>
                  <CardDescription>Activated charcoal crust with electric green pesto and burrata.</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="secondary" className="w-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors">
                    Add to Order
                  </Button>
                </CardFooter>
              </Card>

              {/* Dish 3 */}
              <Card className="bg-card border-white/5 overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="h-48 bg-muted w-full relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80" alt="Burger" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">SynthWave Burger</CardTitle>
                    <span className="text-primary font-bold">$16.00</span>
                  </div>
                  <CardDescription>Double smash burger wrapped in a signature black-bun with neon sauce.</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="secondary" className="w-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors">
                    Add to Order
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold tracking-tighter text-primary mb-4">NeonBites</h3>
            <p className="text-muted-foreground text-sm">
              The future of dining is here. Taste the glow.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li><Link href="/menu" className="hover:text-primary">Menu</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Admin</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/studio" className="hover:text-primary">Sanity Studio Login</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
