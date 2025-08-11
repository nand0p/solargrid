import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { 
  Sun, 
  Battery, 
  Zap, 
  Shield, 
  Users, 
  Award, 
  Phone, 
  Mail, 
  MapPin,
  Star,
  CheckCircle,
  ArrowRight,
  Menu,
  X
} from 'lucide-react'
import './App.css'
import heroImage from './assets/hero-solar-panels.jpg'
import teamImage from './assets/solar-installation-team.jpg'
import benefitsImage from './assets/solar-energy-benefits.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will contact you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const services = [
    {
      icon: <Sun className="h-8 w-8 text-yellow-500" />,
      title: "Off-Grid Solar Systems",
      description: "Complete off-grid solar solutions for remote locations and energy independence."
    },
    {
      icon: <Battery className="h-8 w-8 text-green-500" />,
      title: "Battery Storage",
      description: "Advanced battery storage systems to store excess energy for use when needed."
    },
    {
      icon: <Zap className="h-8 w-8 text-blue-500" />,
      title: "System Monitoring",
      description: "Real-time monitoring and maintenance to ensure optimal system performance."
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-500" />,
      title: "Warranty & Support",
      description: "Comprehensive warranties and ongoing support for peace of mind."
    }
  ]

  const benefits = [
    "Energy Independence",
    "Reduced Electricity Bills",
    "Environmental Impact",
    "Increased Property Value",
    "Government Incentives",
    "Low Maintenance"
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Rural Montana",
      rating: 5,
      text: "SolarGrid Solutions transformed our remote cabin into a fully powered home. The installation was professional and the system works flawlessly."
    },
    {
      name: "Mike Chen",
      location: "Off-Grid Ranch, Texas",
      rating: 5,
      text: "Outstanding service from start to finish. Our off-grid ranch now has reliable power 24/7. Highly recommended!"
    },
    {
      name: "Lisa Rodriguez",
      location: "Mountain Home, Colorado",
      rating: 5,
      text: "The team was knowledgeable, professional, and delivered exactly what they promised. Our energy bills are now virtually zero."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Sun className="h-8 w-8 text-yellow-500 mr-2" />
              <span className="text-xl font-bold text-gray-900">SolarGrid Solutions</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-yellow-500 transition-colors">Home</a>
              <a href="#services" className="text-gray-700 hover:text-yellow-500 transition-colors">Services</a>
              <a href="#about" className="text-gray-700 hover:text-yellow-500 transition-colors">About</a>
              <a href="#testimonials" className="text-gray-700 hover:text-yellow-500 transition-colors">Testimonials</a>
              <a href="#contact" className="text-gray-700 hover:text-yellow-500 transition-colors">Contact</a>
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-white">
                Get Quote
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-yellow-500"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-yellow-500">Home</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-yellow-500">Services</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-yellow-500">About</a>
              <a href="#testimonials" className="block px-3 py-2 text-gray-700 hover:text-yellow-500">Testimonials</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-yellow-500">Contact</a>
              <div className="px-3 py-2">
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                  Get Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 relative">
        <div className="relative h-screen flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          </div>
          
          <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Power Your Future with 
              <span className="text-yellow-400"> Off-Grid Solar</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Professional solar panel installation for complete energy independence. 
              Reliable, sustainable, and cost-effective solutions for your home or business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 text-lg">
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive off-grid solar solutions tailored to your specific needs and location requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose Off-Grid Solar?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Off-grid solar systems provide complete energy independence, allowing you to generate 
                and store your own clean electricity without relying on the traditional power grid.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button className="mt-8 bg-yellow-500 hover:bg-yellow-600 text-white">
                Calculate Savings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="relative">
              <img 
                src={benefitsImage} 
                alt="Solar energy benefits" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={teamImage} 
                alt="Professional solar installation team" 
                className="rounded-lg shadow-xl"
              />
            </div>

            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Expert Solar Installation Team
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 15 years of experience in off-grid solar installations, our certified team 
                has helped hundreds of customers achieve energy independence across remote locations.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Users className="h-8 w-8 text-yellow-500" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Award className="h-8 w-8 text-yellow-500" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">15+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Shield className="h-8 w-8 text-yellow-500" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">25</div>
                  <div className="text-gray-600">Year Warranty</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">NABCEP Certified</Badge>
                <Badge variant="secondary">Licensed & Insured</Badge>
                <Badge variant="secondary">Local Experts</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">
              Real experiences from customers who achieved energy independence with our solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get Your Free Quote</h2>
            <p className="text-xl text-gray-600">
              Ready to start your journey to energy independence? Contact us today for a free consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="Your Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                    Send Message
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Phone className="h-6 w-6 text-yellow-500 mr-3" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-600">(555) 123-SOLAR</p>
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <Mail className="h-6 w-6 text-yellow-500 mr-3" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600">info@solargridsolutions.com</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-6 w-6 text-yellow-500 mr-3" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Service Area</h3>
                      <p className="text-gray-600">Nationwide Off-Grid Installations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Emergency Support</h3>
                  <p className="text-gray-600 mb-4">
                    24/7 emergency support for existing customers with system issues.
                  </p>
                  <Button variant="outline" className="border-yellow-500 text-yellow-700 hover:bg-yellow-100">
                    Emergency Contact
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Sun className="h-8 w-8 text-yellow-500 mr-2" />
                <span className="text-xl font-bold">SolarGrid Solutions</span>
              </div>
              <p className="text-gray-400">
                Leading provider of off-grid solar solutions for energy independence.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Off-Grid Solar Systems</li>
                <li>Battery Storage</li>
                <li>System Monitoring</li>
                <li>Maintenance & Support</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Our Team</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Solar Calculator</li>
                <li>Installation Guide</li>
                <li>Warranty Info</li>
                <li>FAQ</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 SolarGrid Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

