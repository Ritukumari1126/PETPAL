import { motion } from "framer-motion";
import { Check, Sparkles, Leaf, Droplets, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRequireAuth } from "@/hooks/useRequireAuth";

const dietPlans = [
  {
    name: "Basic Plan",
    price: "$19",
    period: "/month",
    description: "Essential nutrition for healthy pets",
    features: [
      "Personalized meal plans",
      "Weekly feeding schedules",
      "Basic nutrition tracking",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Premium Plan",
    price: "$39",
    period: "/month",
    description: "Complete nutrition management",
    features: [
      "Everything in Basic",
      "Custom recipes",
      "Supplement recommendations",
      "Vet nutritionist access",
      "Monthly health reports",
    ],
    popular: true,
  },
  {
    name: "Elite Plan",
    price: "$69",
    period: "/month",
    description: "VIP care for your fur babies",
    features: [
      "Everything in Premium",
      "Home delivery of meals",
      "24/7 nutrition support",
      "Allergy management",
      "Weight management program",
    ],
    popular: false,
  },
];

const nutritionTips = [
  { icon: Leaf, label: "Fresh Ingredients", value: "100%" },
  { icon: Droplets, label: "Hydration Guide", value: "Custom" },
  { icon: Flame, label: "Calorie Tracking", value: "Daily" },
  { icon: Sparkles, label: "Supplement Tips", value: "Weekly" },
];

export function DietSection() {
  const { requireAuth } = useRequireAuth();

  return (
    <section id="diet" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-coral-light text-primary border-0">Diet & Nutrition</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Healthy Diet Plans for Pets
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Expert-crafted nutrition plans tailored to your pet's breed, age, and health requirements.
          </p>
        </motion.div>

        {/* Nutrition Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {nutritionTips.map((tip, index) => (
            <motion.div
              key={tip.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-6 rounded-2xl text-center shadow-soft"
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-sage-light rounded-xl flex items-center justify-center">
                <tip.icon className="w-6 h-6 text-sage" />
              </div>
              <p className="text-2xl font-bold text-foreground">{tip.value}</p>
              <p className="text-sm text-muted-foreground">{tip.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {dietPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-6 rounded-2xl ${
                plan.popular
                  ? "bg-card shadow-glow border-2 border-primary"
                  : "bg-card shadow-soft"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-hero text-primary-foreground border-0">
                  Most Popular
                </Badge>
              )}
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-sage flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full ${
                  plan.popular
                    ? "gradient-hero text-primary-foreground border-0"
                    : ""
                }`}
                variant={plan.popular ? "default" : "outline"}
                onClick={() => requireAuth("Diet Plans")}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
