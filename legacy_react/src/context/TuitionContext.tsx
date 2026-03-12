import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Offer = {
  id: string;
  teacherName: string;
  subject: string;
  time: string;
  location: string;
  amount: number;
  curriculum: string;
  description: string;
};

export type Booking = {
  id: string;
  offerId: string;
  parentName: string;
  parentEmail: string;
  status: 'pending' | 'confirmed' | 'rejected';
};

interface TuitionContextType {
  offers: Offer[];
  bookings: Booking[];
  addOffer: (offer: Omit<Offer, 'id'>) => void;
  removeOffer: (id: string) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'status'>) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
}

const initialOffers: Offer[] = [
  {
    id: '1',
    teacherName: 'Sarah Jenkins',
    subject: 'Mathematics',
    time: 'Mon, Wed 4:00 PM - 6:00 PM',
    location: 'Online',
    amount: 40,
    curriculum: 'IGCSE',
    description: 'Experienced math teacher specializing in IGCSE curriculum. I focus on past papers and exam techniques.',
  },
  {
    id: '2',
    teacherName: 'David Chen',
    subject: 'Physics',
    time: 'Weekends 10:00 AM - 1:00 PM',
    location: 'London, UK (In-person)',
    amount: 55,
    curriculum: 'IB Diploma',
    description: 'IB Physics HL/SL tutor. I provide comprehensive notes and practical examples to make physics easy to understand.',
  },
  {
    id: '3',
    teacherName: 'Elena Rodriguez',
    subject: 'Spanish',
    time: 'Flexible',
    location: 'Online',
    amount: 30,
    curriculum: 'All Levels',
    description: 'Native Spanish speaker offering conversational and academic Spanish lessons for all ages.',
  }
];

const TuitionContext = createContext<TuitionContextType | undefined>(undefined);

export const TuitionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const addOffer = (offer: Omit<Offer, 'id'>) => {
    const newOffer: Offer = {
      ...offer,
      id: Math.random().toString(36).substr(2, 9),
    };
    setOffers([...offers, newOffer]);
  };

  const removeOffer = (id: string) => {
    setOffers(offers.filter(o => o.id !== id));
  };

  const addBooking = (booking: Omit<Booking, 'id' | 'status'>) => {
    const newBooking: Booking = {
      ...booking,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
    };
    setBookings([...bookings, newBooking]);
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
  };

  return (
    <TuitionContext.Provider value={{ offers, bookings, addOffer, removeOffer, addBooking, updateBookingStatus }}>
      {children}
    </TuitionContext.Provider>
  );
};

export const useTuition = () => {
  const context = useContext(TuitionContext);
  if (context === undefined) {
    throw new Error('useTuition must be used within a TuitionProvider');
  }
  return context;
};
