import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Star, Video, Camera, Sparkles, Heart, Gift } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState, useEffect } from "react";
import { testimonialService } from "../lib/supabase";
import heroImage from "figma:asset/187e036eae677ec5eb0fdc40a8af6e799d71287c.png";
import judithImage from "figma:asset/a38a5c9bc366c63b97f14ed92b01661ea2ab5585.png";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);

  // Load testimonials from Supabase
  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      const data = await testimonialService.getFeatured();
      setTestimonials(data || []);
    } catch (error) {
      console.error("Error loading testimonials:", error);
      // Fallback testimonials if Supabase fails
      setTestimonials([
        {
          name: "Amara Johnson",
          content: "Judith captured our traditional wedding beautifully! The videos are cinematic and the photos are stunning. Highly recommend!",
          rating: 5,
        },
        {
          name: "David Kimani",
          content: "Professional, creative, and delivered beyond expectations. Our brand video has gotten so many compliments!",
          rating: 5,
        },
        {
          name: "Grace Wanjiru",
          content: "Best photographer in town! Made my birthday photoshoot so memorable. The quality is unmatched!",
          rating: 5,
        },
      ]);
    } finally {
      setLoadingTestimonials(false);
    }
  };

  const categories = [
    {
      title: "Weddings & Traditional Weddings",
      icon: Heart,
      image:
        "https://images.unsplash.com/photo-1761574044344-394d47e1a96c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMGNlcmVtb255fGVufDF8fHx8MTc2MzA5MDI5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "New Store Launch Videos",
      icon: Sparkles,
      image:
        "https://images.unsplash.com/photo-1761474257877-47bac32b03b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdG9yZSUyMGludGVyaW9yfGVufDF8fHx8MTc2MzEyMjA3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Brand & Ads Videos",
      icon: Video,
      image:
        "https://images.unsplash.com/photo-1634812930988-141ddf8ecab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB2aWRlbyUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzYzMDI3NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Modelling Shoots",
      icon: Camera,
      image:
        "https://images.unsplash.com/photo-1636343888027-ecefcc108ebe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2RlbCUyMHBob3Rvc2hvb3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjMxMjIwODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Birthday Photoshoots",
      icon: Gift,
      image:
        "https://images.unsplash.com/photo-1650584997985-e713a869ee77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGNlbGVicmF0aW9uJTIwcGFydHl8ZW58MXx8fHwxNzYzMTAwNzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={heroImage}
            alt="Judith at work"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">
            Capturing Moments.<br />Creating Stories.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Videography • Photography • Camera Confidence Coaching
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onNavigate("booking")}
              className="bg-primary hover:bg-primary/90"
            >
              Book a Session
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate("portfolio")}
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              View Portfolio
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-serif mb-4">What I Do</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From intimate moments to grand celebrations, I specialize in capturing your story with elegance and artistry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <category.icon className="w-6 h-6 mb-2 text-secondary" />
                    <h3 className="text-xl">{category.title}</h3>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src={judithImage}
                alt="Judith"
                className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif mb-6">Meet Judith</h2>
              <p className="text-muted-foreground mb-4">
                An award-winning videographer and photographer making waves in Port Harcourt and beyond. Judith has quickly become one of the city's most sought-after visual storytellers, known for her distinctive cinematic style and artistic vision.
              </p>
              <p className="text-muted-foreground mb-6">
                Her work has earned recognition through multiple prestigious awards, and her passion for capturing authentic moments has built a reputation that speaks for itself. From intimate celebrations to grand brand launches, Judith brings an unparalleled level of professionalism and creativity to every project.
              </p>
              <Button onClick={() => onNavigate("about")}>
                Learn More About Me
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Online Courses Highlight */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif mb-6">Learn From Me</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Ready to level up your skills? Explore my online courses designed to help you master videography, photography, and camera confidence.
            </p>
            <Button size="lg" onClick={() => onNavigate("courses")}>
              Explore Courses
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif mb-4">Client Love</h2>
            <p className="text-muted-foreground">What my clients say about working with me</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.length > 0 ? (
              testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id || testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full">
                    {testimonial.is_video && testimonial.video_url ? (
                      <div className="mb-4 aspect-video rounded-lg overflow-hidden bg-muted">
                        <video
                          controls
                          preload="none"
                          className="w-full h-full object-cover"
                          poster={testimonial.image_url}
                        >
                          <source src={testimonial.video_url} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    ) : (
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating || 5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-accent text-accent"
                          />
                        ))}
                      </div>
                    )}
                    <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                    <p className="font-medium">— {testimonial.name}</p>
                    {testimonial.role && (
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    )}
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="col-span-3 text-center text-muted-foreground py-8">
                {loadingTestimonials ? "Loading testimonials..." : "No testimonials available"}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-serif mb-6">Ready to Create Magic Together?</h2>
          <p className="text-xl mb-8 text-white/90">
            Let's bring your vision to life. Book your session today!
          </p>
          <Button
            size="lg"
            onClick={() => onNavigate("booking")}
            className="bg-white text-primary hover:bg-white/90"
          >
            Book a Session
          </Button>
        </motion.div>
      </section>
    </div>
  );
}