import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { CheckCircle2 } from "lucide-react";
import { bookingService } from "../lib/supabase";
import { toast } from "sonner@2.0.3";

export function BookingPage() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    date: "",
    budget: "",
    details: "",
  });

  const services = [
    "Wedding Videography",
    "Wedding Photography",
    "Brand Video",
    "Product Photography",
    "Event Coverage",
    "Portrait Session",
    "Editing Services",
    "Camera Confidence Coaching",
    "Custom Package",
  ];

  const budgetRanges = [
    "₦50,000 - ₦100,000",
    "₦100,000 - ₦200,000",
    "₦200,000 - ₦500,000",
    "₦500,000 - ₦1,000,000",
    "₦1,000,000+",
    "Not Sure Yet",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.serviceType || !formData.date) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    
    try {
      // Save to Supabase
      await bookingService.create({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.serviceType,
        event_date: formData.date,
        budget: formData.budget,
        message: formData.details,
      });

      setShowSuccess(true);
      toast.success("Booking submitted successfully!");
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast.error("Failed to submit booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBookMeeting = async () => {
    // Validate form before submitting
    if (!formData.name || !formData.email || !formData.phone || !formData.serviceType || !formData.date) {
      toast.error("Please fill in all required fields before booking a meeting");
      return;
    }

    setLoading(true);
    
    try {
      // Save to Supabase with a note that this is a meeting request
      await bookingService.create({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.serviceType,
        event_date: formData.date,
        budget: formData.budget,
        message: `MEETING REQUEST: ${formData.details}`,
      });

      setShowSuccess(true);
      toast.success("Meeting request submitted successfully!");
    } catch (error) {
      console.error("Error submitting meeting request:", error);
      toast.error("Failed to submit meeting request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto px-4"
        >
          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-serif mb-4">Booking Received!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for your interest! Judith will review your request and confirm availability and pricing via email within 24-48 hours.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Check your email ({formData.email}) for confirmation.
            </p>
            <Button onClick={() => setShowSuccess(false)}>Submit Another Booking</Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif mb-6">Book a Session</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's create something beautiful together. Fill out the form below and I'll get back to you shortly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+234 XXX XXX XXXX"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceType">Service Type *</Label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) =>
                      setFormData({ ...formData, serviceType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Preferred Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      placeholder="Select a date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range</Label>
                    <Select
                      value={formData.budget}
                      onValueChange={(value) =>
                        setFormData({ ...formData, budget: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        {budgetRanges.map((range) => (
                          <SelectItem key={range} value={range}>
                            {range}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="details">Project Details *</Label>
                  <Textarea
                    id="details"
                    required
                    value={formData.details}
                    onChange={(e) =>
                      setFormData({ ...formData, details: e.target.value })
                    }
                    placeholder="Tell me about your project, vision, and any specific requirements..."
                    rows={5}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" className="flex-1" size="lg" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Booking Request"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    size="lg"
                    onClick={handleBookMeeting}
                  >
                    Book a Meeting First
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground text-center">
                  * Required fields. You'll receive a confirmation email within 24-48 hours.
                </p>
              </form>
            </Card>
          </motion.div>

          {/* Sidebar Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <Card className="p-6">
              <h3 className="text-xl mb-4">What Happens Next?</h3>
              <ol className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Submit Your Request</p>
                    <p className="text-sm text-muted-foreground">
                      Fill out the booking form with your details
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Availability Check</p>
                    <p className="text-sm text-muted-foreground">
                      I'll review your dates and requirements
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Receive Quote</p>
                    <p className="text-sm text-muted-foreground">
                      Get a personalized quote via email
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    4
                  </div>
                  <div>
                    <p className="font-medium">Book & Create!</p>
                    <p className="text-sm text-muted-foreground">
                      Confirm your booking and let's create magic
                    </p>
                  </div>
                </li>
              </ol>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5">
              <h3 className="text-xl mb-3">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Have questions? Feel free to reach out directly.
              </p>
              <div className="space-y-2 text-sm">
                <p>📧 hello@judithcreatives.com</p>
                <p>📱 +234 905 204 2520</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}