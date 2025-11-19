import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  LayoutDashboard,
  Calendar,
  DollarSign,
  Briefcase,
  Image,
  GraduationCap,
  Settings,
  Upload,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Loader2,
  LogOut,
} from "lucide-react";
import {
  bookingService,
  serviceService,
  courseService,
  portfolioService,
  pricingService,
  settingsService,
  storageService,
  type Booking,
  type Service,
  type Course,
  type PortfolioItem,
} from "../lib/supabase";
import { toast } from "sonner@2.0.3";

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(false);
  
  // Data states
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);

  // Stats
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    revenue: 0,
    activeCourses: 0,
  });

  // Form states
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [newServiceForm, setNewServiceForm] = useState({
    name: "",
    category: "weddings",
    description: "",
    price: "",
    duration: "",
    features: "",
  });
  const [newCourseForm, setNewCourseForm] = useState({
    title: "",
    description: "",
    price: "",
    duration: "",
    level: "beginner",
  });
  const [newPortfolioForm, setNewPortfolioForm] = useState({
    title: "",
    category: "weddings",
    description: "",
    file: null as File | null,
  });
  const [uploadingPortfolio, setUploadingPortfolio] = useState(false);

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "services", label: "Services", icon: Briefcase },
    { id: "portfolio", label: "Portfolio", icon: Image },
    { id: "courses", label: "Courses", icon: GraduationCap },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [bookingsData, servicesData, coursesData, portfolioData] = await Promise.all([
        bookingService.getAll(),
        serviceService.getAll(),
        courseService.getAll(),
        portfolioService.getAll(),
      ]);

      setBookings(bookingsData || []);
      setServices(servicesData || []);
      setCourses(coursesData || []);
      setPortfolio(portfolioData || []);

      // Calculate stats
      const pending = bookingsData?.filter((b: Booking) => b.status === "pending").length || 0;
      setStats({
        totalBookings: bookingsData?.length || 0,
        pendingBookings: pending,
        revenue: 0, // Would calculate from bookings
        activeCourses: coursesData?.filter((c: Course) => c.is_active).length || 0,
      });
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Booking actions
  const handleUpdateBookingStatus = async (id: string, status: string) => {
    try {
      await bookingService.updateStatus(id, status);
      toast.success(`Booking ${status === "approved" ? "approved" : "rejected"}`);
      loadData();
    } catch (error) {
      console.error("Error updating booking:", error);
      toast.error("Failed to update booking");
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    
    try {
      await bookingService.delete(id);
      toast.success("Booking deleted");
      loadData();
    } catch (error) {
      console.error("Error deleting booking:", error);
      toast.error("Failed to delete booking");
    }
  };

  // Service actions
  const handleCreateService = async () => {
    if (!newServiceForm.name || !newServiceForm.description || !newServiceForm.price) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const features = newServiceForm.features
        .split("\n")
        .filter(f => f.trim())
        .map(f => f.trim());

      await serviceService.create({
        name: newServiceForm.name,
        category: newServiceForm.category,
        description: newServiceForm.description,
        price: parseFloat(newServiceForm.price),
        duration: newServiceForm.duration,
        features,
        is_active: true,
      });

      toast.success("Service created successfully");
      setNewServiceForm({
        name: "",
        category: "weddings",
        description: "",
        price: "",
        duration: "",
        features: "",
      });
      loadData();
    } catch (error) {
      console.error("Error creating service:", error);
      toast.error("Failed to create service");
    }
  };

  const handleUpdateService = async (id: string, updates: Partial<Service>) => {
    try {
      await serviceService.update(id, updates);
      toast.success("Service updated");
      setEditingService(null);
      loadData();
    } catch (error) {
      console.error("Error updating service:", error);
      toast.error("Failed to update service");
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    
    try {
      await serviceService.delete(id);
      toast.success("Service deleted");
      loadData();
    } catch (error) {
      console.error("Error deleting service:", error);
      toast.error("Failed to delete service");
    }
  };

  // Course actions
  const handleCreateCourse = async () => {
    if (!newCourseForm.title || !newCourseForm.description || !newCourseForm.price) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await courseService.create({
        title: newCourseForm.title,
        description: newCourseForm.description,
        price: parseFloat(newCourseForm.price),
        duration: newCourseForm.duration,
        level: newCourseForm.level,
        is_active: true,
      });

      toast.success("Course created successfully");
      setNewCourseForm({
        title: "",
        description: "",
        price: "",
        duration: "",
        level: "beginner",
      });
      loadData();
    } catch (error) {
      console.error("Error creating course:", error);
      toast.error("Failed to create course");
    }
  };

  const handleUpdateCourse = async (id: string, updates: Partial<Course>) => {
    try {
      await courseService.update(id, updates);
      toast.success("Course updated");
      setEditingCourse(null);
      loadData();
    } catch (error) {
      console.error("Error updating course:", error);
      toast.error("Failed to update course");
    }
  };

  const handleDeleteCourse = async (id: string) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    
    try {
      await courseService.delete(id);
      toast.success("Course deleted");
      loadData();
    } catch (error) {
      console.error("Error deleting course:", error);
      toast.error("Failed to delete course");
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    if (!confirm("Are you sure you want to delete this portfolio item?")) return;
    
    try {
      await portfolioService.delete(id);
      toast.success("Portfolio item deleted");
      loadData();
    } catch (error) {
      console.error("Error deleting portfolio:", error);
      toast.error("Failed to delete portfolio item");
    }
  };

  const handleUploadPortfolio = async () => {
    if (!newPortfolioForm.title || !newPortfolioForm.file) {
      toast.error("Please provide a title and select a file");
      return;
    }

    try {
      setUploadingPortfolio(true);

      // Determine media type from file
      const isVideo = newPortfolioForm.file.type.startsWith('video/');
      const isImage = newPortfolioForm.file.type.startsWith('image/');

      if (!isVideo && !isImage) {
        toast.error("Please upload a valid image or video file");
        setUploadingPortfolio(false);
        return;
      }

      // Generate unique filename
      const timestamp = Date.now();
      const fileExtension = newPortfolioForm.file.name.split('.').pop();
      const cleanName = newPortfolioForm.file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const filename = `${timestamp}-${cleanName}`;

      // Upload to Supabase storage
      console.log('Uploading file:', filename, 'Type:', newPortfolioForm.file.type);
      await storageService.uploadFile('portfolio', filename, newPortfolioForm.file);
      
      // Get public URL
      const mediaUrl = storageService.getPublicUrl('portfolio', filename);
      console.log('File uploaded, URL:', mediaUrl);

      // Create portfolio item in database
      await portfolioService.create({
        title: newPortfolioForm.title,
        category: newPortfolioForm.category,
        description: newPortfolioForm.description,
        media_type: isVideo ? 'video' : 'image',
        ...(isVideo ? { video_url: mediaUrl } : { image_url: mediaUrl }),
        is_featured: false,
      });

      toast.success(`Portfolio ${isVideo ? 'video' : 'image'} uploaded successfully!`);
      
      // Reset form
      setNewPortfolioForm({
        title: "",
        category: "weddings",
        description: "",
        file: null,
      });

      // Clear file input
      const fileInput = document.getElementById('portfolio-file-input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

      loadData();
    } catch (error: any) {
      console.error("Error uploading portfolio:", error);
      // Show more detailed error message
      const errorMessage = error?.message || "Failed to upload portfolio item. Please try again.";
      toast.error(errorMessage);
    } finally {
      setUploadingPortfolio(false);
    }
  };

  if (loading && bookings.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar with Back Button */}
      <div className="sticky top-0 z-50 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.location.reload()}
          >
            ← Back to Site
          </Button>
          <h1 className="text-xl font-serif">Admin Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm text-muted-foreground">Welcome, Admin</p>
          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-card border-r border-border h-[calc(100vh-73px)] sticky top-[73px] flex-shrink-0">
          <div className="p-6">
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-primary text-white"
                      : "text-foreground/70 hover:bg-muted"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl font-serif mb-8">Dashboard</h1>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-muted-foreground">Total Bookings</p>
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-3xl">{stats.totalBookings}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    All time
                  </p>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-muted-foreground">Pending Requests</p>
                    <Calendar className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-3xl">{stats.pendingBookings}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Awaiting response
                  </p>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-muted-foreground">Active Services</p>
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-3xl">{services.length}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Currently offered
                  </p>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-muted-foreground">Active Courses</p>
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-3xl">{stats.activeCourses}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Available to enroll
                  </p>
                </Card>
              </div>

              {/* Recent Bookings */}
              <Card className="p-6">
                <h3 className="text-xl mb-4">Recent Bookings</h3>
                {bookings.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No bookings yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Client</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.slice(0, 5).map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell>{booking.name}</TableCell>
                          <TableCell>{booking.service}</TableCell>
                          <TableCell>{booking.event_date}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                booking.status === "approved"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {booking.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </Card>
            </motion.div>
          )}

          {/* Bookings Tab */}
          {activeTab === "bookings" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl font-serif mb-8">Bookings Management</h1>

              <Card className="p-6">
                {bookings.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No bookings yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Client Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Budget</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell>{booking.name}</TableCell>
                          <TableCell className="text-sm">{booking.email}</TableCell>
                          <TableCell className="text-sm">{booking.phone}</TableCell>
                          <TableCell>{booking.service}</TableCell>
                          <TableCell>{booking.event_date}</TableCell>
                          <TableCell>{booking.budget || "N/A"}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                booking.status === "approved"
                                  ? "default"
                                  : booking.status === "rejected"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {booking.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              {booking.status === "pending" && (
                                <>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                      handleUpdateBookingStatus(booking.id!, "approved")
                                    }
                                  >
                                    <Check className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                      handleUpdateBookingStatus(booking.id!, "rejected")
                                    }
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteBooking(booking.id!)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </Card>
            </motion.div>
          )}

          {/* Services Tab */}
          {activeTab === "services" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-serif">Services Management</h1>
              </div>

              {/* Add Service Form */}
              <Card className="p-6 mb-6">
                <h3 className="text-xl mb-4">Add New Service</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Service Name</Label>
                      <Input
                        value={newServiceForm.name}
                        onChange={(e) =>
                          setNewServiceForm({ ...newServiceForm, name: e.target.value })
                        }
                        placeholder="e.g., Wedding Videography"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select
                        value={newServiceForm.category}
                        onValueChange={(value) =>
                          setNewServiceForm({ ...newServiceForm, category: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weddings">Weddings</SelectItem>
                          <SelectItem value="store-launches">Store Launches</SelectItem>
                          <SelectItem value="brand-videos">Brand Videos</SelectItem>
                          <SelectItem value="modelling">Modelling</SelectItem>
                          <SelectItem value="birthdays">Birthdays</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Price (₦)</Label>
                      <Input
                        type="number"
                        value={newServiceForm.price}
                        onChange={(e) =>
                          setNewServiceForm({ ...newServiceForm, price: e.target.value })
                        }
                        placeholder="150000"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Duration</Label>
                      <Input
                        value={newServiceForm.duration}
                        onChange={(e) =>
                          setNewServiceForm({ ...newServiceForm, duration: e.target.value })
                        }
                        placeholder="e.g., 8-10 hours"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={newServiceForm.description}
                      onChange={(e) =>
                        setNewServiceForm({ ...newServiceForm, description: e.target.value })
                      }
                      placeholder="Describe the service..."
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Features (one per line)</Label>
                    <Textarea
                      value={newServiceForm.features}
                      onChange={(e) =>
                        setNewServiceForm({ ...newServiceForm, features: e.target.value })
                      }
                      placeholder="Professional photographer&#10;300+ edited photos&#10;Highlight reel"
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleCreateService}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Service
                  </Button>
                </div>
              </Card>

              {/* Services List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service) => (
                  <Card key={service.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl mb-1">{service.name}</h3>
                        <p className="text-primary">₦{service.price?.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground mt-2">{service.description}</p>
                      </div>
                      <Badge variant={service.is_active ? "default" : "secondary"}>
                        {service.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleUpdateService(service.id!, {
                            is_active: !service.is_active,
                          })
                        }
                      >
                        {service.is_active ? "Deactivate" : "Activate"}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteService(service.id!)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Portfolio Tab */}
          {activeTab === "portfolio" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-serif">Portfolio Management</h1>
              </div>

              {/* Upload Portfolio Form */}
              <Card className="p-6 mb-6">
                <h3 className="text-xl mb-4">Upload Portfolio Item</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="portfolio-file-input">Select Image or Video *</Label>
                    <Input
                      id="portfolio-file-input"
                      type="file"
                      accept="image/*,video/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setNewPortfolioForm({ ...newPortfolioForm, file });
                      }}
                      disabled={uploadingPortfolio}
                    />
                    <p className="text-sm text-muted-foreground">
                      Upload images (JPG, PNG, WebP) or videos (MP4, MOV, WebM). Max 100MB.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Title *</Label>
                      <Input
                        value={newPortfolioForm.title}
                        onChange={(e) =>
                          setNewPortfolioForm({ ...newPortfolioForm, title: e.target.value })
                        }
                        placeholder="e.g., Sarah & John's Wedding"
                        disabled={uploadingPortfolio}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Category *</Label>
                      <Select
                        value={newPortfolioForm.category}
                        onValueChange={(value) =>
                          setNewPortfolioForm({ ...newPortfolioForm, category: value })
                        }
                        disabled={uploadingPortfolio}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weddings">Weddings</SelectItem>
                          <SelectItem value="store-launches">Store Launches</SelectItem>
                          <SelectItem value="brand-videos">Brand Videos</SelectItem>
                          <SelectItem value="modelling">Modelling</SelectItem>
                          <SelectItem value="birthdays">Birthdays</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Description (Optional)</Label>
                    <Textarea
                      value={newPortfolioForm.description}
                      onChange={(e) =>
                        setNewPortfolioForm({ ...newPortfolioForm, description: e.target.value })
                      }
                      placeholder="Describe this project..."
                      rows={3}
                      disabled={uploadingPortfolio}
                    />
                  </div>

                  <Button 
                    onClick={handleUploadPortfolio} 
                    disabled={uploadingPortfolio || !newPortfolioForm.file || !newPortfolioForm.title}
                  >
                    {uploadingPortfolio ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Portfolio Item
                      </>
                    )}
                  </Button>
                </div>
              </Card>

              {/* Portfolio Grid */}
              {portfolio.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">No portfolio items yet. Upload your first item above!</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {portfolio.map((item) => (
                    <Card key={item.id} className="p-4">
                      <div className="aspect-video bg-muted rounded-lg mb-3 overflow-hidden">
                        {item.media_type === 'video' && item.video_url ? (
                          <video
                            src={item.video_url}
                            className="w-full h-full object-cover"
                            controls
                            preload="none"
                          />
                        ) : item.image_url ? (
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : null}
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <h4>{item.title}</h4>
                        {item.media_type === 'video' && (
                          <Badge variant="secondary" className="text-xs">Video</Badge>
                        )}
                      </div>
                      <Badge className="mb-3">{item.category}</Badge>
                      {item.description && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {item.description}
                        </p>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full"
                        onClick={() => handleDeletePortfolio(item.id!)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Courses Tab */}
          {activeTab === "courses" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-serif">Courses Management</h1>
              </div>

              {/* Add Course Form */}
              <Card className="p-6 mb-6">
                <h3 className="text-xl mb-4">Create New Course</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Course Title</Label>
                    <Input
                      value={newCourseForm.title}
                      onChange={(e) =>
                        setNewCourseForm({ ...newCourseForm, title: e.target.value })
                      }
                      placeholder="e.g., Advanced Video Editing"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Price (₦)</Label>
                      <Input
                        type="number"
                        value={newCourseForm.price}
                        onChange={(e) =>
                          setNewCourseForm({ ...newCourseForm, price: e.target.value })
                        }
                        placeholder="65000"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Duration</Label>
                      <Input
                        value={newCourseForm.duration}
                        onChange={(e) =>
                          setNewCourseForm({ ...newCourseForm, duration: e.target.value })
                        }
                        placeholder="6 weeks"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Level</Label>
                      <Select
                        value={newCourseForm.level}
                        onValueChange={(value) =>
                          setNewCourseForm({ ...newCourseForm, level: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                          <SelectItem value="all">All Levels</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={newCourseForm.description}
                      onChange={(e) =>
                        setNewCourseForm({ ...newCourseForm, description: e.target.value })
                      }
                      placeholder="Course description..."
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleCreateCourse}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Course
                  </Button>
                </div>
              </Card>

              {/* Courses List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl mb-1">{course.title}</h3>
                        <p className="text-primary">₦{course.price?.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground mt-2">
                          {course.duration} • {course.level}
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">{course.description}</p>
                      </div>
                      <Badge variant={course.is_active ? "default" : "secondary"}>
                        {course.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleUpdateCourse(course.id!, {
                            is_active: !course.is_active,
                          })
                        }
                      >
                        {course.is_active ? "Deactivate" : "Activate"}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteCourse(course.id!)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl font-serif mb-8">Settings</h1>

              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl mb-4">Email Notifications</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="notificationEmail">
                        Notification Email
                      </Label>
                      <Input
                        id="notificationEmail"
                        type="email"
                        placeholder="admin@judithcreatives.com"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="bookingNotif" defaultChecked />
                      <Label htmlFor="bookingNotif" className="cursor-pointer">
                        Receive booking notifications
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="quoteNotif" defaultChecked />
                      <Label htmlFor="quoteNotif" className="cursor-pointer">
                        Receive contact form notifications
                      </Label>
                    </div>
                    <Button onClick={() => toast.success("Settings saved")}>Save Settings</Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl mb-4">Profile Settings</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessName">Business Name</Label>
                      <Input
                        id="businessName"
                        defaultValue="Judith Creatives"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" defaultValue="+234 XXX XXX XXXX" />
                    </div>
                    <Button onClick={() => toast.success("Profile updated")}>Update Profile</Button>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}