import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Heart, Camera, Users } from "lucide-react";
import judithImage from "figma:asset/a38a5c9bc366c63b97f14ed92b01661ea2ab5585.png";

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const stats = [
    { icon: Camera, value: "500+", label: "Projects Completed" },
    { icon: Users, value: "300+", label: "Happy Clients" },
    { icon: Heart, value: "150+", label: "Weddings Captured" },
    { icon: Award, value: "Multiple", label: "Awards Won" },
  ];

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
          <h1 className="text-5xl font-serif mb-6">About Judith</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate visual storyteller dedicated to capturing life's most precious moments
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ImageWithFallback
              src={judithImage}
              alt="Judith"
              className="w-full h-[600px] object-cover rounded-lg shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-6"
          >
            <div>
              <h2 className="text-3xl font-serif mb-4">My Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Based in Port Harcourt, I've quickly risen to become one of the city's most celebrated visual storytellers. With a camera in hand and a passion for authentic storytelling, I've built a reputation that resonates throughout Rivers State and beyond.
                </p>
                <p>
                  What drives me is the magic of freezing time—capturing genuine emotions, vibrant celebrations, and powerful brand narratives. My distinctive cinematic style has earned recognition through multiple prestigious awards, establishing me as a leading voice in contemporary Nigerian photography and videography.
                </p>
                <p>
                  Today, I'm privileged to work with an incredible roster of clients—from intimate weddings to high-profile brand launches. I also mentor aspiring creatives through my camera confidence coaching, helping others find their voice behind the lens. Every project is a new story waiting to be told, and I'm honored to be the one telling it.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-serif mb-4">My Mission</h2>
              <p className="text-muted-foreground">
                To capture authentic moments and create visual stories that resonate for generations. I believe in the power of imagery to preserve memories, build brands, and inspire confidence. My goal is to make every client feel seen, valued, and beautifully represented.
              </p>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => onNavigate("portfolio")}>
                View My Work
              </Button>
              <Button variant="outline" onClick={() => onNavigate("contact")}>
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-serif text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Awards & Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-serif text-center mb-12">Recognition & Excellence</h2>
          <Card className="p-12 text-center bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-accent" />
            </div>
            <h3 className="text-2xl mb-4">Award-Winning Visual Storyteller</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Recognized for excellence in cinematography and visual storytelling, Judith has received multiple prestigious awards celebrating her innovative approach to photography and videography. Her work has been featured across leading creative platforms and continues to set new standards in the industry. From wedding photography excellence to breakthrough videography achievements, each accolade represents a commitment to pushing creative boundaries and delivering exceptional visual narratives that resonate with audiences.
            </p>
          </Card>
        </motion.div>

        {/* Rate Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 text-center">
            <h2 className="text-3xl font-serif mb-4">Need My Rate Card?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Get detailed pricing information for all services. Each project is unique, and I offer customized packages to fit your needs and budget.
            </p>
            <Button size="lg" onClick={() => onNavigate("contact")}>
              Request Rate Card
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}