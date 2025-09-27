'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Button } from './ui/button';
import { Menu, X, Users, Activity, ChevronDown } from 'lucide-react';
import NavigationMenu from './NavigationMenu';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Main Navigation */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary-600 flex items-center gap-2">
              <Activity className="w-6 h-6" />
              SAHARA
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex ml-10 space-x-6">
              <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors">Home</Link>
              <Link href="/assessment" className="text-gray-700 hover:text-primary-600 transition-colors">Assessment</Link>
              <Link href="/chat" className="text-gray-700 hover:text-primary-600 transition-colors">AI Chat</Link>
              
              {/* Peer Support Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-1 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <Users className="w-4 h-4" />
                  Peer Support
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
              </div>

              <Link href="/resources" className="text-gray-700 hover:text-primary-600 transition-colors">Resources</Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-600 transition-colors">About</Link>
            </nav>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost" className="text-gray-700">Login</Button>
            </Link>
            <Link href="/get-help">
              <Button className="bg-primary-600 hover:bg-primary-700">Get Help Now</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-3">
              <Link href="/" className="text-gray-700 hover:text-primary-600 py-2">Home</Link>
              <Link href="/assessment" className="text-gray-700 hover:text-primary-600 py-2">Assessment</Link>
              <Link href="/chat" className="text-gray-700 hover:text-primary-600 py-2">AI Chat</Link>
              
              {/* Mobile Peer Support Links */}
              <div className="border-l-2 border-blue-100 pl-3 ml-2">
                <Link href="/peer-support" className="text-gray-700 hover:text-primary-600 py-1 block">Peer Support Hub</Link>
                <Link href="/peer-support/supporters" className="text-gray-700 hover:text-primary-600 py-1 block">Find Supporters</Link>
                <Link href="/peer-support/my-requests" className="text-gray-700 hover:text-primary-600 py-1 block">My Requests</Link>
              </div>

              <Link href="/resources" className="text-gray-700 hover:text-primary-600 py-2">Resources</Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-600 py-2">About</Link>
              
              <div className="border-t border-gray-200 pt-3 mt-2">
                <Link href="/login" className="text-gray-700 hover:text-primary-600 py-2 block">Login</Link>
                <Link href="/get-help" className="text-primary-600 font-medium py-2 block">Get Help Now</Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}