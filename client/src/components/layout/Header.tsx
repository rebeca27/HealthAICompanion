import { Link } from "wouter";
import ProfileDropdown from "@/components/user/ProfileDropdown";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <svg className="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
          <Link href="/">
            <a className="ml-2 text-xl font-sans font-bold text-primary">HealthAssist AI</a>
          </Link>
        </div>
        
        <div className="flex items-center">
          {/* Mobile menu button */}
          <button 
            className="md:hidden mr-2 text-neutral-darkest"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
          
          {/* Desktop navigation */}
          <div className="hidden md:flex items-center mr-4">
            <Link href="/">
              <a className="px-3 py-2 text-sm font-medium text-neutral-darkest hover:text-primary">Home</a>
            </Link>
            <Link href="/resources">
              <a className="px-3 py-2 text-sm font-medium text-neutral-darkest hover:text-primary">Resources</a>
            </Link>
            <Link href="/faq">
              <a className="px-3 py-2 text-sm font-medium text-neutral-darkest hover:text-primary">FAQ</a>
            </Link>
            <Link href="/about">
              <a className="px-3 py-2 text-sm font-medium text-neutral-darkest hover:text-primary">About</a>
            </Link>
          </div>
          
          <ProfileDropdown />
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t py-2 px-4">
          <Link href="/">
            <a className="block py-2 text-sm font-medium text-neutral-darkest hover:text-primary">Home</a>
          </Link>
          <Link href="/resources">
            <a className="block py-2 text-sm font-medium text-neutral-darkest hover:text-primary">Resources</a>
          </Link>
          <Link href="/faq">
            <a className="block py-2 text-sm font-medium text-neutral-darkest hover:text-primary">FAQ</a>
          </Link>
          <Link href="/about">
            <a className="block py-2 text-sm font-medium text-neutral-darkest hover:text-primary">About</a>
          </Link>
        </div>
      )}
    </header>
  );
}
