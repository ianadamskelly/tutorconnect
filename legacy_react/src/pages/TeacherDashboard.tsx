import React, { useState } from 'react';
import { useTuition } from '../context/TuitionContext';
import { PlusCircle, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const { offers, bookings, addOffer, removeOffer, updateBookingStatus } = useTuition();
  const [isAdding, setIsAdding] = useState(false);
  
  // For demo purposes, we assume the teacher is "Sarah Jenkins"
  const currentTeacherName = "Sarah Jenkins";
  
  const myOffers = offers.filter(o => o.teacherName === currentTeacherName);
  const myBookings = bookings.filter(b => myOffers.some(o => o.id === b.offerId));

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
    addOffer({
      teacherName: currentTeacherName,
      subject: formData.subject,
      time: formData.time,
      location: formData.location,
      amount: Number(formData.amount),
      curriculum: formData.curriculum,
      description: formData.description
    });
    setIsAdding(false);
    setFormData({ subject: '', time: '', location: '', amount: '', curriculum: '', description: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Teacher Dashboard
          </h2>
          <p className="mt-1 text-sm text-gray-500">Welcome back, {currentTeacherName}</p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <PlusCircle className="-ml-1 mr-2 h-5 w-5" />
            {isAdding ? 'Cancel' : 'Create New Offer'}
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-white shadow sm:rounded-lg mb-8">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Create a New Tuition Offer</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                <div className="sm:col-span-3">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                  <div className="mt-1">
                    <input type="text" id="subject" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border" />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="curriculum" className="block text-sm font-medium text-gray-700">Curriculum</label>
                  <div className="mt-1">
                    <input type="text" id="curriculum" required value={formData.curriculum} onChange={e => setFormData({...formData, curriculum: e.target.value})} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border" placeholder="e.g. IGCSE, IB, National" />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Hourly Rate ($)</label>
                  <div className="mt-1">
                    <input type="number" id="amount" required min="1" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border" />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time / Availability</label>
                  <div className="mt-1">
                    <input type="text" id="time" required value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border" placeholder="e.g. Weekends 10AM-12PM" />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                  <div className="mt-1">
                    <input type="text" id="location" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border" placeholder="e.g. Online, New York" />
                  </div>
                </div>

                <div className="sm:col-span-6">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                  <div className="mt-1">
                    <textarea id="description" rows={3} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border border-gray-300 rounded-md p-2" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  Save Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* My Offers */}
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">My Active Offers</h3>
          {myOffers.length === 0 ? (
            <p className="text-gray-500 text-sm bg-white p-4 rounded-lg shadow">You haven't created any offers yet.</p>
          ) : (
            <div className="space-y-4">
              {myOffers.map(offer => (
                <div key={offer.id} className="bg-white shadow overflow-hidden sm:rounded-lg border border-gray-200">
                  <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
                    <div>
                      <h3 className="text-lg leading-6 font-medium text-gray-900">{offer.subject}</h3>
                      <p className="mt-1 max-w-2xl text-sm text-gray-500">{offer.curriculum}</p>
                    </div>
                    <button onClick={() => removeOffer(offer.id)} className="text-red-600 hover:text-red-900 p-1">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                    <dl className="sm:divide-y sm:divide-gray-200">
                      <div className="py-3 sm:py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">Rate</dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">${offer.amount}/hr</dd>
                      </div>
                      <div className="py-3 sm:py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">Time</dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{offer.time}</dd>
                      </div>
                      <div className="py-3 sm:py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">Location</dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{offer.location}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Booking Requests */}
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Booking Requests</h3>
          {myBookings.length === 0 ? (
            <p className="text-gray-500 text-sm bg-white p-4 rounded-lg shadow">No booking requests yet.</p>
          ) : (
            <div className="space-y-4">
              {myBookings.map(booking => {
                const offer = offers.find(o => o.id === booking.offerId);
                return (
                  <div key={booking.id} className="bg-white shadow sm:rounded-lg border border-gray-200 p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-md font-medium text-gray-900">{booking.parentName}</h4>
                        <p className="text-sm text-gray-500">{booking.parentEmail}</p>
                        <p className="text-sm text-indigo-600 mt-1 font-medium">Interested in: {offer?.subject}</p>
                      </div>
                      <div>
                        {booking.status === 'pending' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            <Clock className="w-3 h-3 mr-1" /> Pending
                          </span>
                        )}
                        {booking.status === 'confirmed' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" /> Confirmed
                          </span>
                        )}
                        {booking.status === 'rejected' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            <XCircle className="w-3 h-3 mr-1" /> Rejected
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {booking.status === 'pending' && (
                      <div className="mt-4 flex space-x-3">
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                          className="flex-1 bg-green-50 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-sm font-medium text-green-700 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'rejected')}
                          className="flex-1 bg-red-50 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-sm font-medium text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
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
  );
};
