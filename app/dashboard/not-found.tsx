"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";

export default function NotFound() {
    const router = useRouter();

    const handleNavigation = () => {
        router.push("/dashboard");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#F4F7FC] p-8">
            <div className="max-w-md w-full text-center space-y-6">
                {/* Visual 404 Element */}
                <div className="relative">
                    <h1 className="text-8xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#001D7A] via-[#053EC2] to-[#0B61E8] drop-shadow-sm tracking-tight">
                        404
                    </h1>
                    <span aria-hidden="true" className="absolute -inset-1 bg-[#DCE7FA] blur-2xl opacity-40 -z-10 rounded-full" />
                </div>

                {/* Text Content */}
                <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
                        Oops! Page not found
                    </h2>
                    <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                        The page you are looking for doesn&apos;t exist, has been moved, or you don&apos;t have access to it.
                    </p>
                </div>

                {/* Call to Action */}
                <div className="pt-4">
                    <Button
                        onClick={handleNavigation}
                        size="lg"
                        className="bg-gradient-to-r from-[#001D7A] to-[#0A47C8] hover:from-[#053EC2] hover:to-[#0B61E8] text-white font-bold shadow-lg shadow-[#0A47C8]/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 mx-auto rounded-xl cursor-pointer"
                    >
                        <LayoutDashboard className="w-4 h-4" />
                        Return to Dashboard
                    </Button>
                </div>
            </div>
        </div>
    );
}