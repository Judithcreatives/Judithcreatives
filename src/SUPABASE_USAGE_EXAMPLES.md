# Supabase Usage Examples

Quick reference for using Supabase functions in your Judith Creatives website.

## Import the Services

```typescript
import { 
  bookingService, 
  serviceService, 
  portfolioService,
  courseService,
  testimonialService,
  contactService,
  storageService 
} from './lib/supabase';
```

## Bookings

### Create a Booking
```typescript
const handleBooking = async (formData) => {
  try {
    const booking = await bookingService.create({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      event_date: formData.eventDate,
      location: formData.location,
      message: formData.message,
      budget: formData.budget
    });
    
    console.log('Booking created:', booking);
    // Show success message
  } catch (error) {
    console.error('Error creating booking:', error);
    // Show error message
  }
};
```

### Get All Bookings (Admin)
```typescript
const loadBookings = async () => {
  try {
    const bookings = await bookingService.getAll();
    setBookings(bookings);
  } catch (error) {
    console.error('Error loading bookings:', error);
  }
};
```

### Update Booking Status
```typescript
const approveBooking = async (bookingId) => {
  try {
    await bookingService.updateStatus(
      bookingId, 
      'approved',
      'Booking confirmed by admin'
    );
    // Refresh bookings list
  } catch (error) {
    console.error('Error updating booking:', error);
  }
};
```

## Services

### Load All Services
```typescript
const loadServices = async () => {
  try {
    const services = await serviceService.getAll();
    setServices(services);
  } catch (error) {
    console.error('Error loading services:', error);
  }
};
```

### Get Services by Category
```typescript
const loadWeddingServices = async () => {
  try {
    const services = await serviceService.getByCategory('weddings');
    setServices(services);
  } catch (error) {
    console.error('Error loading services:', error);
  }
};
```

### Create a New Service
```typescript
const createService = async () => {
  try {
    const newService = await serviceService.create({
      name: 'Custom Package',
      category: 'weddings',
      description: 'Fully customized wedding package',
      price: 200000,
      duration: '12 hours',
      features: [
        'Two photographers',
        'Drone coverage',
        '500+ edited photos',
        'Cinematic video'
      ],
      is_featured: true,
      is_active: true
    });
    
    console.log('Service created:', newService);
  } catch (error) {
    console.error('Error creating service:', error);
  }
};
```

## Portfolio

### Load Portfolio Items
```typescript
const loadPortfolio = async (category = 'all') => {
  try {
    const items = await portfolioService.getByCategory(category);
    setPortfolioItems(items);
  } catch (error) {
    console.error('Error loading portfolio:', error);
  }
};
```

### Upload Portfolio Item
```typescript
const uploadPortfolioItem = async (formData, imageFile) => {
  try {
    // First upload the image to storage
    const filename = `${Date.now()}-${imageFile.name}`;
    await storageService.uploadFile('portfolio', filename, imageFile);
    
    // Get the public URL
    const imageUrl = storageService.getPublicUrl('portfolio', filename);
    
    // Create portfolio entry
    const item = await portfolioService.create({
      title: formData.title,
      category: formData.category,
      description: formData.description,
      image_url: imageUrl,
      client_name: formData.clientName,
      is_featured: formData.isFeatured
    });
    
    console.log('Portfolio item created:', item);
  } catch (error) {
    console.error('Error uploading portfolio:', error);
  }
};
```

### Get Featured Portfolio
```typescript
const loadFeaturedWork = async () => {
  try {
    const featured = await portfolioService.getFeatured();
    setFeaturedWork(featured);
  } catch (error) {
    console.error('Error loading featured work:', error);
  }
};
```

## Courses

### Load All Courses
```typescript
const loadCourses = async () => {
  try {
    const courses = await courseService.getAll();
    setCourses(courses);
  } catch (error) {
    console.error('Error loading courses:', error);
  }
};
```

### Enroll in Course
```typescript
const enrollInCourse = async (courseId, studentData) => {
  try {
    const enrollment = await enrollmentService.create({
      course_id: courseId,
      name: studentData.name,
      email: studentData.email,
      phone: studentData.phone,
      payment_status: 'pending',
      amount_paid: coursePrice
    });
    
    console.log('Enrollment created:', enrollment);
    // Redirect to payment or show confirmation
  } catch (error) {
    console.error('Error enrolling:', error);
  }
};
```

