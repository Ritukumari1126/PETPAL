import { PawPrint, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = {
  Product: ["Features", "Pricing", "GPS Tracker", "Mobile App"],
  Company: ["About Us", "Careers", "Blog", "Press"],
  Resources: ["Help Center", "Community", "Developers", "Partners"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 gradient-hero rounded-xl flex items-center justify-center">
                <PawPrint className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Pet<span className="text-primary">Pal</span>
              </span>
            </a>
            <p className="text-primary-foreground/70 text-sm mb-6 max-w-xs">
              Your trusted companion for complete pet care. From health tracking to vet consultations, we've got your furry friends covered.
            </p>
            
            {/* Newsletter */}
            <div className="flex gap-2">
              <Input
                placeholder="Your email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button className="gradient-hero text-primary-foreground border-0">
                Subscribe
              </Button>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact & Social */}
        <div className="flex flex-col md:flex-row items-center justify-between py-6 border-t border-primary-foreground/10">
          <div className="flex flex-wrap items-center gap-6 mb-4 md:mb-0">
            <a href="#" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary transition-colors">
              <Mail className="w-4 h-4" />
              hello@petpal.com
            </a>
            <a href="#" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              +1 (555) 123-4567
            </a>
          </div>
          
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-6 border-t border-primary-foreground/10">
          <p className="text-sm text-primary-foreground/50">
            © 2024 PetPal. All rights reserved. Made with ❤️ for pet lovers everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
