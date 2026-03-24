import { motion } from "framer-motion";
import { ArrowRight, Heart, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDog from "@/assets/hero-dog.jpg";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-coral-light rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sage-light rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-coral-light rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Your Pet's Best Friend</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Complete Care for Your{" "}
              <span className="text-primary">Furry Friends</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg">
              From health tracking to vet consultations, diet plans to GPS tracking—
              PetPal is your all-in-one companion for keeping your pets happy and healthy.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gradient-hero text-primary-foreground border-0 group">
                Start Free Trial
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              {[
                { icon: Heart, value: "50K+", label: "Happy Pets" },
                { icon: Shield, value: "24/7", label: "Vet Support" },
                { icon: Sparkles, value: "99%", label: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute inset-0 gradient-hero rounded-3xl blur-2xl opacity-20 scale-105" />
              <img
                src={heroDog}
                alt="Happy golden retriever"
                className="relative w-full h-[500px] object-cover rounded-3xl shadow-medium"
              />

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-8 bottom-20 bg-card p-4 rounded-2xl shadow-medium"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 gradient-sage rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Health Score</p>
                    <p className="text-2xl font-bold text-sage">98%</p>
                  </div>
                </div>
              </motion.div>

              {/* Another Floating Card */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-20 bg-card p-4 rounded-2xl shadow-medium"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-coral-light rounded-full flex items-center justify-center">
                    <span className="text-xl">🎯</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">GPS Active</p>
                    <p className="font-semibold text-foreground">Home Zone</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
