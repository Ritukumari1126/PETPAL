import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Heart, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import cat1 from "@/assets/cat-1.jpg";
import cat2 from "@/assets/cat-2.jpg";
import dog1 from "@/assets/dog-1.jpg";
import dog2 from "@/assets/dog-2.jpg";

const pets = [
  {
    id: 1,
    name: "Oliver",
    type: "Cat",
    breed: "Orange Tabby",
    age: "2 years",
    location: "New York",
    image: cat1,
    status: "Healthy",
  },
  {
    id: 2,
    name: "Buddy",
    type: "Dog",
    breed: "Beagle",
    age: "1 year",
    location: "Los Angeles",
    image: dog1,
    status: "Active",
  },
  {
    id: 3,
    name: "Luna",
    type: "Cat",
    breed: "Persian",
    age: "3 years",
    location: "Chicago",
    image: cat2,
    status: "Healthy",
  },
  {
    id: 4,
    name: "Max",
    type: "Dog",
    breed: "Labrador",
    age: "4 years",
    location: "Miami",
    image: dog2,
    status: "Active",
  },
];

const filters = ["All Pets", "Dogs", "Cats", "Birds", "Others"];

export function PetGallery() {
  const [activeFilter, setActiveFilter] = useState("All Pets");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPets = pets.filter((pet) => {
    const matchesFilter =
      activeFilter === "All Pets" ||
      (activeFilter === "Dogs" && pet.type === "Dog") ||
      (activeFilter === "Cats" && pet.type === "Cat");
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-coral-light text-primary border-0">Pet Gallery</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Screen & Track Your Pets
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse through your registered pets, view their health status, and keep track of their activities.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search pets by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
                className={activeFilter === filter ? "gradient-hero text-primary-foreground border-0" : ""}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Pet Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPets.map((pet, index) => (
            <motion.div
              key={pet.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button className="absolute top-3 right-3 w-8 h-8 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors">
                  <Heart className="w-4 h-4 text-primary" />
                </button>
                <Badge className="absolute bottom-3 left-3 bg-sage text-primary-foreground border-0">
                  {pet.status}
                </Badge>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg text-foreground">{pet.name}</h3>
                  <Badge variant="secondary">{pet.type}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{pet.breed} • {pet.age}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{pet.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            <Filter className="w-4 h-4 mr-2" />
            View All Pets
          </Button>
        </div>
      </div>
    </section>
  );
}
