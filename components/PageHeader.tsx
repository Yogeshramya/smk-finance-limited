"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PageHeader() {
    const router = useRouter();
    const pathname = usePathname();

    const segments = pathname.split("/").filter(Boolean);

    return (
        <div className="flex items-center justify-between border-b pb-4 mb-6 print:hidden border-[#DCE7FA]">
            {/* Back Button */}
            <Button
                size="sm"
                className="flex items-center gap-1.5 uppercase font-bold text-xs tracking-wider transition-all rounded-xl cursor-pointer bg-gradient-to-r from-[#001D7A] to-[#083BA8] hover:from-[#053EC2] hover:to-[#0B61E8] text-white border border-[#001D7A] shadow-xs"
                onClick={() => router.back()}
            >
                <ChevronLeft className="h-4 w-4 text-[#FFD217]" />
                BACK
            </Button>

            {/* Advanced Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-slate-500">
                {segments.map((seg, index) => {
                    const path = "/" + segments.slice(0, index + 1).join("/");
                    const isLast = index === segments.length - 1;
                    const label = seg.charAt(0).toUpperCase() + seg.slice(1);

                    return (
                        <div key={path} className="flex items-center gap-2">
                            {!isLast ? (
                                <Link
                                    href={path}
                                    className="transition-colors capitalize font-medium hover:text-[#0A47C8] text-slate-600"
                                >
                                    {label}
                                </Link>
                            ) : (
                                <span className="font-bold text-[#08246D] underline underline-offset-4 decoration-2 capitalize decoration-[#FFD000]">
                                    {label}
                                </span>
                            )}

                            {!isLast && (
                                <ChevronRight className="h-4 w-4 text-slate-400" />
                            )}
                        </div>
                    );
                })}
            </nav>
        </div>
    );
}
