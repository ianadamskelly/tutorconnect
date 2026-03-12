import { Link, usePage } from '@inertiajs/react';
import { GraduationCap, Users, BookOpen, LogOut, Info, Mail } from 'lucide-react';

export default function Navbar() {
  const { url, props } = usePage<any>();
  const user = props.auth?.user;

  const isActive = (path: string) => url === path;

  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center gap-3 group">
              <div className="bg-brand p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-orange-200">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <span className="font-black text-2xl text-gray-900 tracking-tighter">Tutor<span className="text-brand">Connect</span></span>
            </Link>

            <div className="hidden lg:ml-12 lg:flex lg:space-x-8">
              <Link
                href="/"
                className={`${isActive('/')
                    ? 'text-brand border-brand'
                    : 'text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-200'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-bold transition-all h-full`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`${isActive('/about')
                    ? 'text-brand border-brand'
                    : 'text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-200'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-bold transition-all h-full`}
              >
                <Info className="h-4 w-4 mr-2" />
                About
              </Link>
              <Link
                href="/contact"
                className={`${isActive('/contact')
                    ? 'text-brand border-brand'
                    : 'text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-200'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-bold transition-all h-full`}
              >
                <Mail className="h-4 w-4 mr-2" />
                Contact
              </Link>
              <Link
                href="/marketplace"
                className={`${isActive('/marketplace')
                    ? 'text-brand border-brand'
                    : 'text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-200'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-bold transition-all h-full`}
              >
                <Users className="h-4 w-4 mr-2" />
                Find a Tutor
              </Link>
              {user?.role === 'teacher' && (
                <Link
                  href="/dashboard"
                  className={`${isActive('/dashboard')
                      ? 'text-brand border-brand'
                      : 'text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-200'
                    } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-bold transition-all h-full`}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Teacher Dashboard
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-6">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-bold text-gray-900 leading-none">{user.name}</span>
                  <span className="text-[10px] uppercase font-black text-brand tracking-widest mt-1 bg-orange-50 px-2 py-0.5 rounded-full">{user.role}</span>
                </div>
                <Link
                  href={route('logout')}
                  method="post"
                  as="button"
                  className="flex items-center justify-center p-2.5 rounded-xl text-gray-500 hover:text-white hover:bg-brand transition-all shadow-sm bg-gray-50 border border-gray-100"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href={route('login')}
                  className="hidden sm:block text-gray-600 hover:text-brand text-sm font-bold py-2 px-4 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href={route('register')}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold rounded-xl text-white bg-brand hover:bg-brand-dark transition-all shadow-xl shadow-orange-200 transform hover:translate-y-[-2px]"
                >
                  Join Now
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
