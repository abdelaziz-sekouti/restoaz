import { client } from "@/sanity/lib/client";
import { Navigation } from "@/components/navigation";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Menu | NeonBites",
    description: "Browse our full menu of signature dishes and daily specials.",
};

// Revalidate every 60 seconds so new items appear quickly
export const revalidate = 60;

async function getMenuItems() {
    return client.fetch(
        `*[_type == "menuItem"] | order(_createdAt desc) {
      _id,
      name,
      description,
      price,
      isSpecial,
      "imageUrl": image.asset->url
    }`
    );
}

type MenuItem = {
    _id: string;
    name: string;
    description?: string;
    price: number;
    isSpecial?: boolean;
    imageUrl?: string;
};

export default async function MenuPage() {
    const menuItems: MenuItem[] = await getMenuItems();

    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">
                {/* Header */}
                <section className="w-full py-16 bg-gradient-to-b from-black to-background border-b border-white/10">
                    <div className="container mx-auto px-4 text-center">
                        <Badge className="mb-4 bg-primary/20 text-primary border-primary">Our Menu</Badge>
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">
                            The <span className="text-primary drop-shadow-[0_0_15px_rgba(60,249,31,0.8)]">Full Menu</span>
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                            Every dish is crafted to electrify your senses. Browse, order, and glow.
                        </p>
                    </div>
                </section>

                {/* Menu Grid */}
                <section className="container mx-auto px-4 py-16">
                    {menuItems.length === 0 ? (
                        <div className="text-center py-24">
                            <p className="text-muted-foreground text-lg">No menu items yet. Add some in the{" "}
                                <a href="/studio" className="text-primary underline">Sanity Studio</a>.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {menuItems.map((item) => (
                                <Card key={item._id} className="bg-card border-white/5 overflow-hidden group hover:border-primary/50 transition-all duration-300">
                                    <div className="h-52 w-full relative overflow-hidden bg-muted">
                                        {item.imageUrl ? (
                                            <img
                                                src={`${item.imageUrl}?w=600&h=400&fit=crop&auto=format`}
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-4xl">🍽️</div>
                                        )}
                                        {item.isSpecial && (
                                            <Badge className="absolute top-3 right-3 bg-primary text-black font-bold shadow-[0_0_10px_rgba(60,249,31,0.5)]">
                                                Daily Special
                                            </Badge>
                                        )}
                                    </div>
                                    <CardHeader>
                                        <div className="flex justify-between items-start gap-2">
                                            <CardTitle className="text-xl">{item.name}</CardTitle>
                                            <span className="text-primary font-bold text-lg whitespace-nowrap">${item.price?.toFixed(2)}</span>
                                        </div>
                                        {item.description && (
                                            <CardDescription>{item.description}</CardDescription>
                                        )}
                                    </CardHeader>
                                    <CardFooter>
                                        <Button className="w-full bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-black transition-all duration-300">
                                            Add to Order
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <footer className="border-t border-white/10 bg-black py-8 text-center text-muted-foreground text-sm">
                © 2026 NeonBites · RestoAz. All rights reserved.
            </footer>
        </div>
    );
}
