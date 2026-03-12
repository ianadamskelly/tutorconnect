import React, { useState } from 'react';
import { Search, MapPin, BookOpen, GraduationCap, DollarSign, Filter, Star, Clock, Send } from 'lucide-react';
import { router, usePage, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

interface Offer {
  id: string;
  teacherName: string;
  subject: string;
  time: string;
  location: string;
  amount: number;
  curriculum: string;
  description: string;
}

interface Booking {
  id: string;
  offerId: string;
  parentName: string;
  status: 'pending' | 'confirmed' | 'rejected';
}

interface PageProps {
  initialOffers: Offer[];
  initialBookings: Booking[];
}

export default function ParentMarketplace({ initialOffers, initialBookings }: PageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const subjects = [...new Set(initialOffers.map(o => o.subject))];

  const filteredOffers = initialOffers.filter(offer =>
    (offer.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.teacherName.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (selectedSubject === '' || offer.subject === selectedSubject)
  );

  const requestBooking = (offerId: string) => {
    router.post('/bookings', { offerId });
  };

  const getBookingStatus = (offerId: string) => {
    const booking = initialBookings.find(b => b.offerId === offerId);
    return booking ? booking.status : null;
  };

  return (
    <AuthenticatedLayout
      header={<h2 className="font-black text-2xl text-gray-900 tracking-tight">Marketplace</h2>}
    >
      <Head title="Find Tutors" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Search and Filters */}
        <div className="bg-white rounded-[40px] shadow-2xl shadow-gray-200/50 p-8 sm:p-12 mb-16 border border-gray-100 flex flex-col lg:flex-row gap-8 items-end">
          <div className="flex-grow w-full">
            <label className="block text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Search Tutors or Subjects</label>
            <div className="relative group">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-brand transition-colors h-6 w-6" />
              <input
                type="text"
                placeholder="Who are you looking for?"
                className="w-full pl-16 pr-6 py-5 bg-gray-50 border-transparent focus:bg-white focus:ring-brand focus:border-brand rounded-2xl transition-all border shadow-inner text-lg font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="w-full lg:w-72">
            <label className="block text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Filter by Subject</label>
            <div className="relative">
              <Filter className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
              <select
                className="w-full pl-14 pr-10 py-5 bg-gray-50 border-transparent focus:bg-white focus:ring-brand focus:border-brand rounded-2xl appearance-none transition-all border shadow-inner text-lg font-bold"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                <option value="">All Subjects</option>
                {subjects.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredOffers.map(offer => {
            const status = getBookingStatus(offer.id);
            return (
              <div key={offer.id} className="bg-white rounded-[48px] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col group overflow-hidden">
                <div className="p-8 sm:p-10 flex-grow">
                  <div className="flex justify-between items-start mb-8">
                    <div className="h-16 w-16 rounded-[24px] bg-brand text-white flex items-center justify-center shadow-2xl shadow-orange-200 group-hover:rotate-12 transition-transform duration-500">
                      <GraduationCap className="h-8 w-8" />
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Hourly Rate</p>
                      <p className="text-3xl font-black text-gray-900">${offer.amount}</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-gray-900 mb-2 group-hover:text-brand transition-colors tracking-tight">{offer.subject}</h3>
                  <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-6">{offer.curriculum}</p>

                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-3 text-gray-500 font-medium">
                      <div className="h-8 w-8 rounded-xl bg-gray-50 flex items-center justify-center">
                        <GraduationCap className="h-4 w-4 text-brand" />
                      </div>
                      <span className="text-sm">Tutor: <span className="font-bold text-gray-900">{offer.teacherName}</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500 font-medium">
                      <div className="h-8 w-8 rounded-xl bg-gray-50 flex items-center justify-center">
                        <Clock className="h-4 w-4 text-brand" />
                      </div>
                      <span className="text-sm">{offer.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500 font-medium">
                      <div className="h-8 w-8 rounded-xl bg-gray-50 flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-brand" />
                      </div>
                      <span className="text-sm">{offer.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed mb-8 italic border-l-2 border-orange-100 pl-4">
                    "{offer.description}"
                  </p>
                </div>

                <div className="px-8 pb-10 mt-auto">
                  {status ? (
                    <div className={`w-full py-5 rounded-3xl flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest border-2 ${status === 'pending' ? 'bg-orange-50 text-brand border-orange-100' :
                        status === 'confirmed' ? 'bg-green-50 text-green-700 border-green-100' :
                          'bg-red-50 text-red-700 border-red-100'
                      }`}>
                      {status === 'pending' && <Clock className="h-4 w-4 animate-pulse" />}
                      {status === 'confirmed' && <Star className="h-4 w-4 fill-current" />}
                      Booking {status}
                    </div>
                  ) : (
                    <button
                      onClick={() => requestBooking(offer.id)}
                      className="w-full bg-gray-900 text-white py-6 rounded-[28px] font-black text-sm uppercase tracking-widest hover:bg-brand transition-all flex items-center justify-center gap-3 shadow-xl hover:translate-y-[-4px] active:scale-95"
                    >
                      <Send className="h-4 w-4" />
                      Book Free Session
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredOffers.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[60px] border-2 border-dashed border-gray-100">
            <Search className="h-20 w-20 text-gray-200 mx-auto mb-6" />
            <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">No teachers found</h3>
            <p className="text-gray-400 font-medium text-lg">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
