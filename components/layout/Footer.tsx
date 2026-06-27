import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary text-white mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">🏛️ Market Republic</h3>
            <p className="text-gray-400">
              Your all-in-one platform for marketplace, logistics, jobs, freelancing, and publishing across Africa.
            </p>
          </div>

          {/* Marketplace */}
          <div>
            <h4 className="font-bold mb-4">Marketplace</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white transition">Browse Products</Link></li>
              <li><Link href="#" className="hover:text-white transition">Sell on Market Republic</Link></li>
              <li><Link href="#" className="hover:text-white transition">Affiliate Program</Link></li>
              <li><Link href="#" className="hover:text-white transition">Pricing</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white transition">Logistics</Link></li>
              <li><Link href="#" className="hover:text-white transition">Job Board</Link></li>
              <li><Link href="#" className="hover:text-white transition">Freelancing</Link></li>
              <li><Link href="#" className="hover:text-white transition">Publishing</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white transition">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white transition">FAQs</Link></li>
              <li><Link href="#" className="hover:text-white transition">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-700 pt-8 flex justify-between items-center">
          <p className="text-gray-400">© 2024 Market Republic. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-primary transition"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition"><Twitter size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
