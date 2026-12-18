'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import useUserProfile from '@/hooks/useUserProfile';
import UserMenuDropdown from './UserMenuDropdown';
import LanguageToggle from './LanguageToggle';
import { User, BarChart3, Home, Package } from 'lucide-react';

export default function Header() {
  const { isAuthenticated, signOut } = useAuth();
  const { t } = useLanguage();
  const { displayName } = useUserProfile();
  const pathname = usePathname();

  const navigationItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Analysis', href: '/workout-analyzer', icon: BarChart3 },
    { name: 'Equipment', href: '/equipment-browser', icon: Package },
  ];

  const authenticatedItems = [
    { name: 'Profile', href: '/profile', icon: User },
  ];

  const isPortugueseHome = pathname === '/pt-br' || pathname === '/pt-br/';
  const isHomePage = pathname === '/' || isPortugueseHome;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b ${isHomePage ? "bg-[#f7e3d7]/95 border-[#e7c7b7]" : "bg-black/90 border-gray-800"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-8 min-w-0 flex-1">
            <Link href={isPortugueseHome ? "/pt-br/" : "/"} className={`text-lg sm:text-xl font-bold transition-colors shrink-0 ${isHomePage ? "text-[#2e1b20] hover:text-[#a54530]" : "text-white hover:text-gray-300"}`}>
              Cadence180
            </Link>

            {/* Navigation Menu — hidden on home page */}
            {!isHomePage && (
              <nav className="hidden lg:flex items-center gap-4 min-w-0">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-gray-800 text-white'
                          : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.name}
                    </Link>
                  );
                })}

                {isAuthenticated && authenticatedItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-blue-900/50 text-blue-400 border border-blue-800'
                          : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            )}
          </div>

          {/* Right side — auth hidden on home page, language toggle always visible */}
          <div className="flex items-center gap-2 shrink-0 min-w-0">
            {!isHomePage && (
              isAuthenticated ? (
                <div className="flex items-center gap-2 min-w-0">
                  <Link
                    href="/profile"
                    className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors shrink-0"
                  >
                    <div className="w-7 h-7 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="hidden 2xl:inline text-xs">{displayName}</span>
                  </Link>
                  <button
                    onClick={signOut}
                    className="text-xs text-gray-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {t('nav_sign_out')}
                  </button>
                </div>
              ) : (
                <UserMenuDropdown className="shrink-0" />
              )
            )}
            <LanguageToggle className="shrink-0" light={isHomePage} />
          </div>
        </div>

        {/* Mobile Navigation — hidden on home page */}
        {!isHomePage && (
          <div className="md:hidden border-t border-gray-800">
            <nav className="flex items-center justify-center py-2 gap-6">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex flex-col items-center gap-1 px-2 py-1 rounded-md text-xs transition-colors ${
                      isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}

              {isAuthenticated && authenticatedItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex flex-col items-center gap-1 px-2 py-1 rounded-md text-xs transition-colors ${
                      isActive ? 'text-blue-400' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}