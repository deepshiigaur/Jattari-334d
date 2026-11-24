import { type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import { CursorGlow } from './CursorGlow';

export function Layout({ children }: { children: ReactNode }) {
  useLocation();

  return (
    <>
      <ScrollToTop />
      <CursorGlow />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
