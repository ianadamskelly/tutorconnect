import React, { useState } from 'react';
import { useTuition, Offer } from '../context/TuitionContext';
import { Search, MapPin, Clock, BookOpen, DollarSign, User } from 'lucide-react';

export const ParentMarketplace: React.FC = () => {
  const { offers, addBooking } = useTuition();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  
  const [bookingForm, setBookingForm] = useState({
    parentName: '',
    parentEmail: ''
  });

  const filteredOffers = offers.filter(offer => 
    offer.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    offer.curriculum.toLowerCase().includes(searchTerm.toLowerCase()) ||
    offer.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOffer) {
      addBooking({
        offerId: selectedOffer.id,
        parentName: bookingForm.parentName,
        parentEmail: bookingForm.parentEmail
      });
      setSelectedOffer(null);
      setBookingForm({ parentName: '', parentEmail: '' });
      alert('Booking request sent successfully!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Find a Tutor</h2>
        <p className="mt-2 text-lg text-gray-500">Browse available tuition offers from expert teachers.</p>
      </div>

      {/* Search Bar */}
      <div className="mb-8 max-w-xl">
        <div className="mt-1 relative rounded-md shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-3 border"
            placeholder="Search by subject, curriculum, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredOffers.map((offer) => (
          <div key={offer.id} className="bg-white overflow-hidden shadow rounded-lg border border-gray-200 flex flex-col">
            <div className="px-4 py-5 sm:p-6 flex-grow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">{offer.subject}</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  {offer.curriculum}
                </span>
              </div>
              
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <User className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                {offer.teacherName}
              </div>
              
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <MapPin className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                {offer.location}
              </div>
              
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Clock className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                {offer.time}
              </div>
              
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <DollarSign className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                <span className="font-semibold text-gray-900">${offer.amount}</span> / hour
              </div>
              
              <p className="text-sm text-gray-600 line-clamp-3">{offer.description}</p>
            </div>
            
            <div className="bg-gray-50 px-4 py-4 sm:px-6 border-t border-gray-200">
              <button
                onClick={() => setSelectedOffer(offer)}
                className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Book Session
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredOffers.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No offers found</h3>
          <p className="mt-1 text-sm text-gray-500">Try adjusting your search terms.</p>
        </div>
      )}

      {/* Booking Modal */}
      {selectedOffer && (
        <div className="fixed z-50 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setSelectedOffer(null)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div>
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    Book {selectedOffer.subject} with {selectedOffer.teacherName}
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Fill out your details below to send a booking request to the teacher.
                    </p>
                  </div>
                </div>
              </div>
              <form onSubmit={handleBook} className="mt-5 sm:mt-6 space-y-4">
                <div>
                  <label htmlFor="parentName" className="block text-sm font-medium text-gray-700">Your Name</label>
                  <input
                    type="text"
                    id="parentName"
                    required
                    value={bookingForm.parentName}
                    onChange={e => setBookingForm({...bookingForm, parentName: e.target.value})}
                    className="mt-1 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                  />
                </div>
                <div>
                  <label htmlFor="parentEmail" className="block text-sm font-medium text-gray-700">Your Email</label>
                  <input
                    type="email"
                    id="parentEmail"
                    required
                    value={bookingForm.parentEmail}
                    onChange={e => setBookingForm({...bookingForm, parentEmail: e.target.value})}
                    className="mt-1 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                  />
                </div>
                <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                  <button
                    type="submit"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:col-start-2 sm:text-sm"
                  >
                    Send Request
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedOffer(null)}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:col-start-1 sm:text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
