import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-safety focus:px-4 focus:py-2 focus:font-bold focus:text-navy-900"
      >
        Skip to content
      </a>

      <Header />

      {/*
        key forces remount on route change → .page-originate replays.
        Every page reveals radially from one focal point (50% 16%).
      */}
      <main
        id="main"
        key={`${pathname}${search}`}
        className="page-originate flex-1"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}