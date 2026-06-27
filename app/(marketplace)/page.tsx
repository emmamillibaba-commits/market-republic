'use client'

import { useState, useEffect } from 'react'
import { Search, ShoppingBag, Zap, Users, FileText, Briefcase, Truck, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const categories = [
  { name: 'Electronics', icon: '📱', count: 1243 },
  { name: 'Fashion', icon: '👗', count: 2156 },
  { name: 'Home & Garden', icon: '🏠', count: 892 },
  { name: 'Health & Beauty', icon: '💄', count: 1567 },
  { name: 'Sports', icon: '⚽', count: 654 },
  { name: 'Books', icon: '📚', count: 3421 },
  { name: 'Food & Beverage', icon: '🍔', count: 1834 },
  { name: 'Services', icon: '🔧', count: 2345 },
]

const features = [
  {
    icon: ShoppingBag,
    title: 'Marketplace',
    description: 'Buy and sell products with 10-15% commission',
  },
  {
    icon: Truck,
    title: 'Logistics',
    description: 'Track shipments with photo verification at each stage',
  },
  {
    icon: Briefcase,
    title: 'Job Board',
    description: 'Post jobs and AI-powered recruitment interviews',
  },
  {
    icon: Users,
    title: 'Freelancing',
    description: 'Connect with talented freelancers and get projects done',
  },
  {
    icon: FileText,
    title: 'Publishing',
    description: 'Publish and sell e-books up to ₦3,000',
  },
  {
    icon: TrendingUp,
    title: 'Affiliate Program',
    description: 'Earn commissions by promoting products',
  },
]

const stats = [
  { number: '50K+', label: 'Active Sellers' },
  { number: '500K+', label: 'Products Listed' },
  { number: '₦2.5B+', label: 'Transaction Volume' },
  { number: '98%', label: 'Customer Satisfaction' },
]

const testimonials = [
  {
    name: 'Chioma Adeyemi',
    role: 'Seller',
    text: 'Market Republic made it easy to start my online business. The AI customer service saved me hours daily!',
    avatar: '👩‍💼',
  },
  {
    name: 'Tunde Okafor',
    role: 'Customer',
    text: 'The tracking system with photo verification gives me peace of mind with every order.',
    avatar: '👨‍💻',
  },
  {
    name: 'Amara Nwankwo',
    role: 'Author',
    text: 'Publishing my e-book was seamless. I reached thousands of readers across Africa!',
    avatar: '👩‍🎓',
  },
]

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showWarning, setShowWarning] = useState(true)

  useEffect(() => {
    const warningShown = localStorage.getItem('mr-warning-shown')
    if (warningShown) {
      setShowWarning(false)
    }
  }, [])

  const handleCloseWarning = () => {
    setShowWarning(false)
    localStorage.setItem('mr-warning-shown', 'true')
  }

  return (
    <div className="w-full">
      {/* Warning Banner */}
      {showWarning && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="container-custom">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-yellow-800 font-bold">⚠️ Important Notice</h3>
                <p className="text-yellow-700 mt-2">
                  Market Republic is currently in MVP (Minimum Viable Product) phase. Features are being actively developed. 
                  Payment integration coming soon. For support, use the AI chatbot (bottom-right).
                </p>
              </div>
              <button
                onClick={handleCloseWarning}
                className="text-yellow-600 hover:text-yellow-800 font-bold"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-orange-600 text-white py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">Welcome to Market Republic</h1>
            <p className="text-xl mb-8 opacity-90">
              One platform for marketplace, logistics, jobs, freelancing, and publishing across Africa
            </p>
            
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search products, jobs, sellers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-lg text-secondary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="absolute right-2 top-2 bg-primary hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                <Search size={20} />
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card p-6 text-center">
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-light">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">Browse Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, index) => (
              <Link
                key={index}
                href={`/search?category=${cat.name.toLowerCase()}`}
                className="card p-6 text-center hover:scale-105 transition-transform cursor-pointer"
              >
                <div className="text-4xl mb-2">{cat.icon}</div>
                <h4 className="font-bold mb-1">{cat.name}</h4>
                <p className="text-sm text-gray-600">{cat.count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <p className="text-lg opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">What Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">\"{{testimonial.text}}\"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-orange-600 text-white text-center">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of sellers, customers, and creators on Market Republic
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/(auth)/register" className="btn-primary px-8 py-3 text-lg bg-white text-primary hover:bg-gray-100">
              Register Now
            </Link>
            <button className="btn-outline px-8 py-3 text-lg border-white text-white hover:bg-white hover:text-primary">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
