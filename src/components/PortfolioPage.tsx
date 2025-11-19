import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Dialog, DialogContent } from "./ui/dialog";
import { X, Loader2, Play, Video } from "lucide-react";
import { portfolioService, type PortfolioItem } from "../lib/supabase";

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: "all", name: "All Work" },
    { id: "weddings", name: "Weddings" },
    { id: "store-launches", name: "Store Launches" },
    { id: "brand-videos", name: "Brand Videos" },
    { id: "modelling", name: "Modelling Photos" },
    { id: "birthdays", name: "Birthday Shoots" },
  ];

  useEffect(() => {
    loadPortfolio();
  }, [selectedCategory]);

  const loadPortfolio = async () => {
    try {
      setLoading(true);
      const data = await portfolioService.getByCategory(selectedCategory);
      if (data && data.length > 0) {
        setPortfolioItems(data);
      } else {
        // No data from Supabase - use fallback
        setPortfolioItems(getFallbackItems());
      }
    } catch (error) {
      console.error("Error loading portfolio:", error);
      // Error loading - use fallback
      setPortfolioItems(getFallbackItems());
    } finally {
      setLoading(false);
    }
  };

  const getFallbackItems = (): PortfolioItem[] => {
    return [
      {
        id: "fallback-1",
        title: "Elegant Wedding Ceremony",
        category: "weddings",
        image_url: "https://images.unsplash.com/photo-1761574044344-394d47e1a96c?w=800",
        media_type: "image",
        description: "Beautiful wedding celebration",
      },
      {
        id: "fallback-2",
        title: "Modern Store Launch",
        category: "store-launches",
        image_url: "https://images.unsplash.com/photo-1761474257877-47bac32b03b6?w=800",
        media_type: "image",
        description: "Grand opening event",
      },
      {
        id: "fallback-3",
        title: "Fashion Brand Video",
        category: "brand-videos",
        image_url: "https://images.unsplash.com/photo-1492619424560-35b962c9a5d4?w=800",
        media_type: "image",
        description: "Professional brand content",
      },
    ];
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
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif mb-6">Portfolio</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A collection of my favorite work. Each project tells a unique story.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedCategory === category.id
                  ? "bg-primary text-white"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        {portfolioItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No portfolio items in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id || index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedItem(item)}
              >
                <Card className="group overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    {item.media_type === "video" && item.video_url ? (
                      <div className="relative w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <Play className="w-10 h-10 text-primary ml-1" fill="currentColor" />
                          </div>
                        </div>
                        <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                          <Video className="w-4 h-4" />
                          Video
                        </div>
                      </div>
                    ) : (
                      <ImageWithFallback
                        src={item.image_url || ""}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-xl">{item.title}</h3>
                      {item.description && (
                        <p className="text-sm opacity-90 mt-1">{item.description}</p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Media Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-0">
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute -top-12 right-0 text-white hover:text-white/80 transition-colors z-50"
          >
            <X className="w-8 h-8" />
          </button>
          {selectedItem && (
            <div className="relative">
              {selectedItem.media_type === "video" && selectedItem.video_url ? (
                <video
                  src={selectedItem.video_url}
                  controls
                  autoPlay
                  preload="metadata"
                  className="w-full h-auto rounded-lg bg-black"
                />
              ) : selectedItem.image_url ? (
                <ImageWithFallback
                  src={selectedItem.image_url}
                  alt={selectedItem.title}
                  className="w-full h-auto rounded-lg"
                />
              ) : null}
              <div className="mt-4 text-white">
                <h3 className="text-2xl font-serif mb-2">{selectedItem.title}</h3>
                {selectedItem.description && (
                  <p className="text-white/80">{selectedItem.description}</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
