import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star, Clock, Users, Lock, Loader2 } from "lucide-react";
import { courseService, enrollmentService, type Course } from "../lib/supabase";
import { toast } from "sonner@2.0.3";

export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrollingCourseId, setEnrollingCourseId] = useState<string | null>(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getAll();
      setCourses(data || []);
    } catch (error) {
      console.error("Error loading courses:", error);
      // Fallback courses
      setCourses([
        {
          title: "Camera Confidence Course",
          description:
            "Master the art of being comfortable and natural on camera. Perfect for content creators, entrepreneurs, and anyone who wants to improve their on-camera presence.",
          price: 45000,
          duration: "4 weeks",
          level: "beginner",
          enrolled_count: 150,
          rating: 4.9,
        },
      ] as Course[]);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId: string, courseName: string) => {
    const name = prompt("Enter your full name:");
    if (!name) return;

    const email = prompt("Enter your email:");
    if (!email) return;

    const phone = prompt("Enter your phone number (optional):");

    try {
      setEnrollingCourseId(courseId);
      await enrollmentService.create({
        course_id: courseId,
        name,
        email,
        phone: phone || undefined,
      });
      toast.success(`Successfully enrolled in ${courseName}! Check your email for next steps.`);
    } catch (error) {
      console.error("Error enrolling:", error);
      toast.error("Failed to enroll. Please try again.");
    } finally {
      setEnrollingCourseId(null);
    }
  };

  const handleEnrollFallback = (courseName: string) => {
    const name = prompt("Enter your full name:");
    if (!name) return;

    const email = prompt("Enter your email:");
    if (!email) return;

    const phone = prompt("Enter your phone number (optional):");

    // Show success message for fallback courses
    toast.success(`Thank you for your interest in ${courseName}! We'll contact you at ${email} with enrollment details.`);
  };

  // Fallback courses for UI
  const fallbackCourses = [
    {
      title: "Camera Confidence Course",
      description:
        "Master the art of being comfortable and natural on camera. Perfect for content creators, entrepreneurs, and anyone who wants to improve their on-camera presence.",
      image:
        "https://images.unsplash.com/photo-1521856729154-7118f7181af9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBob3RvZ3JhcGhlciUyMGNhbWVyYXxlbnwxfHx8fDE3NjMxMjIwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "₦45,000",
      instructor: "Judith",
      duration: "4 weeks",
      students: "150+",
      rating: 4.9,
      modules: [
        "Understanding Camera Angles",
        "Body Language & Posture",
        "Voice Modulation",
        "Overcoming Camera Anxiety",
        "Professional Presentation Skills",
      ],
    },
    {
      title: "Video Editing Masterclass",
      description:
        "Learn professional video editing techniques from start to finish. Cover everything from basic cuts to advanced color grading and motion graphics.",
      image:
        "https://images.unsplash.com/photo-1634812930988-141ddf8ecab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB2aWRlbyUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzYzMDI3NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "₦65,000",
      instructor: "Judith",
      duration: "6 weeks",
      students: "200+",
      rating: 5.0,
      modules: [
        "Introduction to Video Editing Software",
        "Cutting & Trimming Techniques",
        "Color Grading & Correction",
        "Audio Enhancement",
        "Motion Graphics & Transitions",
        "Exporting for Different Platforms",
      ],
    },
    {
      title: "Photography Fundamentals",
      description:
        "Build a solid foundation in photography. Learn composition, lighting, camera settings, and post-processing to create stunning images.",
      image:
        "https://images.unsplash.com/photo-1636343888027-ecefcc108ebe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2RlbCUyMHBob3Rvc2hvb3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjMxMjIwODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price: "₦55,000",
      instructor: "Judith",
      duration: "5 weeks",
      students: "180+",
      rating: 4.8,
      modules: [
        "Camera Basics & Settings",
        "Composition & Framing",
        "Natural & Artificial Lighting",
        "Portrait Photography",
        "Post-Processing Essentials",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Chinonso Okeke",
      course: "Camera Confidence Course",
      text: "This course completely transformed how I show up on camera. I went from nervous to confident in just 4 weeks!",
      rating: 5,
    },
    {
      name: "Blessing Adewale",
      course: "Video Editing Masterclass",
      text: "Judith's teaching style is clear and practical. I'm now editing videos professionally for clients!",
      rating: 5,
    },
  ];

  const displayCourses = courses.length > 0 ? courses : fallbackCourses;

  if (loading && courses.length === 0) {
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
          <h1 className="text-5xl font-serif mb-6">Online Courses</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn at your own pace with comprehensive courses designed to elevate your creative skills.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {displayCourses.map((course, index) => {
            const isSupabaseCourse = 'id' in course;
            const courseImage = isSupabaseCourse 
              ? (course.thumbnail_url || fallbackCourses[0].image)
              : (course as any).image;
            const coursePrice = isSupabaseCourse 
              ? `₦${course.price?.toLocaleString()}`
              : (course as any).price;
            const courseStudents = isSupabaseCourse
              ? `${course.enrolled_count || 0}+`
              : (course as any).students;
            const courseModules = isSupabaseCourse
              ? (course.modules || [])
              : (course as any).modules;
            const courseRating = isSupabaseCourse
              ? (course.rating || 5)
              : (course as any).rating;

            return (
              <motion.div
                key={isSupabaseCourse ? (course as Course).id : (course as any).title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-64">
                    <ImageWithFallback
                      src={courseImage}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-white/90 text-foreground hover:bg-white">
                      {course.duration}
                    </Badge>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-2xl">{course.title}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        <span className="font-medium">{courseRating}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{course.description}</p>

                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {courseStudents} enrolled
                      </div>
                    </div>

                    {courseModules && courseModules.length > 0 && (
                      <div className="mb-4">
                        <h4 className="mb-2">Course Modules:</h4>
                        <ul className="space-y-1">
                          {courseModules.slice(0, 5).map((module: any, i: number) => (
                            <li
                              key={i}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                              {typeof module === 'string' ? module : module.title || module.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <p className="text-sm text-muted-foreground">Price</p>
                        <p className="text-2xl text-primary">{coursePrice}</p>
                      </div>
                      <Button 
                        size="lg"
                        onClick={() => isSupabaseCourse ? handleEnroll((course as Course).id!, course.title) : handleEnrollFallback(course.title)}
                        disabled={enrollingCourseId === (isSupabaseCourse ? (course as Course).id : null)}
                      >
                        {enrollingCourseId === (isSupabaseCourse ? (course as Course).id : null) ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Enrolling...
                          </>
                        ) : (
                          'Enroll Now'
                        )}
                      </Button>
                    </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Payment Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-20"
        >
          <Card className="p-8 bg-muted text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Lock className="w-5 h-5 text-primary" />
              <h3 className="text-xl">Secure Payment</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              All transactions are secure and encrypted. We accept all major payment methods.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span>Visa</span>
              <span>•</span>
              <span>Mastercard</span>
              <span>•</span>
              <span>Paystack</span>
              <span>•</span>
              <span>Flutterwave</span>
            </div>
          </Card>
        </motion.div>

        {/* Student Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-3xl font-serif text-center mb-8">Student Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.course}</p>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}