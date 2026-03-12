import React from 'react';
import { Link, Head } from '@inertiajs/react';
import { BookOpen, Users, ArrowRight, Star, Shield, Clock, CheckCircle2, Zap } from 'lucide-react';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Head title="Home - Find the Perfect Tutor" />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-brand text-xs font-black uppercase tracking-widest mb-6 border border-orange-100">
                <Zap className="h-3 w-3 fill-brand" />
                Empowering the next generation
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.1] mb-8">
                Unlock Your <span className="text-brand">Potential</span> with Peer Learning
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl mb-10">
                Connect with expert teachers and peers for personalized tuition. From academic subjects to specialized skills, find the right support at the right time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/marketplace"
                  className="inline-flex items-center justify-center px-8 py-4 bg-brand text-white font-bold rounded-2xl shadow-2xl shadow-orange-200 hover:bg-brand-dark transition-all transform hover:scale-105"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Browse Tutors
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 font-bold rounded-2xl hover:border-brand hover:text-brand transition-all shadow-sm"
                >
                  Become a Teacher
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-12 w-12 rounded-full border-4 border-white overflow-hidden bg-gray-200 shadow-sm">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-brand">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-brand" />)}
                  </div>
                  <p className="text-sm font-bold text-gray-900">Trusted by 5,000+ parents</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mt-16 lg:mt-0 relative"
            >
              <div className="absolute -top-10 -left-10 h-64 w-64 bg-orange-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
              <div className="absolute -bottom-10 -right-10 h-64 w-64 bg-indigo-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  className="w-full object-cover rounded-2xl"
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80"
                  alt="Students studying together"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white p-6 rounded-2xl shadow-2xl hidden md:block">
                <div className="flex items-center gap-4 mb-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                  <span className="font-bold text-gray-900">Verified Tutors</span>
                </div>
                <p className="text-xs text-gray-500">Every teacher undergoes a strict<br />verification process.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Verified Teachers', val: '500+' },
              { label: 'Active Students', val: '2k+' },
              { label: 'Subjects Covered', val: '50+' },
              { label: 'Succesful Sessions', val: '10k+' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-black text-brand mb-1">{s.val}</p>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-black text-brand uppercase tracking-[0.2em] mb-4">The Better Way</h2>
            <p className="text-4xl md:text-5xl font-black tracking-tight text-gray-900">
              Why thousands of parents trust TutorConnect
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Star className="h-10 w-10" />,
                title: 'Expert Teachers',
                desc: 'Handpicked professionals with proven track records in their subjects.',
                color: 'text-orange-500 bg-orange-100'
              },
              {
                icon: <Clock className="h-10 w-10" />,
                title: 'Flexible Timing',
                desc: 'Sessions that fit your life. Weekends, evenings, or late nights.',
                color: 'text-brand bg-orange-50'
              },
              {
                icon: <Shield className="h-10 w-10" />,
                title: 'Secure Booking',
                desc: 'A robust platform that guarantees safety for teachers and students.',
                color: 'text-indigo-500 bg-indigo-50'
              }
            ].map((f, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-brand/20 transition-all hover:translate-y-[-8px] hover:shadow-2xl">
                <div className={`inline-flex items-center justify-center p-4 rounded-2xl mb-6 group-hover:scale-110 transition-transform ${f.color}`}>
                  {f.icon}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[40px] bg-gray-900 p-12 lg:p-24 overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1/2 bg-brand/10 skew-x-12"></div>
            <div className="relative z-10 text-center lg:text-left lg:max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Ready to start improving?</h2>
              <p className="text-xl text-gray-300 mb-12 font-medium">
                Join our community today and give your child the tools they need to succeed in their academic journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <Link href="/register" className="px-10 py-5 bg-brand text-white font-black rounded-2xl hover:scale-105 transition-transform shadow-2xl shadow-brand/20">
                  Get Started Now
                </Link>
                <Link href="/contact" className="px-10 py-5 bg-white/10 text-white font-black rounded-2xl hover:bg-white/20 transition-all backdrop-blur-sm">
                  Speak to an Advisor
                </Link>
              </div>
            </div>
            <div className="absolute bottom-[-100px] left-[-100px] h-64 w-64 bg-indigo-500/20 blur-[120px]"></div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
