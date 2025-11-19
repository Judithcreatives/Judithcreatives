import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Video, Camera, Edit, Users, Sparkles, Loader2 } from "lucide-react";
import { serviceService, type Service } from "../lib/supabase";

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

// Icon mapping for service categories
const iconMap: Record<string, any> = {
  videography: Video,
  photography: Camera,
  editing: Edit,
  coaching: Users,
  branding: Sparkles,
};

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await serviceService.getAll();
      setServices(data || []);
    } catch (error) {
      console.error("Error loading services:", error);
      // Fallback services if Supabase fails
      setServices([
        {
          name: "Videography Services",
          category: "weddings",
          description:
            "Cinematic wedding videos, event coverage, brand stories, and promotional videos that captivate your audience.",
          price: 150000,
          features: [
            "Wedding & Event Coverage",
            "Brand Story Videos",
            "Promotional Content",
            "Documentary Style",
          ],
        },
        {
          name: "Photography Services",
          category: "weddings",
          description:
            "Professional photography for weddings, portraits, events, and brand campaigns with stunning visual results.",
          price: 80000,
          features: [
            "Wedding Photography",
            "Portrait Sessions",
            "Event Photography",
            "Commercial Shoots",
          ],
        },
      ] as Service[]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-serif mb-6">Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive creative services tailored to your needs. From capturing your special moments to teaching you the craft.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.name?.toLowerCase().includes('video') ? 'videography' : 
                                 service.name?.toLowerCase().includes('photo') ? 'photography' :
                                 service.name?.toLowerCase().includes('edit') ? 'editing' :
                                 service.name?.toLowerCase().includes('coach') || service.name?.toLowerCase().includes('confidence') ? 'coaching' :
                                 'branding'] || Sparkles;
            
            return (
              <motion.div
                key={service.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl mb-2">{service.name}</h3>
                      <p className="text-primary font-medium">
                        From ₦{service.price?.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">{service.description}</p>

                  {service.features && service.features.length > 0 && (
                    <div className="mb-6">
                      <h4 className="mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      className="flex-1"
                      onClick={() => onNavigate("booking")}
                    >
                      Book Now
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => onNavigate("contact")}
                    >
                      Request a Quote
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Package CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 text-center">
            <h2 className="text-3xl font-serif mb-4">Need a Custom Package?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Every project is unique. Let's discuss your specific needs and create a tailored package that works for you.
            </p>
            <Button size="lg" onClick={() => onNavigate("contact")}>
              Get in Touch
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
