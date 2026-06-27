'use client'

import { ShoppingCart, Bell, User, Menu, Search } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
            🏛️ Market Republic
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link href="/marketplace" className="text-gray-700 hover:text-primary transition">Browse</Link>
            <Link href="/jobs" className="text-gray-700 hover:text-primary transition">Jobs</Link>
            <Link href="/seller" className="text-gray-700 hover:text-primary transition">Sell</Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="text-gray-700 hover:text-primary transition hidden md:inline">
              <Search size={20} />
            </button>
            <button className="text-gray-700 hover:text-primary transition relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
            </button>
            <button className="text-gray-700 hover:text-primary transition relative">
              <Bell size={20} />
              <span className="absolute -top-2 -right-2 bg-danger text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">2</span>
            </button>
            <Link href="/(auth)/register" className="btn-primary px-4 py-2 text-sm hidden md:inline">
              Sign Up
            </Link>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200 space-y-2">
            <Link href="/" className="block py-2 text-gray-700 hover:text-primary">Home</Link>
            <Link href="/marketplace" className="block py-2 text-gray-700 hover:text-primary">Browse</Link>
            <Link href="/jobs" className="block py-2 text-gray-700 hover:text-primary">Jobs</Link>
            <Link href="/seller" className="block py-2 text-gray-700 hover:text-primary">Sell</Link>
            <Link href="/(auth)/register" className="block py-2 btn-primary text-center">Sign Up</Link>
          </nav>
        )}
      </div>
    </header>
  )
}
