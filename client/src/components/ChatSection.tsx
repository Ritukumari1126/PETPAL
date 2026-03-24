import { motion } from "framer-motion";
import { MessageSquare, Users, Heart, Image, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import cat1 from "@/assets/cat-1.jpg";
import dog1 from "@/assets/dog-1.jpg";

const chatPreviews = [
  {
    id: 1,
    user: "Emma Wilson",
    avatar: "EW",
    message: "Has anyone tried the new grain-free diet for their golden retriever?",
    time: "2m ago",
    likes: 24,
    replies: 8,
    petImage: dog1,
  },
  {
    id: 2,
    user: "James Chen",
    avatar: "JC",
    message: "My Persian cat loves these homemade treats! Recipe in the comments 🐱",
    time: "15m ago",
    likes: 56,
    replies: 12,
    petImage: cat1,
  },
];

const onlineUsers = [
  { name: "Sarah", avatar: "S" },
  { name: "Mike", avatar: "M" },
  { name: "Lisa", avatar: "L" },
  { name: "Tom", avatar: "T" },
];

export function ChatSection() {
  const { requireAuth } = useRequireAuth();

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-coral-light text-primary border-0">Community</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Connect with Pet Lovers
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join our vibrant community of pet owners. Share experiences, get advice, and make friends who understand your love for pets.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chat Preview */}
          <div className="lg:col-span-2 space-y-4">
            {chatPreviews.map((chat, index) => (
              <motion.div
                key={chat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-4 shadow-soft hover:shadow-medium transition-shadow"
              >
                <div className="flex items-start gap-3 mb-3">
                  <Avatar>
                    <AvatarFallback className="bg-coral-light text-primary">{chat.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-foreground">{chat.user}</h4>
                      <span className="text-xs text-muted-foreground">{chat.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{chat.message}</p>
                  </div>
                </div>
                
                {chat.petImage && (
                  <div className="ml-11 mb-3">
                    <img
                      src={chat.petImage}
                      alt="Pet"
                      className="w-full max-w-xs h-40 object-cover rounded-xl"
                    />
                  </div>
                )}

                <div className="ml-11 flex items-center gap-4">
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Heart className="w-4 h-4" />
                    {chat.likes}
                  </button>
                  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    {chat.replies}
                  </button>
                </div>
              </motion.div>
            ))}

            {/* New Post Input */}
            <div className="bg-card rounded-2xl p-4 shadow-soft">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-sage-light text-sage">You</AvatarFallback>
                </Avatar>
                <Input
                  placeholder="Share something with the community..."
                  className="flex-1 bg-muted border-0"
                />
                <Button size="icon" variant="ghost">
                  <Image className="w-5 h-5 text-muted-foreground" />
                </Button>
                <Button size="sm" className="gradient-hero text-primary-foreground border-0" onClick={() => requireAuth("Community Chat")}>
                  Post
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Online Users */}
            <div className="bg-card rounded-2xl p-4 shadow-soft">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Online Now
                </h4>
                <span className="text-sm text-sage">128 members</span>
              </div>
              <div className="flex items-center -space-x-2">
                {onlineUsers.map((user) => (
                  <Avatar key={user.name} className="border-2 border-card">
                    <AvatarFallback className="bg-coral-light text-primary text-xs">{user.avatar}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-xs text-muted-foreground border-2 border-card">
                  +124
                </div>
              </div>
            </div>

            {/* Popular Topics */}
            <div className="bg-card rounded-2xl p-4 shadow-soft">
              <h4 className="font-semibold text-foreground mb-4">Trending Topics</h4>
              <div className="flex flex-wrap gap-2">
                {["#DogTraining", "#CatCare", "#PetNutrition", "#Puppies", "#VetAdvice", "#PetPhotos"].map((tag) => (
                  <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-coral-light hover:text-primary transition-colors">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Join CTA */}
            <div className="gradient-hero rounded-2xl p-6 text-center">
              <h4 className="font-semibold text-primary-foreground mb-2">Join Our Community</h4>
              <p className="text-sm text-primary-foreground/80 mb-4">
                Connect with 50K+ pet lovers worldwide
              </p>
              <Button className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90" onClick={() => requireAuth("Community")}>
                <Plus className="w-4 h-4 mr-2" />
                Join Now
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
