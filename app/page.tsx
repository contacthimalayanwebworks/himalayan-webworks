'use client'

import { useState } from 'react'
import { 
  Mountain, 
  Globe, 
  ShoppingCart, 
  Palette, 
  Code, 
  Smartphone,
  ArrowRight,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  Star,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    budget: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (!supabase) throw new Error('Service unavailable')
      const { error } = await supabase.from('leads').insert([{
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        business_type: formData.businessType,
        budget: formData.budget,
        message: formData.message,
        status: 'new'
      }])

      if (error) throw error

      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', businessType: '', budget: '', message: '' })
    } catch (err) {
      console.error('Error submitting form:', err)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  const services = [
    {
      icon: Globe,
      title: 'Business Websites',
      description: 'Professional brochure websites for hotels, shops, and service businesses. Mobile-first, SEO-ready.',
      price: 'Starting at ₹8,999',
      features: ['5 Pages', 'Mobile Responsive', 'SEO Basic', 'Contact Form', '1 Year Hosting']
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce',
      description: 'Sell your Kashmiri handicrafts, dry fruits, pashmina, and more online with secure payment gateways.',
      price: 'Starting at ₹19,999',
      features: ['Product Catalog', 'Payment Gateway', 'Order Management', 'Inventory', 'Admin Dashboard']
    },
    {
      icon: Smartphone,
      title: 'Web Apps',
      description: 'Custom web applications for booking systems, inventory management, and business automation.',
      price: 'Custom Quote',
      features: ['Custom Features', 'User Authentication', 'Database', 'API Integration', 'Support']
    },
    {
      icon: Palette,
      title: 'Branding & Design',
      description: 'Logo design, brand identity, social media graphics, and marketing materials that speak Kashmir.',
      price: 'Starting at ₹4,999',
      features: ['Logo Design', 'Brand Guidelines', 'Social Kit', 'Business Cards', 'Revisions']
    }
  ]

  const stats = [
    { icon: Users, value: '50+', label: 'Local Businesses Helped' },
    { icon: Star, value: '100%', label: 'Client Satisfaction' },
    { icon: TrendingUp, value: '3x', label: 'Average Traffic Growth' },
    { icon: Zap, value: '24hr', label: 'Support Response Time' }
  ]

  const testimonials = [
    {
      name: 'Ahmed Khan',
      business: 'Kashmir Heritage Crafts',
      text: 'Himalayan Webworks built our e-commerce site in just 2 weeks. Our Pashmina sales increased by 40% within the first month!'
    },
    {
      name: 'Priya Sharma',
      business: 'Pahalgam Heights Hotel',
      text: 'The booking website they created transformed our hotel. Now guests from Delhi, Mumbai, and even abroad find us online easily.'
    },
    {
      name: 'Farooq Dar',
      business: 'Srinagar Dry Fruits',
      text: 'Professional, affordable, and they understand the local market. Best web team in Kashmir for small businesses.'
    }
  ]

  return (
    <div className="min-h-screen bg-mountain-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-mountain-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Mountain className="w-8 h-8 text-himalayan-600" />
              <span className="text-xl font-bold text-mountain-900">Himalayan Webworks</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-mountain-600 hover:text-himalayan-600 transition-colors font-medium">Services</a>
              <a href="#portfolio" className="text-mountain-600 hover:text-himalayan-600 transition-colors font-medium">Portfolio</a>
              <a href="#about" className="text-mountain-600 hover:text-himalayan-600 transition-colors font-medium">About</a>
              <a href="#contact" className="bg-himalayan-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-himalayan-700 transition-colors">
                Get a Quote
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-mountain-200">
            <div className="px-4 py-4 space-y-3">
              <a href="#services" className="block text-mountain-600 py-2" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#portfolio" className="block text-mountain-600 py-2" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
              <a href="#about" className="block text-mountain-600 py-2" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#contact" className="block bg-himalayan-600 text-white px-4 py-2 rounded-lg text-center" onClick={() => setIsMenuOpen(false)}>
                Get a Quote
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-himalayan-50 via-white to-mountain-100 opacity-60" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-himalayan-200 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-himalayan-300 rounded-full blur-3xl opacity-10" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-himalayan-100 text-himalayan-700 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in-up">
              <MapPin className="w-4 h-4" />
              Based in Jammu & Kashmir, Serving the Himalayas
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-mountain-900 mb-6 leading-tight animate-fade-in-up">
              Web Solutions Crafted for{' '}
              <span className="gradient-text">the Mountains</span>
            </h1>

            <p className="text-lg sm:text-xl text-mountain-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
              From Srinagar to Jammu — we help local businesses get online with professional websites, 
              e-commerce stores, and digital solutions at prices that make sense for our community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 bg-himalayan-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-himalayan-700 transition-all hover:shadow-lg hover:shadow-himalayan-200"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center gap-2 bg-white text-mountain-700 border-2 border-mountain-200 px-8 py-4 rounded-xl font-semibold text-lg hover:border-himalayan-300 hover:text-himalayan-700 transition-all"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y border-mountain-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-himalayan-100 rounded-xl mb-4">
                  <stat.icon className="w-6 h-6 text-himalayan-600" />
                </div>
                <div className="text-3xl font-bold text-mountain-900 mb-1">{stat.value}</div>
                <div className="text-sm text-mountain-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-mountain-900 mb-4">
              What We Build for You
            </h2>
            <p className="text-lg text-mountain-600 max-w-2xl mx-auto">
              Every business in J&K is unique. We offer tailored web solutions that fit your budget and goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 border border-mountain-100 card-hover">
                <div className="flex items-start justify-between mb-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-himalayan-50 rounded-xl">
                    <service.icon className="w-7 h-7 text-himalayan-600" />
                  </div>
                  <span className="text-himalayan-600 font-semibold bg-himalayan-50 px-3 py-1 rounded-lg text-sm">
                    {service.price}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-mountain-900 mb-3">{service.title}</h3>
                <p className="text-mountain-600 mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm text-mountain-600">
                      <CheckCircle className="w-4 h-4 text-himalayan-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-20 bg-gradient-to-b from-white to-mountain-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-mountain-900 mb-6">
                Why Himalayan Webworks?
              </h2>
              <p className="text-lg text-mountain-600 mb-8 leading-relaxed">
                We are not just another web agency from Delhi or Mumbai. We are from here — we understand 
                the local market, the seasonal nature of tourism, and the unique challenges of running a 
                business in Jammu & Kashmir.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: 'Local Understanding',
                    desc: 'We know what works for Kashmiri handicrafts, Pahalgam hotels, and Jammu retailers.'
                  },
                  {
                    title: 'Affordable Pricing',
                    desc: 'No Delhi rates. Our pricing is designed for local business budgets while maintaining quality.'
                  },
                  {
                    title: 'Hindi, Urdu & English Support',
                    desc: 'Communicate in the language you are comfortable with. We speak your language.'
                  },
                  {
                    title: 'Fast Turnaround',
                    desc: 'Most business websites ready in 1-2 weeks. E-commerce in 3-4 weeks.'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-himalayan-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-himalayan-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-mountain-900 mb-1">{item.title}</h4>
                      <p className="text-mountain-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-himalayan-200 rounded-3xl transform rotate-3 opacity-20" />
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-mountain-100">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Websites Delivered', value: '50+' },
                    { label: 'Happy Clients', value: '45+' },
                    { label: 'Years Experience', value: '3+' },
                    { label: 'Cities Served', value: '8+' }
                  ].map((stat, index) => (
                    <div key={index} className="bg-mountain-50 rounded-xl p-6 text-center">
                      <div className="text-2xl font-bold text-himalayan-600 mb-1">{stat.value}</div>
                      <div className="text-xs text-mountain-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-himalayan-50 rounded-xl">
                  <p className="text-sm text-himalayan-800 font-medium text-center">
                    "Serving businesses across Srinagar, Jammu, Pahalgam, Gulmarg, Leh, and beyond"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio / Testimonials */}
      <section id="portfolio" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-mountain-900 mb-4">
              Trusted by Local Businesses
            </h2>
            <p className="text-lg text-mountain-600">
              Hear from business owners across J&K who transformed their online presence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 border border-mountain-100 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-himalayan-400 text-himalayan-400" />
                  ))}
                </div>
                <p className="text-mountain-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="border-t border-mountain-100 pt-4">
                  <div className="font-semibold text-mountain-900">{testimonial.name}</div>
                  <div className="text-sm text-himalayan-600">{testimonial.business}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-mountain-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-mountain-900 mb-6">
                Let's Build Something Great Together
              </h2>
              <p className="text-lg text-mountain-600 mb-8">
                Tell us about your project. We'll get back to you within 24 hours with a free quote 
                and timeline.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-himalayan-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-himalayan-600" />
                  </div>
                  <div>
                    <div className="text-sm text-mountain-500">Call or WhatsApp</div>
                    <div className="font-semibold text-mountain-900">+91 7006XXXXXX</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-himalayan-100 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-himalayan-600" />
                  </div>
                  <div>
                    <div className="text-sm text-mountain-500">Email</div>
                    <div className="font-semibold text-mountain-900">hello@himalayanwebworks.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-himalayan-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-himalayan-600" />
                  </div>
                  <div>
                    <div className="text-sm text-mountain-500">Location</div>
                    <div className="font-semibold text-mountain-900">Srinagar, Jammu & Kashmir</div>
                  </div>
                </div>
              </div>

              <div className="bg-himalayan-50 rounded-xl p-6">
                <h4 className="font-semibold text-himalayan-800 mb-2">Special Offer for New Clients</h4>
                <p className="text-sm text-himalayan-700">
                  First 5 businesses to sign up this month get 20% off their first project + 
                  free Google Business Profile setup!
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl border border-mountain-100">
              <h3 className="text-xl font-bold text-mountain-900 mb-6">Request a Free Quote</h3>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700">
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="w-5 h-5" />
                    Message sent successfully!
                  </div>
                  <p className="text-sm mt-1">We'll contact you within 24 hours.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                  <p className="font-semibold">Something went wrong.</p>
                  <p className="text-sm mt-1">Please try again or contact us directly via WhatsApp.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-mountain-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none transition-all"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-mountain-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-mountain-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-mountain-700 mb-1">Business Type</label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none transition-all"
                    >
                      <option value="">Select type</option>
                      <option value="hotel">Hotel / Homestay</option>
                      <option value="retail">Retail Shop</option>
                      <option value="handicraft">Handicraft / Artisan</option>
                      <option value="tour">Tour / Travel Agency</option>
                      <option value="restaurant">Restaurant / Cafe</option>
                      <option value="service">Service Business</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-mountain-700 mb-1">Budget Range</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none transition-all"
                    >
                      <option value="">Select budget</option>
                      <option value="under-10k">Under ₹10,000</option>
                      <option value="10k-20k">₹10,000 - ₹20,000</option>
                      <option value="20k-50k">₹20,000 - ₹50,000</option>
                      <option value="50k+">Above ₹50,000</option>
                      <option value="not-sure">Not sure yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-mountain-700 mb-1">Project Details</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none transition-all resize-none"
                    placeholder="Tell us about your business and what you need..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-himalayan-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-himalayan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-mountain-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Mountain className="w-8 h-8 text-himalayan-400" />
                <span className="text-xl font-bold">Himalayan Webworks</span>
              </div>
              <p className="text-mountain-400 text-sm leading-relaxed max-w-sm">
                Building digital bridges for businesses across Jammu, Kashmir, and Ladakh. 
                Local team, global quality, mountain prices.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-mountain-400">
                <li>Business Websites</li>
                <li>E-Commerce</li>
                <li>Web Applications</li>
                <li>Branding & Design</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-mountain-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +91 7006XXXXXX
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  hello@himalayanwebworks.com
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Srinagar, J&K
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-mountain-800 pt-8 text-center text-sm text-mountain-500">
            © 2026 Himalayan Webworks. All rights reserved. Built with pride in Jammu & Kashmir.
          </div>
        </div>
      </footer>
    </div>
  )
}
