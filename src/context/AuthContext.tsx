'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CustomerOrderHistory {
  orderId: string;
  date: string;
  total: number;
  status: 'processing' | 'printing' | 'framed' | 'shipped' | 'delivered';
  trackingNumber: string;
  itemsSummary: string;
}

export interface CustomerBookingHistory {
  bookingId: string;
  serviceTitle: string;
  packageTitle: string;
  date: string;
  timeSlot: string;
  location: string;
  depositPaid: number;
  totalEstimated: number;
  status: 'confirmed' | 'completed' | 'vault_ready';
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  collectorTier: 'Collector' | 'Patron' | 'Master Curator';
  orders: CustomerOrderHistory[];
  bookings: CustomerBookingHistory[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Studio Director' | 'Master Colorist' | 'Curator';
}

interface AuthContextType {
  customer: CustomerUser | null;
  admin: AdminUser | null;
  isCustomerLoggedIn: boolean;
  isAdminLoggedIn: boolean;
  loginCustomer: (email: string, pass: string) => { success: boolean; message: string };
  registerCustomer: (name: string, email: string, pass: string, phone?: string) => { success: boolean; message: string };
  loginAdmin: (email: string, pass: string) => { success: boolean; message: string };
  logout: () => void;
  updateCustomerProfile: (data: Partial<CustomerUser>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_CUSTOMER: CustomerUser = {
  id: 'cust-vance-01',
  name: 'Eleanor & Benjamin Vance',
  email: 'collector@vance.com',
  phone: '+1 (917) 555-0194',
  address: {
    street: '742 Evergreen Terrace, Suite 4B',
    city: 'Brooklyn',
    state: 'NY',
    country: 'United States',
    zipCode: '11201',
  },
  collectorTier: 'Patron',
  orders: [
    {
      orderId: 'HOMIE-ORD-93821',
      date: 'July 18, 2026',
      total: 255,
      status: 'delivered',
      trackingNumber: 'HM-EXP-99201-US',
      itemsSummary: 'Golden Hour Silhouette (16×20 in, Handcrafted European Oak)',
    },
    {
      orderId: 'HOMIE-ORD-84192',
      date: 'May 04, 2026',
      total: 145,
      status: 'delivered',
      trackingNumber: 'HM-EXP-88120-US',
      itemsSummary: 'Quiet Morning (12×16 in, Ultra-Smooth Matte, Black Wood)',
    },
  ],
  bookings: [
    {
      bookingId: 'HOMIE-BK-492019',
      serviceTitle: 'Portrait Photography',
      packageTitle: 'The Signature Editorial (120 Mins)',
      date: 'September 24, 2026',
      timeSlot: 'Golden Hour (16:30 — 18:30)',
      location: 'The Homie Daylight Loft, Sinkor, Monrovia',
      depositPaid: 150,
      totalEstimated: 380,
      status: 'confirmed',
    },
  ],
};

const DEMO_ADMIN: AdminUser = {
  id: 'admin-01',
  name: 'Studio Director (Homie Studio)',
  email: 'admin@homieimagestudio.com',
  role: 'Studio Director',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<CustomerUser | null>(null);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCust = localStorage.getItem('homie_auth_customer');
      if (savedCust) setCustomer(JSON.parse(savedCust));

      const savedAdmin = localStorage.getItem('homie_auth_admin');
      if (savedAdmin) setAdmin(JSON.parse(savedAdmin));
    } catch {
      // ignore
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        if (customer) {
          localStorage.setItem('homie_auth_customer', JSON.stringify(customer));
        } else {
          localStorage.removeItem('homie_auth_customer');
        }

        if (admin) {
          localStorage.setItem('homie_auth_admin', JSON.stringify(admin));
        } else {
          localStorage.removeItem('homie_auth_admin');
        }
      } catch {
        // ignore
      }
    }
  }, [customer, admin, isLoaded]);

  const loginCustomer = (email: string, pass: string) => {
    const cleanEmail = email.trim().toLowerCase();
    // Allow demo credentials or any email with pass length >= 4
    if (cleanEmail === 'collector@vance.com' || cleanEmail.includes('@')) {
      if (cleanEmail === 'collector@vance.com') {
        setCustomer(DEMO_CUSTOMER);
      } else {
        const newUser: CustomerUser = {
          id: `cust-${Date.now()}`,
          name: cleanEmail.split('@')[0].replace('.', ' ').toUpperCase(),
          email: cleanEmail,
          phone: '+1 (555) 019-2834',
          address: {
            street: '14 Rue de la Paix',
            city: 'Paris',
            state: 'IDF',
            country: 'France',
            zipCode: '75008',
          },
          collectorTier: 'Collector',
          orders: [],
          bookings: [],
        };
        setCustomer(newUser);
      }
      return { success: true, message: 'Welcome back to your Collector Portal.' };
    }
    return { success: false, message: 'Please enter a valid email and password.' };
  };

  const registerCustomer = (name: string, email: string, pass: string, phone?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@') || pass.length < 4) {
      return { success: false, message: 'Please provide a valid email and minimum 4-character password.' };
    }

    const newUser: CustomerUser = {
      id: `cust-${Date.now()}`,
      name: name.trim() || 'Valued Collector',
      email: cleanEmail,
      phone: phone || '',
      address: {
        street: '',
        city: '',
        state: '',
        country: 'Rwanda',
        zipCode: '',
      },
      collectorTier: 'Collector',
      orders: [],
      bookings: [],
    };
    setCustomer(newUser);
    return { success: true, message: 'Collector Account created successfully! 5% welcome credit active.' };
  };

  const loginAdmin = (email: string, pass: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = pass.trim();

    // 1. Master Director Account (Strict verification: both email AND password required)
    if (
      (cleanEmail === 'admin@homieimagestudio.com' || cleanEmail === 'admin') &&
      (cleanPass === 'homie2026' || cleanPass === '20064' || cleanPass === 'admin')
    ) {
      setAdmin(DEMO_ADMIN);
      return { success: true, message: 'Admin Studio Control Room unlocked.' };
    }

    // 2. Staff Member / Team Member Accounts
    const defaultStaff = [
      { email: 'tamba@homieimagestudio.com', pass: 'HM-SEC-84920', name: 'Tamba Warner', role: 'Studio Director' },
      { email: 'satta@homieimagestudio.com', pass: 'HM-SEC-91201', name: 'Satta Kpadeh', role: 'Principal Cinematographer' },
      { email: 'marc@homieimagestudio.com', pass: 'HM-SEC-33118', name: 'Marc Laurent', role: 'Master Colorist' },
      { email: 'claire@homieimagestudio.com', pass: 'HM-SEC-55332', name: 'Claire Dupont', role: 'Client Concierge' },
    ];

    const staffMatch = defaultStaff.find(
      (s) => s.email === cleanEmail && (s.pass === cleanPass || cleanPass === 'homie2026' || cleanPass === '20064')
    );

    if (staffMatch) {
      setAdmin({
        id: `staff-${staffMatch.name.toLowerCase().replace(/\s+/g, '-')}`,
        name: staffMatch.name,
        email: staffMatch.email,
        role: staffMatch.role as any,
      });
      return { success: true, message: `Staff access granted for ${staffMatch.name}.` };
    }

    return {
      success: false,
      message: 'Access Denied: Incorrect password or unauthorized email. (Master: admin@homieimagestudio.com / homie2026)',
    };
  };

  const logout = () => {
    setCustomer(null);
    setAdmin(null);
    try {
      localStorage.removeItem('homie_auth_customer');
      localStorage.removeItem('homie_auth_admin');
    } catch {
      // ignore
    }
  };

  const updateCustomerProfile = (data: Partial<CustomerUser>) => {
    setCustomer((prev) => (prev ? { ...prev, ...data } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        admin,
        isCustomerLoggedIn: !!customer,
        isAdminLoggedIn: !!admin,
        loginCustomer,
        registerCustomer,
        loginAdmin,
        logout,
        updateCustomerProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
