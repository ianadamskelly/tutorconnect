import React, { useState } from 'react';
import { PlusCircle, Trash2, CheckCircle, XCircle, Clock, Users } from 'lucide-react';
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
  parentEmail: string;
  status: 'pending' | 'confirmed' | 'rejected';
}

interface PageProps {
  initialOffers: Offer[];
  initialBookings: Booking[];
  auth: {
    user: {
      name: string;
    };
  };
}

export default function TeacherDashboard({ initialOffers, initialBookings }: PageProps) {
  const { auth } = usePage<any>().props;
  const currentTeacherName = auth.user?.name || "Teacher";

  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    time: '',
    location: '',
    amount: '',
    curriculum: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.post('/offers', formData, {
      onSuccess: () => {
        setIsAdding(false);
        setFormData({ subject: '', time: '', location: '', amount: '', curriculum: '', description: '' });
      }
    });
  };

  const removeOffer = (id: string) => {
    if (confirm('Are you sure you want to delete this offer?')) {
      router.delete(`/offers/${id}`);
    }
  };

  const updateBookingStatus = (id: string, status: 'confirmed' | 'rejected') => {
    router.patch(`/bookings/${id}`, { status });
  };

  return (
    <AuthenticatedLayout
      header={<h2 className="font-black text-2xl text-gray-900 tracking-tight">Teacher Dashboard</h2>}
    >
      <Head title="Teacher Dashboard" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="md:flex md:items-center md:justify-between mb-12">
          <div className="flex-1 min-w-0">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight sm:truncate mb-2">
              Dashboard Overview
            </h2>
            <p className="text-gray-500 font-medium">Manage your tuition offers and student requests.</p>
          </div>
          <div className="mt-6 flex md:mt-0 md:ml-4">
            <button
              onClick={() => setIsAdding(!isAdding)}
              className="inline-flex items-center px-6 py-3 border border-transparent rounded-2xl shadow-xl shadow-orange-100 text-sm font-black text-white bg-brand hover:bg-brand-dark focus:outline-none transition-all transform hover:scale-105"
            >
              <PlusCircle className="-ml-1 mr-2 h-5 w-5" />
              {isAdding ? 'Cancel Editing' : 'Create New Offer'}
            </button>
          </div>
        </div>

        {isAdding && (
          <div className="bg-white shadow-2xl shadow-gray-200/50 sm:rounded-[32px] mb-12 border border-gray-100 overflow-hidden">
            <div className="px-6 py-8 sm:p-10">
              <h3 className="text-2xl font-black text-gray-900 mb-8 border-l-4 border-brand pl-4">Post a New Offer</h3>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-6">
                  <div className="sm:col-span-3">
                    <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                    <input type="text" id="subject" required value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} className="shadow-sm focus:ring-brand focus:border-brand block w-full sm:text-sm border-gray-200 rounded-2xl p-4 border transition-all" placeholder="e.g. Mathematics, Physics" />
                  </div>

                  <div className="sm:col-span-3">
                    <label htmlFor="curriculum" className="block text-sm font-bold text-gray-700 mb-2">Curriculum</label>
                    <input type="text" id="curriculum" required value={formData.curriculum} onChange={e => setFormData({ ...formData, curriculum: e.target.value })} className="shadow-sm focus:ring-brand focus:border-brand block w-full sm:text-sm border-gray-200 rounded-2xl p-4 border transition-all" placeholder="e.g. IGCSE, IB, National" />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="amount" className="block text-sm font-bold text-gray-700 mb-2">Hourly Rate ($)</label>
                    <input type="number" id="amount" required min="1" value={formData.amount} onChange={e => setFormData({ ...formData, amount: e.target.value })} className="shadow-sm focus:ring-brand focus:border-brand block w-full sm:text-sm border-gray-200 rounded-2xl p-4 border transition-all" />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="time" className="block text-sm font-bold text-gray-700 mb-2">Availability</label>
                    <input type="text" id="time" required value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} className="shadow-sm focus:ring-brand focus:border-brand block w-full sm:text-sm border-gray-200 rounded-2xl p-4 border transition-all" placeholder="e.g. Sat & Sun 10AM" />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="location" className="block text-sm font-bold text-gray-700 mb-2">Location</label>
                    <input type="text" id="location" required value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} className="shadow-sm focus:ring-brand focus:border-brand block w-full sm:text-sm border-gray-200 rounded-2xl p-4 border transition-all" placeholder="e.g. Online / City" />
                  </div>

                  <div className="sm:col-span-6">
                    <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                    <div className="mt-1 flex items-start flex-col gap-4">
                      <textarea id="description" rows={4} required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="shadow-sm focus:ring-brand focus:border-brand block w-full sm:text-sm border border-gray-200 rounded-2xl p-4 transition-all" placeholder="Talk about your experience and teaching style..." />
                      <button
                        type="button"
                        onClick={() => {
                          if (!formData.subject || !formData.curriculum) {
                            alert("Please fill in subject and curriculum first to generate a description.");
                            return;
                          }
                          const prompt = `Subject: ${formData.subject}, Curriculum: ${formData.curriculum}, Location: ${formData.location}, Availability: ${formData.time}, Rate: $${formData.amount}`;
                          fetch('/ai/generate-description', {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                            },
                            body: JSON.stringify({ prompt })
                          })
                            .then(async res => {
                              const data = await res.json();
                              if (data.description) setFormData(f => ({ ...f, description: data.description }));
                            })
                            .catch(e => console.error(e));
                        }}
                        className="inline-flex items-center gap-2 bg-orange-50 text-brand px-6 py-3 rounded-xl text-sm font-black hover:bg-orange-100 transition-colors shadow-sm"
                      >
                        ✨ Auto-Generate with AI
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-6">
                  <button type="submit" className="inline-flex justify-center py-5 px-12 border border-transparent shadow-2xl shadow-orange-100 text-sm font-black rounded-2xl text-white bg-brand hover:bg-brand-dark transition-all transform hover:scale-[1.02]">
                    Publish Offer
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Active Offers */}
          <div>
            <h3 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-brand"></div>
              Active Listings
            </h3>
            {initialOffers.length === 0 ? (
              <div className="bg-white p-16 rounded-[40px] shadow-sm border border-gray-100 text-center grayscale opacity-60">
                <p className="text-gray-400 font-bold">No active listings yet.</p>
              </div>
            ) : (
              <div className="space-y-8">
                {initialOffers.map(offer => (
                  <div key={offer.id} className="bg-white shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden rounded-[40px] border border-gray-100 group">
                    <div className="px-8 py-10">
                      <div className="flex justify-between items-start mb-8">
                        <div>
                          <h3 className="text-3xl font-black text-gray-900 group-hover:text-brand transition-colors mb-2 tracking-tight">{offer.subject}</h3>
                          <div className="inline-block bg-orange-50 px-3 py-1 rounded-lg">
                            <p className="text-[10px] font-black text-brand uppercase tracking-widest">{offer.curriculum}</p>
                          </div>
                        </div>
                        <button onClick={() => removeOffer(offer.id)} className="text-gray-300 hover:text-red-500 p-3 hover:bg-red-50 rounded-2xl transition-all">
                          <Trash2 className="h-7 w-7" />
                        </button>
                      </div>
                      <p className="text-gray-500 font-medium mb-8 leading-relaxed line-clamp-3 italic">
                        "{offer.description}"
                      </p>
                      <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-8">
                        <div className="bg-gray-50 p-5 rounded-3xl">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Rate</p>
                          <p className="text-xl font-black text-gray-900">${offer.amount}<span className="text-xs text-gray-400">/hr</span></p>
                        </div>
                        <div className="bg-gray-50 p-5 rounded-3xl">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Time</p>
                          <p className="text-xs font-bold text-gray-900 truncate">{offer.time}</p>
                        </div>
                        <div className="bg-gray-50 p-5 rounded-3xl">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Location</p>
                          <p className="text-xs font-bold text-gray-900 truncate">{offer.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Booking Requests */}
          <div>
            <h3 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-brand"></div>
              Student Requests
            </h3>
            {initialBookings.length === 0 ? (
              <div className="bg-white p-16 rounded-[40px] shadow-sm border border-gray-100 text-center grayscale opacity-60">
                <p className="text-gray-400 font-bold">No student requests yet.</p>
              </div>
            ) : (
              <div className="space-y-8">
                {initialBookings.map(booking => {
                  const offer = initialOffers.find(o => o.id === booking.offerId);
                  return (
                    <div key={booking.id} className="bg-white shadow-sm hover:shadow-xl transition-all duration-500 rounded-[40px] border border-gray-100 p-8 sm:p-10">
                      <div className="flex justify-between items-start mb-8">
                        <div className="flex gap-6 items-center">
                          <div className="h-16 w-16 rounded-[24px] bg-brand/10 flex items-center justify-center border border-brand/5 shadow-inner">
                            <Users className="h-8 w-8 text-brand" />
                          </div>
                          <div>
                            <h4 className="text-2xl font-black text-gray-900 mb-1">{booking.parentName}</h4>
                            <p className="text-sm font-bold text-gray-400 tracking-tight">{booking.parentEmail}</p>
                          </div>
                        </div>
                        <div>
                          {booking.status === 'pending' && (
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-yellow-100 text-yellow-800 border border-yellow-200">
                              <Clock className="w-3 h-3 mr-1.5" /> Pending
                            </span>
                          )}
                          {booking.status === 'confirmed' && (
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-green-100 text-green-800 border border-green-200">
                              <CheckCircle className="w-3 h-3 mr-1.5" /> Approved
                            </span>
                          )}
                          {booking.status === 'rejected' && (
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-red-100 text-red-800 border border-red-200">
                              <XCircle className="w-3 h-3 mr-1.5" /> Declined
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="bg-gray-50 p-6 rounded-3xl mb-8 flex items-center justify-between">
                        <p className="text-sm font-bold text-gray-500">Interested in Subject</p>
                        <p className="text-lg font-black text-brand uppercase tracking-tight">{offer?.subject || 'Tutorial'}</p>
                      </div>

                      {booking.status === 'pending' && (
                        <div className="flex gap-4">
                          <button
                            onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                            className="flex-1 bg-green-500 rounded-2xl py-5 flex items-center justify-center text-sm font-black text-white hover:bg-green-600 transition-all shadow-xl shadow-green-100 hover:translate-y-[-2px]"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateBookingStatus(booking.id, 'rejected')}
                            className="flex-1 bg-gray-50 rounded-2xl py-5 flex items-center justify-center text-sm font-black text-gray-600 hover:bg-gray-100 transition-all hover:text-red-500"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
