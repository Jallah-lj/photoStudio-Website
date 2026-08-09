'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { WishlistDrawer } from '@/components/ui/WishlistDrawer';
import { SearchModal } from '@/components/ui/SearchModal';
import { CustomCursor } from '@/components/ui/CustomCursor';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Hide public header and footer completely when in the admin console
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <>
      {/* Desktop Luxury Follower Cursor & Scroll Motion */}
      <CustomCursor />

      {/* Universal Sticky Header (Hidden on Admin Routes) */}
      {!isAdminRoute && (
        <Header onOpenSearch={() => setSearchModalOpen(true)} />
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full">{children}</main>

      {/* Oversized Studio Footer (Hidden on Admin Routes) */}
      {!isAdminRoute && <Footer />}

      {/* Universal Drawers & Modals (Only on public routes) */}
      {!isAdminRoute && (
        <>
          <CartDrawer />
          <WishlistDrawer />
          <SearchModal
            isOpen={searchModalOpen}
            onClose={() => setSearchModalOpen(false)}
          />
        </>
      )}
    </>
  );
}
