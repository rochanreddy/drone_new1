import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Drone3D from '@/components/Drone3D';
import IntroAnimation from '@/components/IntroAnimation';
import { 
  Phone, 
  Menu, 
  X, 
  Search, 
  ShoppingCart, 
  User, 
  ChevronLeft, 
  ChevronRight,
  Shield,
  Headphones,
  Award,
  Lock,
  MapPin,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  image: string;
  specs: {
    flightTime: string;
    range: string;
    camera: string;
    payload: string;
  };
  badge?: string;
}

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Category {
  title: string;
  image: string;
  description: string;
}

interface UseCase {
  title: string;
  image: string;
  bullets: string[];
}

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [contentSlide, setContentSlide] = useState(false); // Starts false so content is off-screen
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    service: ''
  });

  const handleIntroComplete = () => {
    // Immediately start showing main content (overlap with intro fadeout)
    setContentSlide(true);
    document.body.classList.add('loaded');
    // Keep intro overlay for smooth transition, then remove
    setTimeout(() => {
      setShowIntro(false);
    }, 1500); // Longer to match slower fade
  };

  const products: Product[] = [
    {
      id: '1',
      name: 'Advik FPV Pro',
      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop',
      specs: {
        flightTime: '45 min',
        range: '10 km',
        camera: '4K 60fps',
        payload: '2 kg'
      },
      badge: 'Best for Surveillance'
    },
    {
      id: '2',
      name: 'Agri-Drone X1',
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&h=600&fit=crop',
      specs: {
        flightTime: '60 min',
        range: '15 km',
        camera: 'Multispectral',
        payload: '5 kg'
      },
      badge: 'Agriculture'
    },
    {
      id: '3',
      name: 'Industrial Scout',
      image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&h=600&fit=crop',
      specs: {
        flightTime: '50 min',
        range: '12 km',
        camera: 'Thermal + 4K',
        payload: '3 kg'
      },
      badge: 'Industrial'
    }
  ];

  const features: Feature[] = [
    {
      icon: <Headphones className="w-6 h-6" />,
      title: 'Priority Support',
      description: 'Dedicated assistance for mission-critical operations'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Drone Crash Warranty',
      description: 'Warranty protection for plug-and-play drone kits'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Free Consultation',
      description: 'Guidance from experienced pilots and engineers'
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Secure Payment',
      description: 'Confidential procurement & secure checkout'
    }
  ];

  const categories: Category[] = [
    {
      title: 'FPV Drones',
      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=300&fit=crop',
      description: 'High-performance racing and freestyle drones'
    },
    {
      title: 'Agriculture',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
      description: 'Precision farming and crop monitoring solutions'
    },
    {
      title: 'Defence',
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=400&h=300&fit=crop',
      description: 'Tactical surveillance and reconnaissance systems'
    },
    {
      title: 'Solar Inspection',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop',
      description: 'Automated solar panel inspection and analysis'
    },
    {
      title: 'Powerline Monitoring',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=300&fit=crop',
      description: 'Infrastructure monitoring and maintenance'
    },
    {
      title: 'Real Estate',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
      description: 'Aerial photography and property showcasing'
    }
  ];

  const useCases: UseCase[] = [
    {
      title: 'Energy Grid Monitoring',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop',
      bullets: [
        'Real-time powerline inspection',
        'Thermal anomaly detection',
        'Automated reporting and analytics'
      ]
    },
    {
      title: 'Agricultural Intelligence',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop',
      bullets: [
        'Crop health monitoring',
        'Precision spraying solutions',
        'Yield prediction and optimization'
      ]
    },
    {
      title: 'Industrial Surveillance',
      image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=600&h=400&fit=crop',
      bullets: [
        'Site security and monitoring',
        'Infrastructure inspection',
        '24/7 autonomous operations'
      ]
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setHeaderScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % products.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [products.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', newsletterEmail);
    setNewsletterEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form:', formData);
    setFormData({ name: '', email: '', company: '', message: '', service: '' });
  };

  return (
    <>
      {/* Intro Animation */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      
      {/* Main Content with smooth fade animation - starts with black background */}
      <div 
        className={`min-h-screen text-foreground ${
          contentSlide ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          transition: 'opacity 1500ms ease-in-out', // Slower fade-in
          overflowX: 'hidden',
          width: '100vw',
          backgroundColor: 'hsl(var(--background))'
        }}
      >
      {/* Top Promo Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <span className="font-semibold">SETUP A DRONE LAB</span>
          <a href="tel:+919999999999" className="flex items-center gap-2 hover:underline">
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">CALL US ON +91 9999999999</span>
          </a>
        </div>
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          headerScrolled ? 'bg-background/95 backdrop-blur-md shadow-md py-3' : 'bg-white dark:bg-background py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">R</span>
              </div>
              <span className="font-bold text-lg hidden md:inline">REEZATHAN</span>
            </div>

            <nav className="hidden lg:flex items-center gap-6">
              <a href="#about" className="hover:text-primary transition-colors">About</a>
              <a href="#segments" className="hover:text-primary transition-colors">Our Segments</a>
              <a href="#store" className="hover:text-primary transition-colors">Store</a>
              <a href="#lab" className="hover:text-primary transition-colors">Drone Lab</a>
              <a href="#blogs" className="hover:text-primary transition-colors">Blogs</a>
              <a href="#careers" className="hover:text-primary transition-colors">Careers</a>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <Search className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <User className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <ShoppingCart className="w-5 h-5" />
              </Button>
              <Button className="hidden md:flex">Book Demo</Button>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border mt-4">
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              <a href="#about" className="py-2 hover:text-primary transition-colors">About</a>
              <a href="#segments" className="py-2 hover:text-primary transition-colors">Our Segments</a>
              <a href="#store" className="py-2 hover:text-primary transition-colors">Store</a>
              <a href="#lab" className="py-2 hover:text-primary transition-colors">Drone Lab</a>
              <a href="#blogs" className="py-2 hover:text-primary transition-colors">Blogs</a>
              <a href="#careers" className="py-2 hover:text-primary transition-colors">Careers</a>
              <Separator />
              <Button className="w-full">Book Demo</Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:h-screen overflow-hidden bg-black">
        <div className="relative z-20 container mx-auto px-4 h-full flex items-center py-8 md:py-0">
          <div className="grid md:grid-cols-2 gap-8 w-full items-center">
            {/* Left side - Text content */}
            <div className="text-white order-2 md:order-1">
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-tight">
                REEZATHAN AERIAL AND ENERGY SYSTEM PRIVATE LIMITED
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8">
                Advanced Drone Solutions for Surveying, Inspection, Energy & Aerial Intelligence
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="text-lg">
                  Explore Services
                </Button>
                <Button size="lg" variant="outline" className="text-lg bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-foreground">
                  Buy Drones
                </Button>
              </div>
            </div>
            
            {/* Right side - 3D Drone Model */}
            <div className="w-full h-[300px] sm:h-[400px] md:h-full md:min-h-[600px] order-1 md:order-2">
              <Drone3D />
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="py-12 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Segments Carousel */}
      <section id="segments" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Segments</h2>
          <div className="relative">
            <div className="overflow-hidden rounded-xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {products.map((product) => (
                  <div key={product.id} className="min-w-full">
                    <Card className="border-none shadow-lg overflow-hidden">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="relative h-64 md:h-full">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                          {product.badge && (
                            <Badge className="absolute top-4 left-4">{product.badge}</Badge>
                          )}
                        </div>
                        <CardContent className="p-8 flex flex-col justify-center">
                          <h3 className="text-2xl font-bold mb-6">{product.name}</h3>
                          <div className="grid grid-cols-2 gap-4 mb-6">
                            <div>
                              <p className="text-sm text-muted-foreground">Flight Time</p>
                              <p className="font-semibold">{product.specs.flightTime}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Range</p>
                              <p className="font-semibold">{product.specs.range}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Camera</p>
                              <p className="font-semibold">{product.specs.camera}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Payload</p>
                              <p className="font-semibold">{product.specs.payload}</p>
                            </div>
                          </div>
                          <Button className="w-full md:w-auto">
                            Order Now
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </CardContent>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
              onClick={prevSlide}
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
              onClick={nextSlide}
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
            <div className="flex justify-center gap-2 mt-6">
              {products.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Type */}
      <section id="store" className="py-16 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Shop by Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-white font-bold text-xl">
                    {category.title}
                  </h3>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <Button variant="outline" className="w-full">
                    Explore
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Drone Lab & Training */}
      <section id="lab" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Next Gen Drone Lab Setup</h3>
                <p className="text-muted-foreground mb-6">
                  Establish a state-of-the-art drone laboratory with our comprehensive setup solutions. 
                  Perfect for educational institutions and research facilities.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Complete infrastructure setup</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Training and certification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Ongoing technical support</span>
                  </li>
                </ul>
                <Button size="lg" className="w-full">Book Now</Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Pilot Training Program</h3>
                <p className="text-muted-foreground mb-6">
                  Comprehensive training programs designed by experienced pilots and engineers. 
                  From beginner to advanced certification courses.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>DGCA certified courses</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Hands-on flight training</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Career placement assistance</span>
                  </li>
                </ul>
                <Button size="lg" variant="outline" className="w-full">Enroll Now</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases / Solutions */}
      <section className="py-16 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Solutions & Use Cases</h2>
          <div className="space-y-12">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <img
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <h3 className="text-2xl font-bold mb-4">{useCase.title}</h3>
                  <ul className="space-y-3 mb-6">
                    {useCase.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline">
                    See Case Study
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            We are officially featured on
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Recognized by leading media outlets and industry publications
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            <div className="text-4xl font-bold">Forbes</div>
            <div className="text-4xl font-bold">TechCrunch</div>
            <div className="text-4xl font-bold">Wired</div>
            <div className="text-4xl font-bold">Bloomberg</div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Flight Crew</h2>
            <p className="text-lg mb-8 opacity-90">
              Sign up for our newsletter and become part of a community passionate about drones
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-white text-foreground"
                required
              />
              <Button type="submit" variant="secondary" size="lg">
                Subscribe
              </Button>
            </form>
            <p className="text-sm mt-4 opacity-75">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-16 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Get in Touch</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-muted-foreground">+91 9999999999</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">info@reezathan.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-muted-foreground">
                      123 Drone Street, Tech Park<br />
                      Bangalore, Karnataka 560001
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  <Button variant="outline" size="icon">
                    <Facebook className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Twitter className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Instagram className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Linkedin className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Youtube className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company</label>
                    <Input
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Service Interested</label>
                    <select
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="">Select a service</option>
                      <option value="drone-lab">Drone Lab Setup</option>
                      <option value="training">Pilot Training</option>
                      <option value="purchase">Drone Purchase</option>
                      <option value="consultation">Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      className="w-full px-3 py-2 border border-border rounded-md bg-background min-h-[100px]"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">R</span>
                </div>
                <span className="font-bold text-lg">REEZATHAN</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Advanced Drone Solutions for Surveying, Inspection, Energy & Aerial Intelligence
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="text-muted-foreground hover:text-primary">About Us</a></li>
                <li><a href="#store" className="text-muted-foreground hover:text-primary">Store</a></li>
                <li><a href="#lab" className="text-muted-foreground hover:text-primary">Drone Lab</a></li>
                <li><a href="#blogs" className="text-muted-foreground hover:text-primary">Blogs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-primary">Solar Inspection</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Powerline Monitoring</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Agriculture</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Industrial</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Careers</a></li>
                <li><a href="#contact" className="text-muted-foreground hover:text-primary">Contact</a></li>
              </ul>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 Reezathan Aerial and Energy System Private Limited. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary">Privacy</a>
              <a href="#" className="hover:text-primary">Terms</a>
              <a href="#" className="hover:text-primary">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
};

export default Index;
