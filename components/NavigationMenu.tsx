'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Users, MessageCircle, List, Heart } from 'lucide-react';

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NavigationMenu({ isOpen, onClose }: NavigationMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      ref={menuRef}
      className="absolute top-16 left-0 w-64 bg-white shadow-lg rounded-md border border-gray-200 z-50"
    >
      <div className="p-2">
        <Link 
          href="/peer-support" 
          className="flex items-center gap-3 p-3 rounded-md hover:bg-blue-50 text-gray-700"
          onClick={onClose}
        >
          <Users className="w-4 h-4" />
          <span>Peer Support Hub</span>
        </Link>
        
        <Link 
          href="/peer-support/supporters" 
          className="flex items-center gap-3 p-3 rounded-md hover:bg-blue-50 text-gray-700"
          onClick={onClose}
        >
          <MessageCircle className="w-4 h-4" />
          <span>Find Supporters</span>
        </Link>
        
        <Link 
          href="/peer-support/my-requests" 
          className="flex items-center gap-3 p-3 rounded-md hover:bg-blue-50 text-gray-700"
          onClick={onClose}
        >
          <List className="w-4 h-4" />
          <span>My Requests</span>
        </Link>
        
        <div className="border-t my-2"></div>
        
        <Link 
          href="/assessment" 
          className="flex items-center gap-3 p-3 rounded-md hover:bg-green-50 text-green-700 font-medium"
          onClick={onClose}
        >
          <Heart className="w-4 h-4" />
          <span>Quick Assessment</span>
        </Link>
      </div>
    </div>
  );
}