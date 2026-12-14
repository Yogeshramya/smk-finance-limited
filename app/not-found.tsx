"use client";

import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function GlobalNotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-[#F7FAFF] via-white to-[#EEF4FF] text-center">
            <div className="w-80 h-80 mb-6">
                <DotLottieReact src="/animations/404.lottie" loop autoplay />
            </div>

            <h1 className="text-4xl font-bold text-gray-800 mb-2">Page Not Found</h1>
            <p className="text-gray-600 mb-6">
                The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            </p>

            <Link
                href="/dashboard"
                className="px-6 py-3 bg-gradient-to-r from-[#001D7A] to-[#0A47C8] text-white font-bold rounded-xl hover:from-[#053EC2] hover:to-[#0B61E8] shadow-md transition-all"
            >
                Back to Dashboard
            </Link>
        </main>
    );
}
