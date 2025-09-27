"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary">SAHARA</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="text-foreground hover:text-primary transition-colors duration-200">
                Home
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors duration-200">
                About
              </a>
              <a href="#support" className="text-foreground hover:text-primary transition-colors duration-200">
                Support
              </a>
              <a href="#resources" className="text-foreground hover:text-primary transition-colors duration-200">
                Resources
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors duration-200">
                Contact
              </a>
              <a href="#login" className="text-foreground hover:text-primary transition-colors duration-200">
                Login
              </a>
            </div>
          </div>

          {/* Get Help Button */}
          <div className="hidden md:block">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Help</Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary transition-colors duration-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card border-t border-border">
              <a
                href="#home"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
              >
                Home
              </a>
              <a
                href="#about"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
              >
                About
              </a>
              <a
                href="#support"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
              >
                Support
              </a>
              <a
                href="#resources"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
              >
                Resources
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
              >
                Contact
              </a>
              <a
                href="#login"
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
              >
                Login
              </a>
              <div className="px-3 py-2">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Get Help</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
