import { Navigation } from "@/components/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact & Location | NeonBites",
    description: "Find us, make a reservation, or get in touch with NeonBites.",
};

export default function ContactPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">
                {/* Header */}
                <section className="w-full py-16 bg-gradient-to-b from-black to-background border-b border-white/10">
                    <div className="container mx-auto px-4 text-center">
                        <Badge className="mb-4 bg-primary/20 text-primary border-primary">Find Us</Badge>
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">
                            Contact & <span className="text-primary drop-shadow-[0_0_15px_rgba(60,249,31,0.8)]">Location</span>
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                            Book a table, ask a question, or just come say hi. We glow brighter with you here.
                        </p>
                    </div>
                </section>

                <section className="container mx-auto px-4 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <Card className="bg-card border-white/5">
                            <CardHeader>
                                <CardTitle className="text-2xl">Make a Reservation</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">First Name</label>
                                        <input
                                            type="text"
                                            placeholder="Abdelaziz"
                                            className="w-full px-4 py-2 rounded-lg bg-muted border border-white/10 text-foreground focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                                        <input
                                            type="text"
                                            placeholder="Sekouti"
                                            className="w-full px-4 py-2 rounded-lg bg-muted border border-white/10 text-foreground focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                                    <input
                                        type="email"
                                        placeholder="hello@example.com"
                                        className="w-full px-4 py-2 rounded-lg bg-muted border border-white/10 text-foreground focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Date</label>
                                        <input
                                            type="date"
                                            className="w-full px-4 py-2 rounded-lg bg-muted border border-white/10 text-foreground focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Guests</label>
                                        <select className="w-full px-4 py-2 rounded-lg bg-muted border border-white/10 text-foreground focus:outline-none focus:border-primary transition-colors">
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n}>{n} guest{n > 1 ? 's' : ''}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Special Requests</label>
                                    <textarea
                                        rows={3}
                                        placeholder="Allergies, occasion, seating preferences..."
                                        className="w-full px-4 py-2 rounded-lg bg-muted border border-white/10 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                                    />
                                </div>
                                <Button className="w-full bg-primary text-black hover:bg-primary/90 shadow-[0_0_15px_rgba(60,249,31,0.4)] font-bold">
                                    Book My Table
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Info Cards */}
                        <div className="flex flex-col gap-6">
                            {[
                                {
                                    icon: "📍",
                                    title: "Address",
                                    lines: ["123 Neon Boulevard", "Downtown District", "Algiers, Algeria 16000"],
                                },
                                {
                                    icon: "🕐",
                                    title: "Opening Hours",
                                    lines: ["Monday – Friday: 12:00 – 23:00", "Saturday: 11:00 – 00:00", "Sunday: 12:00 – 22:00"],
                                },
                                {
                                    icon: "📞",
                                    title: "Contact",
                                    lines: ["+213 555 123 456", "hello@neonbites.dz"],
                                },
                            ].map((info) => (
                                <Card key={info.title} className="bg-card border-white/5 hover:border-primary/30 transition-colors">
                                    <CardContent className="flex items-start gap-4 pt-6">
                                        <span className="text-3xl">{info.icon}</span>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1">{info.title}</h3>
                                            {info.lines.map((line) => (
                                                <p key={line} className="text-muted-foreground text-sm">{line}</p>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}

                            {/* Map Placeholder */}
                            <div className="rounded-2xl overflow-hidden border border-white/10 h-48 bg-muted flex items-center justify-center">
                                <p className="text-muted-foreground text-sm">🗺️ Map integration coming soon</p>
                            </div>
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
