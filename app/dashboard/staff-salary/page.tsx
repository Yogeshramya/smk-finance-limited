"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
    Calculator,
    FileSpreadsheet,
    History,
    ChevronRight,
    Coins,
} from "lucide-react";

export default function StaffSalaryMenuPage() {
    const router = useRouter();
    const { data: session, status } = useSession();

    useEffect(() => {
        if (status === "loading") return;
        if (!session || session.user.role !== "ADMINISTRATOR") {
            router.replace("/dashboard");
        }
    }, [session, status, router]);

    if (status === "loading" || session?.user?.role !== "ADMINISTRATOR") {
        return null;
    }

    const actions = [
        {
            title: "Salary Calculator",
            description: "Calculate monthly salary, LOP deductions, and issue staff payslips.",
            icon: <Calculator className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/staff-salary/calculator"),
        },
        {
            title: "Salary Sheet",
            description: "Consolidated monthly salary register with export and print features.",
            icon: <FileSpreadsheet className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/staff-salary/sheet"),
        },
        {
            title: "Salary History",
            description: "Check all issued salary records, search vouchers, and reprint payslips.",
            icon: <History className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/staff-salary/history"),
        }
    ];

    return (
        <section className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCE7FA] pb-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-[#C7DAFA] text-[#082B82] text-xs font-bold tracking-wide uppercase">
                        <Coins className="w-4 h-4 text-[#0A47C8]" />
                        Staff Payroll & HR
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-[#08246D] tracking-tight">
                        Staff Salary Management
                    </h1>
                    <p className="text-slate-500 font-medium text-sm md:text-base">
                        Select an action below to calculate compensation, review monthly registers, and manage payslips.
                    </p>
                </div>
            </div>

            {/* Interactive Grid matching the reference layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                {actions.map((item, i) => (
                    <div
                        key={i}
                        onClick={item.action}
                        className="group relative flex items-center p-6 bg-white border border-[#DCE7FA] hover:border-[#0A47C8] rounded-3xl cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-[#0A47C8]/10 select-none overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-[#EEF4FF]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        {/* Icon Box */}
                        <div className="relative z-10 shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-[#001D7A] via-[#053EC2] to-[#0A47C8] shadow-md shadow-[#053EC2]/20 group-hover:scale-105 transition-transform duration-300">
                            {item.icon}
                        </div>

                        {/* Title & Description */}
                        <div className="relative z-10 flex-1 ml-5 pr-4">
                            <h3 className="text-lg md:text-xl font-bold text-[#08246D] group-hover:text-[#053EC2] transition-colors duration-200">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                                {item.description}
                            </p>
                        </div>

                        {/* Circular Action Arrow */}
                        <div className="relative z-10 shrink-0 w-11 h-11 rounded-full bg-[#F4F7FC] border border-[#DCE7FA] flex items-center justify-center text-slate-400 group-hover:bg-gradient-to-r group-hover:from-[#FFE033] group-hover:to-[#F7B700] group-hover:border-[#F5C400] group-hover:text-[#08246D] transition-all duration-300 shadow-2xs">
                            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-300" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
