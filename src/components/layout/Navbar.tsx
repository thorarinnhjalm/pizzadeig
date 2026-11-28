'use client';

import { useState } from 'react';
import { Link, usePathname } from '@/i18n/routing';
import { useLocale, useTranslations } from 'next-intl';
import { useAuth } from '@/hooks/useAuth';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Menu, X, User, Pizza, PlusCircle, LogOut } from 'lucide-react';

export function Navbar() {
  const t = useTranslations('Navbar');
  const locale = useLocale() as 'is' | 'en';
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const isIs = locale === 'is';
  
  const adminEmails = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase());
  const isAdmin = user && adminEmails.includes(user.email?.toLowerCase() || '');

  const navLinks = [
    { href: '/uppskriftir', label: isIs ? 'Uppskriftir' : 'Recipes' },
    { href: '/deigreiknivel', label: isIs ? 'Reiknivél' : 'Calculator' },
    { href: '/leidbeiningar', label: isIs ? 'Leiðbeiningar' : 'Guides' },
    { href: '/stadir', label: isIs ? 'Staðir' : 'Restaurants' },
    { href: '/pizzuverd', label: isIs ? 'Pizzuverð' : 'Prices' },
    { href: '/stilar', label: isIs ? 'Stílar' : 'Styles' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-(--color-bg-primary)/95 backdrop-blur-sm border-b border-(--color-border-light)">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="bg-(--color-brand)/10 p-2 rounded-xl group-hover:bg-(--color-brand)/20 transition-colors">
              <Pizza className="w-6 h-6 text-(--color-brand)" />
            </div>
            <span className="font-display text-2xl font-bold text-(--color-brand)">Pizzadeig.is</span>
          </Link>

          {/* Desktop: Centered nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-(--color-brand)'
                      : 'text-(--color-text-secondary) hover:text-(--color-text-primary)'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop: Right actions */}
          <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            {user && (
              <Link href="/uppskriftir/ny" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-(--color-brand) text-white text-sm font-bold rounded-full hover:bg-(--color-brand)/90 shadow-sm hover:shadow-md transition-all">
                <PlusCircle className="w-4 h-4" />
                {isIs ? 'Ný uppskrift' : 'New recipe'}
              </Link>
            )}
            {user ? (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link href="/admin" className="text-[10px] font-bold tracking-widest uppercase text-red-600 bg-red-50/80 px-2 py-1 rounded-md border border-red-100 hover:bg-red-100 transition-colors">Admin</Link>
                )}
                <Link href={`/notandi/${user.uid}`} className="w-8 h-8 rounded-full overflow-hidden border-2 border-(--color-brand)/20 hover:border-(--color-brand) transition-all flex items-center justify-center bg-background">
                  {user.photoURL ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-4 h-4 text-(--color-brand)" />
                  )}
                </Link>
                <button
                  onClick={async () => {
                    await logout();
                    window.location.href = '/';
                  }}
                  className="w-8 h-8 rounded-full bg-(--color-bg-tertiary) hover:bg-red-50 text-(--color-text-secondary) hover:text-red-500 transition-colors flex items-center justify-center border border-(--color-border-light)"
                  title={isIs ? 'Útskrá' : 'Log out'}
                >
                  <LogOut className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            ) : (
              <Link href="/notandi/login" className="p-2 text-(--color-text-secondary) hover:text-(--color-text-primary) transition-colors">
                <User className="w-5 h-5" />
              </Link>
            )}
          </div>

          {/* Mobile: hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-(--color-text-primary) p-2 rounded-lg transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <nav className="absolute top-16 left-0 right-0 bg-background border-b border-(--color-border) shadow-lg">
            <div className="p-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-(--color-brand)/10 text-(--color-brand)'
                        : 'text-(--color-text-primary) hover:bg-(--color-bg-secondary)'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="p-4 border-t border-(--color-border-light) flex flex-col gap-3">
              {user ? (
                <>
                  <Link
                    href="/uppskriftir/ny"
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 h-11 bg-(--color-brand)/10 text-(--color-brand) font-semibold rounded-full border border-(--color-brand)/20"
                  >
                    <PlusCircle className="w-4 h-4" />
                    {isIs ? 'Ný uppskrift' : 'New recipe'}
                  </Link>
                  <Link
                    href={`/notandi/${user.uid}`}
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 h-11 bg-(--color-brand) text-white font-semibold rounded-full"
                  >
                    {user.photoURL ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={user.photoURL} alt="Profile" className="w-5 h-5 rounded-full" />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                    {isIs ? 'Minn Aðgangur' : 'My Profile'}
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="w-full inline-flex items-center justify-center gap-2 h-11 bg-red-600 text-white font-semibold rounded-full"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={async () => {
                      await logout();
                      setMobileOpen(false);
                      window.location.href = '/';
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 h-11 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-full mt-2"
                  >
                    {isIs ? 'Útskrá / Log out' : 'Log out'}
                  </button>
                </>
              ) : (
                <Link
                  href="/notandi/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 h-11 bg-(--color-brand) text-white font-semibold rounded-full"
                >
                  <User className="w-4 h-4" />
                  {t('login')}
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
