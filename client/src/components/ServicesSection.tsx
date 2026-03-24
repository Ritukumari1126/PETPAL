// import { motion } from "framer-motion";
// import { 
//   MapPin, 
//   MessageCircle, 
//   Bot, 
//   CreditCard, 
//   Stethoscope, 
//   Apple,
//   Activity,
//   Shield
// } from "lucide-react";
// import { Badge } from "@/components/ui/badge";

// const services = [
//   {
//     icon: MapPin,
//     title: "GPS Pet Tracker",
//     description: "Real-time location tracking for your pets. Set safe zones and get instant alerts when they wander off.",
//     color: "bg-coral-light text-primary",
//   },
//   {
//     icon: Bot,
//     title: "AI Pet Assistant",
//     description: "Get instant answers about pet care, behavior, and health from our intelligent chatbot.",
//     color: "bg-sage-light text-sage",
//   },
//   {
//     icon: MessageCircle,
//     title: "Community Chat",
//     description: "Connect with fellow pet owners, share experiences, and get advice from the community.",
//     color: "bg-coral-light text-primary",
//   },
//   {
//     icon: Stethoscope,
//     title: "Vet Consultation",
//     description: "Book video consultations with certified veterinarians anytime, anywhere.",
//     color: "bg-sage-light text-sage",
//   },
//   {
//     icon: Apple,
//     title: "Diet Planning",
//     description: "Personalized nutrition plans and feeding schedules tailored to your pet's needs.",
//     color: "bg-coral-light text-primary",
//   },
//   {
//     icon: Activity,
//     title: "Health Tracking",
//     description: "Monitor your pet's vitals, activity levels, and health metrics in real-time.",
//     color: "bg-sage-light text-sage",
//   },
//   {
//     icon: CreditCard,
//     title: "Easy Payments",
//     description: "Secure payment processing for all services, subscriptions, and pet supplies.",
//     color: "bg-coral-light text-primary",
//   },
//   {
//     icon: Shield,
//     title: "Pet Insurance",
//     description: "Comprehensive insurance plans to protect your furry friends from unexpected expenses.",
//     color: "bg-sage-light text-sage",
//   },
// ];

// export function ServicesSection() {
//   return (
//     <section id="services" className="py-20">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <Badge className="mb-4 bg-sage-light text-sage border-0">Our Services</Badge>
//           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
//             Everything Your Pet Needs
//           </h2>
//           <p className="text-muted-foreground max-w-2xl mx-auto">
//             From daily care to emergency support, we've got all the tools and services
//             to keep your pets healthy and happy.
//           </p>
//         </motion.div>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {services.map((service, index) => (
//             <motion.div
//               key={service.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               whileHover={{ y: -5, scale: 1.02 }}
//               className="group p-6 bg-card rounded-2xl shadow-soft hover:shadow-medium transition-all cursor-pointer"
//             >
//               <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
//                 <service.icon className="w-7 h-7" />
//               </div>
//               <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
//               <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  MapPin,
  MessageCircle,
  Bot,
  CreditCard,
  Stethoscope,
  Apple,
  Activity,
  Shield,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: MapPin,
    title: "GPS Pet Tracker",
    description:
      "Real-time location tracking for your pets. Set safe zones and get instant alerts when they wander off.",
    color: "bg-coral-light text-primary",
    link: "/gps-tracker",
  },
  {
    icon: Bot,
    title: "AI Pet Assistant",
    description:
      "Get instant answers about pet care, behavior, and health from our intelligent chatbot.",
    color: "bg-sage-light text-sage",
    link: "/ai-assistant",
  },
  {
    icon: MessageCircle,
    title: "Community Chat",
    description:
      "Connect with fellow pet owners, share experiences, and get advice from the community.",
    color: "bg-coral-light text-primary",
    link: "/community-chat",
  },
  {
    icon: Stethoscope,
    title: "Vet Consultation",
    description:
      "Book video consultations with certified veterinarians anytime, anywhere.",
    color: "bg-sage-light text-sage",
    link: "/vet-consult",
  },
  {
    icon: Apple,
    title: "Diet Planning",
    description:
      "Personalized nutrition plans and feeding schedules tailored to your pet's needs.",
    color: "bg-coral-light text-primary",
    link: "/diet-plan",
  },
  {
    icon: Activity,
    title: "Health Tracking",
    description:
      "Monitor your pet's vitals, activity levels, and health metrics in real-time.",
    color: "bg-sage-light text-sage",
    link: "/health-tracking",
  },
  {
    icon: CreditCard,
    title: "Easy Payments",
    description:
      "Secure payment processing for all services, subscriptions, and pet supplies.",
    color: "bg-coral-light text-primary",
    link: "/payments",
  },
  {
    icon: Shield,
    title: "Pet Insurance",
    description:
      "Comprehensive insurance plans to protect your furry friends from unexpected expenses.",
    color: "bg-sage-light text-sage",
    link: "/insurance",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-sage-light text-sage border-0">
            Our Services
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything Your Pet Needs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From daily care to emergency support, we've got all the tools and
            services to keep your pets healthy and happy.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link to={service.link} key={service.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group p-6 bg-card rounded-2xl shadow-soft hover:shadow-medium transition-all cursor-pointer h-full"
              >
                <div
                  className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="w-7 h-7" />
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {service.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
