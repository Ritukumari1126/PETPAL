import { motion } from "framer-motion";
import { MapPin, Bell, Shield, Smartphone, Wifi, Battery } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRequireAuth } from "@/hooks/useRequireAuth";

export function GPSTracker() {
  const { requireAuth } = useRequireAuth();

  return (
    <section className="py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-card rounded-3xl p-6 shadow-medium">
              <div className="relative h-80 bg-sage-light/50 rounded-2xl overflow-hidden">
                <div className="absolute inset-0" style={{
                  backgroundImage: `
                    linear-gradient(to right, hsl(var(--sage) / 0.1) 1px, transparent 1px),
                    linear-gradient(to bottom, hsl(var(--sage) / 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }} />
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-4 border-dashed border-sage/30"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-sage/10" />
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="w-12 h-12 gradient-hero rounded-full flex items-center justify-center shadow-glow">
                    <span className="text-2xl">🐕</span>
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 gradient-hero rounded-full animate-ping" />
                </motion.div>
                <div className="absolute bottom-8 right-8">
                  <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-soft">
                    <span className="text-lg">🏠</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-sage">
                    <Wifi className="w-4 h-4" />
                    <span className="text-sm font-medium">Connected</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Battery className="w-4 h-4" />
                    <span className="text-sm">85%</span>
                  </div>
                </div>
                <Badge className="bg-sage-light text-sage border-0">Live Tracking</Badge>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 -right-4 bg-card p-4 rounded-xl shadow-medium max-w-[200px]"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-sage-light rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-sage" />
                </div>
                <span className="text-sm font-medium text-foreground">Zone Alert</span>
              </div>
              <p className="text-xs text-muted-foreground">Buddy is within safe zone</p>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Badge className="bg-coral-light text-primary border-0">GPS Tracking</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Never Lose Track of Your Pet
            </h2>
            <p className="text-muted-foreground">
              Real-time GPS tracking with smart alerts. Set safe zones, track activity,
              and get instant notifications when your pet wanders too far.
            </p>
            <div className="space-y-4">
              {[
                { icon: MapPin, title: "Real-time Location", desc: "Track your pet's location with pinpoint accuracy" },
                { icon: Shield, title: "Safe Zone Alerts", desc: "Get notified when pets leave designated areas" },
                { icon: Smartphone, title: "Mobile App", desc: "Access tracking from anywhere on your phone" },
              ].map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-coral-light rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              <Button size="lg" className="gradient-hero text-primary-foreground border-0" onClick={() => requireAuth("GPS Tracker")}>
                Get GPS Tracker
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
