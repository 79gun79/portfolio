import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, ChevronRight, LogOut } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../hooks/useAuth';
import { loginWithGooglePopup, logout } from '../services/auth';

export function Navigation() {
  const DEFAULT_PROFILE_SRC = '/icon/profile-placeholder.svg';
  const { user } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const handleProfileImgError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>,
  ) => {
    const img = e.currentTarget;
    if (img.src.endsWith(DEFAULT_PROFILE_SRC)) return;
    img.onerror = null;
    img.src = DEFAULT_PROFILE_SRC;
  };

  const handleLoginPopup = async () => {
    if (isLoggingIn) return;
    setIsLoggingIn(true);

    try {
      await loginWithGooglePopup();
    } catch (e) {
      console.error(e);
      alert('팝업 로그인 실패');
    } finally {
      setIsMobileMenuOpen(false);
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const compute = () => {
      setIsScrolled((window.scrollY || 0) > 20);
    };

    compute();
    window.addEventListener('scroll', compute, { passive: true });
    return () => {
      window.removeEventListener('scroll', compute);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setIsProfileMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsProfileMenuOpen(false);
    };

    if (isProfileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isProfileMenuOpen]);

  const navItems = [
    { label: 'About Me', href: '#about' },
    { label: 'Career', href: '#career' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const scrollToSection = () => {
      const element = document.querySelector(href);
      if (!element) return;

      const navHeight = navRef.current?.getBoundingClientRect().height ?? 0;

      // On mobile, give a bit of extra offset so the previous section doesn't
      // peek through under the translucent nav.
      const offset = Math.max(0, navHeight);

      const elementPosition =
        element.getBoundingClientRect().top + (window.scrollY || 0);
      const offsetPosition = Math.max(0, elementPosition - offset);

      window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    };

    // Let state/layout settle (mobile menu close, body overflow restore) before
    // reading positions.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToSection();
      });
    });
  };

  return (
    <>
      <nav
        ref={navRef}
        className={twMerge(
          'fixed top-0 right-0 left-0 z-50 bg-green-800 text-white transition-shadow duration-300',
          isScrolled && 'shadow-lg shadow-green-950/20',
        )}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid h-14 grid-cols-[1fr_auto] items-center gap-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setIsMobileMenuOpen(false);
              }}
              aria-label="맨 위로 이동"
              className="flex min-w-0 items-center gap-2 text-white"
            >
              <img
                src="/icon/logo_white_none.png"
                alt="상단 배치 로고"
                className="h-6 w-auto shrink-0 object-contain"
              />
              <span className="truncate text-sm font-semibold tracking-wide sm:text-base">
                Portfolio
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none active:scale-[0.98]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2">
              {!user ? (
                <button
                  onClick={handleLoginPopup}
                  disabled={isLoggingIn}
                  type="button"
                  className="hidden cursor-pointer rounded-md px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none disabled:opacity-60 lg:block"
                >
                  로그인
                </button>
              ) : (
                <div className="relative hidden lg:block" ref={profileMenuRef}>
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center gap-2 rounded-md px-2 py-1 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                    aria-label={`${user.displayName ?? '사용자'} 계정 메뉴`}
                    aria-expanded={isProfileMenuOpen}
                    aria-haspopup="menu"
                  >
                    <img
                      src={user.photoURL ? user.photoURL : DEFAULT_PROFILE_SRC}
                      alt="프로필"
                      className="h-8 w-8 rounded-full object-cover"
                      onError={handleProfileImgError}
                    />
                    <span className="max-w-28 truncate">
                      {user.displayName}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                  </button>

                  <AnimatePresence>
                    {isProfileMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        role="menu"
                        aria-label="계정 메뉴"
                        className="absolute top-full right-0 z-50 mt-1 w-52 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-slate-200 bg-white p-1 text-slate-900 shadow-lg"
                      >
                        <div className="flex min-w-0 flex-col gap-0.5 px-3 py-2">
                          <span className="truncate text-sm font-medium text-slate-900">
                            {user.displayName}
                          </span>
                          {user.email && (
                            <span className="truncate text-xs text-slate-500">
                              {user.email}
                            </span>
                          )}
                        </div>

                        <div className="-mx-1 my-1 h-px bg-slate-200" />
                        <button
                          onClick={handleLogout}
                          role="menuitem"
                          className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm text-red-600 transition-colors hover:bg-red-50 focus-visible:bg-red-50 focus-visible:outline-none"
                        >
                          <LogOut
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                          />
                          로그아웃
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none lg:hidden"
                aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Slide-in Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-72 max-w-[calc(100vw-2rem)] flex-col bg-white shadow-2xl lg:hidden"
            >
              {/* Menu Header */}
              <div className="flex h-14 shrink-0 items-center justify-between bg-green-800 px-4 text-white">
                <span className="truncate text-sm font-semibold tracking-wide">
                  Gun's Portfolio
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                  aria-label="메뉴 닫기"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Menu Content */}
              <div className="min-h-0 flex-1 overflow-y-auto">
                <nav className="space-y-0.5 px-3 py-3" aria-label="섹션 메뉴">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="group flex min-h-11 items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-green-50 focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:outline-none active:scale-[0.98]"
                    >
                      <span className="text-sm font-medium text-slate-900 transition-colors group-hover:text-green-800">
                        {item.label}
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-green-800" />
                    </a>
                  ))}
                </nav>

                <div className="border-t border-slate-200 px-3 py-3">
                  {!user ? (
                    <button
                      onClick={handleLoginPopup}
                      disabled={isLoggingIn}
                      type="button"
                      className="flex min-h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-green-800 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700 focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60"
                    >
                      로그인
                    </button>
                  ) : (
                    <div>
                      <div className="flex min-w-0 items-center gap-2.5 px-3 py-2">
                        <img
                          src={user.photoURL || DEFAULT_PROFILE_SRC}
                          alt=""
                          className="h-9 w-9 shrink-0 rounded-full object-cover"
                          onError={handleProfileImgError}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900">
                            {user.displayName}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="mt-1 flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50 focus-visible:bg-red-50 focus-visible:outline-none"
                      >
                        <LogOut className="h-4 w-4" />
                        로그아웃
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <p className="shrink-0 border-t border-slate-100 px-4 py-3 text-xs text-slate-400">
                © 2026 Jaegeon Lee
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
