"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Star,
  CheckCircle,
  Home,
  Building,
  Sparkles,
  Scissors,
  Truck,
  Package,
} from "lucide-react"

export default function CleaningServiceWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const handleCall = () => {
    window.location.href = "tel:+17199487602"
  }

  const handleWhatsApp = () => {
    window.open("https://wa.me/17199487602", "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/logoo.png" alt="Taking Care of Business Logo" className="h-12 w-12 rounded-full" />
            <div>
              <h1 className="text-md md:text-xl font-bold text-primary">Taking Care of Business</h1>

              <p className="text-sm text-muted-foreground">Making life easier</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Gallery
            </button>
            <Button onClick={() => scrollToSection("contact")} className="bg-primary hover:bg-primary/90">
              Get Quote
            </Button>
            <Button onClick={handleCall} variant="outline" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("home")}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Gallery
              </button>
              <Button onClick={() => scrollToSection("contact")} className="bg-primary hover:bg-primary/90 w-full">
                Get Quote
              </Button>
              <Button onClick={handleCall} variant="outline" className="w-full bg-transparent">
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-card to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <img src="/logoo.png" alt="Taking Care of Business" className="h-62 w-62 mx-auto mb-8" />
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 text-balance">
              We handle the mess, you rest
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              Professional cleaning and lawn care services in Colorado Springs and surrounding areas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-lg px-8 py-3"
              >
                Get Free Estimate
              </Button>
              <Button onClick={handleCall} variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                <Phone className="h-5 w-5 mr-2" />
                (719) 948-7602
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">About Taking Care of Business</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
                We're your trusted local cleaning and lawn care professionals serving Colorado Springs, Black Forest,
                Pueblo, Monument, Manitou Springs, Peyton, and surrounding areas.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img src="/aboutus.png" alt="Professional Cleaning Services" className="rounded-lg shadow-lg w-full" />
              </div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Professional & Reliable</h3>
                    <p className="text-muted-foreground">
                      Fully insured and bonded with years of experience in residential and commercial cleaning.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Comprehensive Services</h3>
                    <p className="text-muted-foreground">
                      From deep cleaning to lawn maintenance, we handle all your property care needs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-2">Local & Trusted</h3>
                    <p className="text-muted-foreground">
                      Proudly serving the Colorado Springs community with personalized service.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Comprehensive cleaning and lawn care solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Cleaning Services */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Home className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Residential Cleaning</h3>
                <p className="text-muted-foreground mb-4">
                  Regular house cleaning, deep cleans, and move-in/out services
                </p>
                <Button onClick={() => scrollToSection("contact")} variant="outline" className="w-full">
                  Get Quote
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Building className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Office Cleaning</h3>
                <p className="text-muted-foreground mb-4">Professional commercial and office cleaning services</p>
                <Button onClick={() => scrollToSection("contact")} variant="outline" className="w-full">
                  Get Quote
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Deep Cleaning</h3>
                <p className="text-muted-foreground mb-4">Thorough deep cleaning for homes and vacation rentals</p>
                <Button onClick={() => scrollToSection("contact")} variant="outline" className="w-full">
                  Get Quote
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Scissors className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Lawn Care</h3>
                <p className="text-muted-foreground mb-4">Mowing, edging, weed control, and landscaping services</p>
                <Button onClick={() => scrollToSection("contact")} variant="outline" className="w-full">
                  Get Quote
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Truck className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Junk Removal</h3>
                <p className="text-muted-foreground mb-4">Efficient removal of unwanted items and debris</p>
                <Button onClick={() => scrollToSection("contact")} variant="outline" className="w-full">
                  Get Quote
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Package className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Organization</h3>
                <p className="text-muted-foreground mb-4">Home and office organizing solutions</p>
                <Button onClick={() => scrollToSection("contact")} variant="outline" className="w-full">
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground">Trusted by families and businesses across Colorado Springs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 text-pretty">
                  "Exceptional service! They transformed our home and lawn. Professional, reliable, and affordable.
                  Highly recommend!"
                </p>
                <div className="font-semibold text-card-foreground">Sarah M.</div>
                <div className="text-sm text-muted-foreground">Colorado Springs</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 text-pretty">
                  "Best cleaning service in town! They handle our office cleaning perfectly. Always on time and
                  thorough."
                </p>
                <div className="font-semibold text-card-foreground">Mike R.</div>
                <div className="text-sm text-muted-foreground">Monument</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 text-pretty">
                  "Amazing deep cleaning for our Airbnb! Guests always comment on how spotless everything is. Thank
                  you!"
                </p>
                <div className="font-semibold text-card-foreground">Jennifer L.</div>
                <div className="text-sm text-muted-foreground">Manitou Springs</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Before/After Gallery Section */}
      <section id="gallery" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Work</h2>
            <p className="text-lg text-muted-foreground">See the difference we make</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img
                  src="/clean-modern-kitchen-before-and-after.png"
                  alt="Kitchen cleaning before and after"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-card-foreground">Kitchen Deep Clean</h3>
                  <p className="text-sm text-muted-foreground">Complete kitchen transformation</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img
                  src="/beautiful-manicured-lawn-before-and-after.png"
                  alt="Lawn care before and after"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-card-foreground">Lawn Maintenance</h3>
                  <p className="text-sm text-muted-foreground">Professional lawn care results</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img
                  src="/organized-clean-office-space-before-and-after.png"
                  alt="Office cleaning before and after"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-card-foreground">Office Organization</h3>
                  <p className="text-sm text-muted-foreground">Clean and organized workspace</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Get Your Free Estimate</h2>
            <p className="text-lg text-muted-foreground">Ready to experience the difference? Contact us today!</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-6">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                      <Input placeholder="Your first name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                      <Input placeholder="Your last name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                    <Input type="tel" placeholder="(719) 123-4567" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Service Needed</label>
                    <select className="w-full p-3 border border-border rounded-md bg-input">
                      <option>Select a service</option>
                      <option>Residential Cleaning</option>
                      <option>Office Cleaning</option>
                      <option>Deep Cleaning</option>
                      <option>Lawn Care</option>
                      <option>Junk Removal</option>
                      <option>Organization</option>
                      <option>Multiple Services</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <Textarea placeholder="Tell us about your cleaning or lawn care needs..." rows={4} />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-lg py-3">
                    Get Free Estimate
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-accent" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-muted-foreground">(719) 948-7602</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-accent" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-muted-foreground">takingcob25@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-accent" />
                      <div>
                        <p className="font-medium">Service Areas</p>
                        <p className="text-muted-foreground text-pretty">
                          Colorado Springs, Black Forest, Pueblo, Monument, Manitou Springs, Peyton & surrounding areas
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button onClick={handleCall} className="w-full bg-primary hover:bg-primary/90">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Now: (719) 948-7602
                    </Button>
                    <Button onClick={handleWhatsApp} variant="outline" className="w-full bg-transparent">
                      <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                      </svg>
                      WhatsApp Us
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src="/logoo.png" alt="Taking Care of Business Logo" className="h-10 w-10 rounded-full" />
                <div>
                  <h3 className="text-lg font-bold">Taking Care of Business</h3>
                  <p className="text-sm opacity-90">Making life easier, one clean & lawn at a time</p>
                </div>
              </div>
              <p className="text-sm opacity-90 text-pretty">
                Professional cleaning and lawn care services serving Colorado Springs and surrounding areas.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm opacity-90">
                <li>Residential Cleaning</li>
                <li>Office Cleaning</li>
                <li>Deep Cleaning</li>
                <li>Lawn Care & Landscaping</li>
                <li>Junk Removal</li>
                <li>Home Organization</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm opacity-90">
                <p>Phone: (719) 948-7602</p>
                <p>Email: takingcob25@gmail.com</p>
                <p className="text-pretty">
                  Serving Colorado Springs, Black Forest, Pueblo, Monument, Manitou Springs, Peyton & surrounding areas
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-sm opacity-90">© 2024 Taking Care of Business. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
        aria-label="Contact us on WhatsApp"
      >
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
        </svg>
      </button>
    </div>
  )
}
