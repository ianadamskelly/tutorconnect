import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import { Head } from '@inertiajs/react';
import { Users, Target, Award } from 'lucide-react';

export default function About() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Head title="About Us" />
            <Navbar />

            <main className="flex-grow">
                {/* Hero Section */}
                <div className="bg-brand text-white py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Empowering Education Everywhere</h1>
                        <p className="text-xl max-w-2xl mx-auto opacity-90">
                            We believe that every child deserves personalized, high-quality educational support.
                        </p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-brand pl-4">Our Story</h2>
                            <p className="text-gray-600 mb-4 text-lg">
                                Founded with a vision to bridge the gap between talented teachers and students in need, Tutor Connect has grown into a community of passionate educators and dedicated parents.
                            </p>
                            <p className="text-gray-600 mb-4 text-lg">
                                We've simplified the process of finding specialized tuition, making it accessible, secure, and effective for everyone involved.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-8">
                            <div className="bg-white p-6 rounded-xl shadow-md flex gap-4">
                                <div className="bg-orange-100 p-3 rounded-lg">
                                    <Target className="h-6 w-6 text-brand" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Our Mission</h3>
                                    <p className="text-gray-500 text-sm">To provide a platform where quality education meets convenience and security.</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-md flex gap-4">
                                <div className="bg-orange-100 p-3 rounded-lg">
                                    <Users className="h-6 w-6 text-brand" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Our Community</h3>
                                    <p className="text-gray-500 text-sm">Thousands of teachers and students interacting daily to achieve academic goals.</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-md flex gap-4">
                                <div className="bg-orange-100 p-3 rounded-lg">
                                    <Award className="h-6 w-6 text-brand" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Excellence</h3>
                                    <p className="text-gray-500 text-sm">We maintain high standards through verification and feedback systems.</p>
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
