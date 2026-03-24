import { motion } from "framer-motion";
import { Star, Calendar, Video, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import vet1 from "@/assets/vet-1.jpg";
import vet2 from "@/assets/vet-2.jpg";

const consultants = [
  {
    id: 1,
    name: "Dr. Michael Roberts",
    specialty: "General Veterinarian",
    experience: "15+ years",
    rating: 4.9,
    reviews: 248,
    image: vet1,
    available: true,
    price: "$50",
  },
  {
    id: 2,
    name: "Dr. Sarah Chen",
    specialty: "Pet Nutritionist",
    experience: "10+ years",
    rating: 4.8,
    reviews: 186,
    image: vet2,
    available: true,
    price: "$45",
  },
];

export function ConsultantSection() {
  const { requireAuth } = useRequireAuth();

  return (
    <section id="consultants" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Badge className="bg-sage-light text-sage border-0">Expert Consultants</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Consult with Top Veterinarians
            </h2>
            <p className="text-muted-foreground">
              Get professional advice from certified veterinarians and pet specialists.
              Book video consultations, chat with experts, or schedule in-person visits.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Video, label: "Video Consultations" },
                { icon: MessageCircle, label: "Live Chat Support" },
                { icon: Calendar, label: "Easy Scheduling" },
                { icon: Star, label: "Top-Rated Experts" },
              ].map((feature) => (
                <div key={feature.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-coral-light rounded-xl flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.label}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="gradient-hero text-primary-foreground border-0" onClick={() => requireAuth("Consultation Booking")}>
              Book a Consultation
            </Button>
          </motion.div>

          {/* Right Content - Consultant Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {consultants.map((consultant) => (
              <motion.div
                key={consultant.id}
                whileHover={{ scale: 1.02 }}
                className="flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-2xl shadow-soft"
              >
                <img
                  src={consultant.image}
                  alt={consultant.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{consultant.name}</h3>
                      <p className="text-sm text-muted-foreground">{consultant.specialty}</p>
                    </div>
                    {consultant.available && (
                      <Badge className="bg-sage-light text-sage border-0">Available</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-soft-orange fill-current" />
                      <span className="font-medium text-foreground">{consultant.rating}</span>
                      <span className="text-muted-foreground">({consultant.reviews})</span>
                    </div>
                    <span className="text-muted-foreground">{consultant.experience}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{consultant.price}<span className="text-sm font-normal text-muted-foreground">/session</span></span>
                    <Button size="sm" variant="outline" onClick={() => requireAuth("Consultation Booking")}>
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
