import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import { GraduationCap } from 'lucide-react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-gray-50 pt-6 sm:justify-center sm:pt-0">
            <div className="mb-8">
                <Link href="/" className="flex flex-col items-center gap-2 group">
                    <div className="bg-brand p-4 rounded-3xl group-hover:rotate-12 transition-transform shadow-2xl shadow-orange-200">
                        <GraduationCap className="h-12 w-12 text-white" />
                    </div>
                    <span className="font-black text-3xl text-gray-900 tracking-tighter mt-4">
                        Tutor<span className="text-brand">Connect</span>
                    </span>
                </Link>
            </div>

            <div className="w-full overflow-hidden bg-white px-8 py-10 shadow-2xl shadow-gray-200/50 sm:max-w-md sm:rounded-[32px] border border-gray-100">
                {children}
            </div>

            <div className="mt-8 text-center text-sm text-gray-400 font-medium">
                &copy; {new Date().getFullYear()} Kuza Kizazi Kreative. All rights reserved.
            </div>
        </div>
    );
}
