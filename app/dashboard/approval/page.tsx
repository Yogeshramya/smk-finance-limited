"use client";

import { useRouter } from "next/navigation";
import {
    CheckCircle,
    PenBox,
    User,
    Wallet,
    ChevronRight,
    ClipboardCheck,
    TrendingUp,
    TrendingDown,
    PiggyBank,
    CalendarCheck,
    Settings
} from "lucide-react";

export default function Approval() {
    const router = useRouter();

    const actions = [
        {
            title: "Loan Approval",
            description: "Review and approve pending loan applications.",
            icon: <Wallet className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/fund"),
        },
        {
            title: "Payment Approval",
            description: "Review and approve pending billing records.",
            icon: <CheckCircle className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/bill"),
        },
        {
            title: "Income Approval", // Previously Credit
            description: "Approve or manage customer income applications.",
            icon: <TrendingUp className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/credit"),
        },
        {
            title: "Expense Approval", // Previously Debit
            description: "Approve expense-related customer requests.",
            icon: <TrendingDown className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/debit"),
        },
        {
            title: "Savings Refund Approval",
            description: "Approve or manage MFI savings refund applications.",
            icon: <PiggyBank className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/savings"),
        },
        {
            title: "Customer Approval",
            description: "Review and approve new customer registrations.",
            icon: <User className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/client"),
        },
        {
            title: "Preclose Approval",
            description: "Review and approve pre-close loan applications.",
            icon: <PenBox className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/preclose"),
        },
        {
            title: "DaySheet Approval",
            description: "Review and verify daily closing sheets.",
            icon: <CalendarCheck className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/day-sheet"),
        },
        {
            title: "Manage Bill (ADMIN)",
            description: "Approve, undo approval, or modify existing bills.",
            icon: <Settings className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/approval/bill-manage"),
        }
    ];

    return (
        <section className="max-w-6xl mx-auto p-4 md:p-8 space-y-10">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCE7FA] pb-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-[#C7DAFA] text-[#082B82] text-xs font-bold tracking-wide uppercase mb-2">
                        <ClipboardCheck className="w-4 h-4 text-[#0A47C8]" />
                        Verification & Authorization
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-[#08246D] tracking-tight">
                        Approval Management
                    </h1>
                    <p className="text-slate-500 font-medium">
                        Select an action below to review, verify, and approve system requests.
                    </p>
                </div>
            </div>

            {/* Interactive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {actions.map((item, i) => (
                    <div
                        key={i}
                        onClick={item.action}
                        className="group relative flex items-center p-6 bg-white border border-[#DCE7FA] hover:border-[#0A47C8] rounded-3xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-[#0A47C8]/10 overflow-hidden"
                    >
                        {/* Hover Gradient Overlay */}
                        <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-[#EEF4FF]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        {/* Icon Block */}
                        <div className="relative z-10 shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-[#001D7A] via-[#053EC2] to-[#0A47C8] shadow-lg shadow-[#053EC2]/20 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                            {item.icon}
                        </div>

                        {/* Text Content */}
                        <div className="relative z-10 flex-1 ml-6 pr-4">
                            <h3 className="text-lg md:text-xl font-bold text-[#08246D] group-hover:text-[#053EC2] transition-colors duration-300">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                                {item.description}
                            </p>
                        </div>

                        {/* Action Arrow */}
                        <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-[#F4F7FC] border border-[#DCE7FA] flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-[#FFE033] group-hover:to-[#F7B700] group-hover:border-[#F5C400] text-slate-400 group-hover:text-[#08246D] transition-all duration-300 shadow-sm group-hover:shadow-md">
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}