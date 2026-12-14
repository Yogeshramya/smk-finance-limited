"use client";

import { useRouter } from "next/navigation";
import {
    UserPlus,
    Search,
    Edit,
    FileText,
    ChevronRight,
    Users
} from "lucide-react";

export default function Client() {
    const router = useRouter();

    const actions = [
        {
            title: "Add New Customer",
            description: "Register a new client profile into the system.",
            icon: <UserPlus className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/client/new"),
        },
        {
            title: "Search (Center Wise)",
            description: "Locate clients filtered by their specific center.",
            icon: <Search className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/client/search-group"),
        },
        {
            title: "Modify / Remove",
            description: "Update details or remove a customer's record.",
            icon: <Edit className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/client/edit"),
        },
        {
            title: "Customer NOC",
            description: "Generate and export reports of newly onboarded clients.",
            icon: <FileText className="w-7 h-7 text-amber-400" />,
            action: () => router.push("/dashboard/client/noc"),
        },
    ];

    return (
        <section className="max-w-6xl mx-auto p-4 md:p-8 space-y-10">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCE7FA] pb-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-[#C7DAFA] text-[#082B82] text-xs font-bold tracking-wide uppercase mb-2">
                        <Users className="w-4 h-4 text-[#0A47C8]" />
                        Client Directory
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-[#08246D] tracking-tight">
                        Customer Management
                    </h1>
                    <p className="text-slate-500 font-medium">
                        Select an action below to manage your client database.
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