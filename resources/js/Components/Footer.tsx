import { Link } from '@inertiajs/react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Column 1: About */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-brand">About Tutor Connect</h3>
                        <p className="text-gray-400 leading-relaxed">
                            Tutor Connect is a premier peer-to-peer marketplace connecting passion and knowledge. We help parents find the perfect educational support for their children through our network of expert teachers.
                        </p>
                    </div>

                    {/* Column 2: Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-brand">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-brand transition-colors">Home</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-brand transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-brand transition-colors">Contact</Link></li>
                            <li><Link href="/marketplace" className="text-gray-400 hover:text-brand transition-colors">Browse Tutors</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact & Socials */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-brand">Contact Details</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-400">
                                <Mail className="h-5 w-5 text-brand" />
                                <span>support@kuzakizazi.com</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <Phone className="h-5 w-5 text-brand" />
                                <span>+254 (745) 357-116</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <MapPin className="h-5 w-5 text-brand" />
                                <span>Moi Avenue, Nairobi, Kenya</span>
                            </li>
                        </ul>
                        <div className="mt-6 flex gap-4">
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand transition-colors text-gray-400 hover:text-white">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand transition-colors text-gray-400 hover:text-white">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand transition-colors text-gray-400 hover:text-white">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand transition-colors text-gray-400 hover:text-white">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Part */}
                <div className="mt-12 pt-8 border-t border-gray-800 text-center">
                    <p className="text-lg text-gray-400 mb-2">Tutor Connect 1.0</p>
                    <p className="text-sm text-gray-500">
                        &copy; 2018 - {currentYear} <a href="https://kuzakizazi.com" className="underline hover:text-brand">Kuza Kizazi Kreative</a> All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
