'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, User, Shield } from 'lucide-react';
import { useState } from 'react';
import LanguageSelector from './LanguageSelector';
import ayushLogo from '@/lib/ayushportal.jpg';

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/about', label: 'Company' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/news', label: 'News' },
  ];

  const isAdmin = session?.user?.email === 'admin@ayushportal.com';

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-primary-500 group-hover:bg-primary-600 transition">
              <Image
                src={ayushLogo}
                alt="Ayushportal logo"
                fill
                sizes="32px"
                className="object-cover"
                priority
              />
            </div>
            <span className="text-xl font-bold text-secondary-800">Ayushportal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-secondary-700 hover:text-primary-500 font-medium transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side - Language + Admin + Auth */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSelector />

            <Link
              href={isAdmin ? '/admin' : '/admin/login'}
              className="flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition"
            >
              <Shield className="w-4 h-4" />
              <span className="font-medium">Admin</span>
            </Link>

            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-secondary-700 hover:text-primary-500 transition"
                >
                  <User className="w-4 h-4" />
                  <span>{session.user?.name}</span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="px-4 py-2 text-secondary-700 hover:text-primary-500 transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-secondary-700 hover:text-primary-500 transition"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary-100 transition"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-secondary-700" />
            ) : (
              <Menu className="w-6 h-6 text-secondary-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-secondary-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 text-secondary-700 hover:bg-secondary-100 rounded-lg transition"
              >
                {link.label}
              </Link>
            ))}

            <div className="border-t border-secondary-200 pt-3">
              <LanguageSelector />
            </div>

            <Link
              href={isAdmin ? '/admin' : '/admin/login'}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg transition"
            >
              <Shield className="w-4 h-4" />
              <span>Admin</span>
            </Link>

            {session ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-secondary-700 hover:bg-secondary-100 rounded-lg transition"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    signOut({ callbackUrl: '/' });
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-secondary-700 hover:bg-secondary-100 rounded-lg transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-secondary-700 hover:bg-secondary-100 rounded-lg transition"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 bg-primary-500 text-white text-center rounded-lg hover:bg-primary-600 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
