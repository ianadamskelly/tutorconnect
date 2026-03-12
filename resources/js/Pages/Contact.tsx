import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import { Head } from '@inertiajs/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Head title="Contact Us" />
            <Navbar />

            <main className="flex-grow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Get in Touch</h1>
                        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                            Have questions or need assistance? Our team is here to help you get the best out of Tutor Connect.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                        <input type="text" className="w-full rounded-lg border-gray-300 focus:border-brand focus:ring-brand shadow-sm transition-all p-3 border" placeholder="Your Name" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                        <input type="email" className="w-full rounded-lg border-gray-300 focus:border-brand focus:ring-brand shadow-sm transition-all p-3 border" placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                                    <input type="text" className="w-full rounded-lg border-gray-300 focus:border-brand focus:ring-brand shadow-sm transition-all p-3 border" placeholder="How can we help?" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea rows={4} className="w-full rounded-lg border-gray-300 focus:border-brand focus:ring-brand shadow-sm transition-all p-3 border" placeholder="Write your message here..."></textarea>
                                </div>
                                <button type="button" className="w-full flex items-center justify-center gap-2 bg-brand text-white py-4 rounded-lg font-bold hover:bg-brand-dark transition-all transform hover:scale-[1.02]">
                                    <Send className="h-5 w-5" />
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="flex flex-col justify-center space-y-8">
                            <div className="flex gap-6 items-start">
                                <div className="bg-brand bg-opacity-10 p-4 rounded-2xl">
                                    <Mail className="h-8 w-8 text-brand" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">Email Us</h3>
                                    <p className="text-gray-500">support@tutorconnect.com</p>
                                    <p className="text-gray-500">info@tutorconnect.com</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="bg-brand bg-opacity-10 p-4 rounded-2xl">
                                    <Phone className="h-8 w-8 text-brand" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">Call Us</h3>
                                    <p className="text-gray-500">+1 (234) 567-890</p>
                                    <p className="text-gray-500">Mon - Fri, 9am - 6pm</p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start">
                                <div className="bg-brand bg-opacity-10 p-4 rounded-2xl">
                                    <MapPin className="h-8 w-8 text-brand" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">Visit Us</h3>
                                    <p className="text-gray-500">123 Education Ave, Suite 100</p>
                                    <p className="text-gray-500">Learning City, LC 12345</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