### Create New Course
```typescript
const createCourse = async (courseData) => {
  try {
    const course = await courseService.create({
      title: courseData.title,
      description: courseData.description,
      price: courseData.price,
      duration: courseData.duration,
      level: 'beginner',
      instructor: 'Judith',
      is_featured: true,
      is_active: true,
      modules: [
        { title: 'Introduction', duration: '30 mins' },
        { title: 'Getting Started', duration: '1 hour' }
      ]
    });
    
    console.log('Course created:', course);
  } catch (error) {
    console.error('Error creating course:', error);
  }
};
```

## Testimonials

### Load Approved Testimonials
```typescript
const loadTestimonials = async () => {
  try {
    const testimonials = await testimonialService.getApproved();
    setTestimonials(testimonials);
  } catch (error) {
    console.error('Error loading testimonials:', error);
  }
};
```

### Get Featured Testimonials
```typescript
const loadFeaturedTestimonials = async () => {
  try {
    const featured = await testimonialService.getFeatured();
    setFeaturedTestimonials(featured);
  } catch (error) {
    console.error('Error loading testimonials:', error);
  }
};
```

### Approve Testimonial
```typescript
const approveTestimonial = async (id) => {
  try {
    await testimonialService.update(id, { is_approved: true });
    // Refresh testimonials list
  } catch (error) {
    console.error('Error approving testimonial:', error);
  }
};
```

## Contact Form

### Submit Contact Form
```typescript
const handleContactSubmit = async (formData) => {
  try {
    const submission = await contactService.create({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message
    });
    
    console.log('Message sent:', submission);
    // Show success message
  } catch (error) {
    console.error('Error sending message:', error);
  }
};
```

### Load Contact Submissions (Admin)
```typescript
const loadSubmissions = async () => {
  try {
    const submissions = await contactService.getAll();
    setSubmissions(submissions);
  } catch (error) {
    console.error('Error loading submissions:', error);
  }
};
```

## File Storage

### Upload Image
```typescript
const handleImageUpload = async (file: File, bucket: string) => {
  try {
    // Generate unique filename
    const filename = `${Date.now()}-${file.name}`;
    
    // Upload file
    await storageService.uploadFile(bucket, filename, file);
    
    // Get public URL
    const url = storageService.getPublicUrl(bucket, filename);
    
    console.log('Image uploaded:', url);
    return url;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};
```

### Delete File
```typescript
const deleteImage = async (bucket: string, path: string) => {
  try {
    await storageService.deleteFile(bucket, path);
    console.log('Image deleted');
  } catch (error) {
    console.error('Error deleting image:', error);
  }
};
```

## React Hook Example

### Custom Hook for Loading Data
```typescript
import { useState, useEffect } from 'react';
import { serviceService } from './lib/supabase';

export function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const data = await serviceService.getAll();
      setServices(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error loading services:', err);
    } finally {
      setLoading(false);
    }
  };

  return { services, loading, error, refetch: loadServices };
}

// Usage in component:
function ServicesPage() {
  const { services, loading, error } = useServices();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {services.map(service => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
```

## Error Handling

### Standard Error Handler
```typescript
const handleSupabaseError = (error: any) => {
  if (error.code === 'PGRST116') {
    return 'No data found';
  } else if (error.code === '23505') {
    return 'This record already exists';
  } else if (error.message) {
    return error.message;
  } else {
    return 'An unexpected error occurred';
  }
};

// Usage:
try {
  await bookingService.create(data);
} catch (error) {
  const message = handleSupabaseError(error);
  toast.error(message);
}
```

## Real-time Subscriptions (Optional)

### Listen to New Bookings
```typescript
useEffect(() => {
  // Subscribe to new bookings
  const subscription = supabase
    .channel('bookings-channel')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'bookings'
      },
      (payload) => {
        console.log('New booking:', payload.new);
        // Update UI with new booking
        setBookings(prev => [payload.new, ...prev]);
      }
    )
    .subscribe();

  // Cleanup
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

---

These examples cover the most common use cases. For more advanced features, refer to the [Supabase documentation](https://supabase.com/docs).
