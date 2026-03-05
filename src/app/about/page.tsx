import { Navigation } from "@/components/navigation";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Story | NeonBites",
    description: "Discover the story behind NeonBites and Chef Abdelaziz Sekouti.",
};

export default function AboutPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">
                {/* Hero */}
                <section className="w-full py-20 bg-gradient-to-b from-black to-background border-b border-white/10">
                    <div className="container mx-auto px-4 text-center">
                        <Badge className="mb-4 bg-primary/20 text-primary border-primary">Our Story</Badge>
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">
                            Meet the <span className="text-primary drop-shadow-[0_0_15px_rgba(60,249,31,0.8)]">Chef</span>
                        </h1>
                    </div>
                </section>

                {/* Story Section */}
                <section className="container mx-auto px-4 py-20 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="relative rounded-2xl overflow-hidden aspect-square shadow-[0_0_40px_rgba(60,249,31,0.2)] border border-primary/20">
                            <img
                                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800"
                                alt="Chef Abdelaziz Sekouti"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Chef Abdelaziz Sekouti</h2>
                            <p className="text-muted-foreground mb-6">
                                Born in a small coastal town, Abdelaziz found his passion for food at the age of seven, watching his grandmother transform simple ingredients into extraordinary meals that brought the whole village together.
                            </p>
                            <p className="text-muted-foreground mb-6">
                                After training in Paris, Tokyo, and New York, he returned with a vision — to blend the cyberpunk aesthetic with traditional North African and Mediterranean flavors. The result? NeonBites.
                            </p>
                            <p className="text-muted-foreground">
                                "Food is the original technology," Abdelaziz says. "We're just cooking from the future."
                            </p>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="bg-card/50 border-y border-white/10 py-16">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Our <span className="text-primary">Values</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            {[
                                { icon: "⚡", title: "Innovation", desc: "We push the boundaries of flavor and form with every dish." },
                                { icon: "🌿", title: "Sustainability", desc: "Locally sourced where possible. Always mindful of the planet." },
                                { icon: "❤️", title: "Community", desc: "Every table is a gathering. Every meal, a shared memory." },
                            ].map((v) => (
                                <div key={v.title} className="p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/30 transition-colors">
                                    <div className="text-4xl mb-4">{v.icon}</div>
                                    <h3 className="text-xl font-bold mb-2">{v.title}</h3>
                                    <p className="text-muted-foreground text-sm">{v.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-white/10 bg-black py-8 text-center text-muted-foreground text-sm">
                © 2026 NeonBites · RestoAz. All rights reserved.
            </footer>
        </div>
    );
}
