"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
    X,
    LayoutDashboard,
    MapPin,
    Users,
    Wallet,
    Layers,
    Receipt,
    BarChart3,
    Scale,
    TrendingUp,
    TrendingDown,
    CheckSquare,
    Building2,
    Briefcase,
    Coins,
    ArrowRightLeft,
    ChevronDown,
} from "lucide-react";
import Image from "next/image";

interface TabSubItem {
    name: string;
    path: string;
}

interface TabItem {
    name: string;
    path: string;
    icon: React.ReactNode;
    subItems?: TabSubItem[];
}

export default function Sidebar({
    setIsOpen,
}: {
    isOpen?: boolean;
    setIsOpen?: (open: boolean) => void;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session } = useSession();

    const role = session?.user?.role;

    const VERSION = process.env.NEXT_PUBLIC_APP_VERSION || "v2.003";
    const CYRAX_URL = "https://cyrax.cloud";

    const [reportSubmenuOpen, setReportSubmenuOpen] = useState(() => pathname.includes("/report"));

    useEffect(() => {
        if (pathname.includes("/report")) {
            setReportSubmenuOpen(true);
        }
    }, [pathname]);

    const constantBaseTabs: TabItem[] = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <LayoutDashboard className="w-5 h-5" />,
        },
        {
            name: "Report",
            path: "/dashboard/report",
            icon: <BarChart3 className="w-5 h-5" />,
        },
        {
            name: "Trial Balance",
            path: "/dashboard/trial-balance",
            icon: <Scale className="w-5 h-5" />,
        },
    ];

    const mfiTabs: TabItem[] = [
        { name: "Center", path: "/dashboard/group", icon: <MapPin className="w-5 h-5" /> },
        { name: "Customer", path: "/dashboard/client", icon: <Users className="w-5 h-5" /> },
        { name: "Loan", path: "/dashboard/fund", icon: <Wallet className="w-5 h-5" /> },
        { name: "Scheme", path: "/dashboard/scheme", icon: <Layers className="w-5 h-5" /> },
        { name: "Payment", path: "/dashboard/bill", icon: <Receipt className="w-5 h-5" /> },
    ];

    const managerTabs: TabItem[] = [
        {
            name: "Income",
            path: "/dashboard/credit",
            icon: <TrendingUp className="w-5 h-5" />,
        },
        {
            name: "Expenses",
            path: "/dashboard/debit",
            icon: <TrendingDown className="w-5 h-5" />,
        },
    ];

    const adminTabs: TabItem[] = [
        {
            name: "Remittance",
            path: "/dashboard/remittance",
            icon: <ArrowRightLeft className="w-5 h-5" />,
        },
        {
            name: "Income",
            path: "/dashboard/credit",
            icon: <TrendingUp className="w-5 h-5" />,
        },
        {
            name: "Expenses",
            path: "/dashboard/debit",
            icon: <TrendingDown className="w-5 h-5" />,
        },
        {
            name: "Approval",
            path: "/dashboard/approval",
            icon: <CheckSquare className="w-5 h-5" />,
        },
        {
            name: "Branches",
            path: "/dashboard/branches",
            icon: <Building2 className="w-5 h-5" />,
        },
        {
            name: "Staffs",
            path: "/dashboard/employees",
            icon: <Briefcase className="w-5 h-5" />,
        },
        ...(role === "ADMINISTRATOR"
            ? [
                {
                    name: "Staff Payroll",
                    path: "/dashboard/staff-salary",
                    icon: <Coins className="w-5 h-5" />,
                },
            ]
            : []),
    ];

    const roleTabs =
        role === "ADMINISTRATOR" || role === "ACCOUNTS_HEAD"
            ? adminTabs
            : role === "MANAGER" || role === "TELLER" || role === "AREA_MANAGER"
                ? managerTabs
                : [];

    const finalTabs: TabItem[] = [...constantBaseTabs, ...mfiTabs, ...roleTabs];

    const handleNavigate = (path: string) => {
        router.push(path);
        if (setIsOpen) setIsOpen(false);
    };

    return (
        <aside className="h-full w-full flex flex-col print:hidden shadow-xl z-50 transition-colors duration-300 bg-white/95 backdrop-blur-xl border-r border-[#DCE7FA] text-slate-800">
            {/* Top Section */}
            <div className="p-4 md:p-5 overflow-y-auto flex-1 no-scrollbar">
                {/* Mobile Close */}
                <div className="flex items-center justify-between mb-6 md:hidden">
                    <h2 className="font-bold text-[#08246D] text-sm uppercase tracking-wider flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0A47C8]" />
                        MFI Menu
                    </h2>
                    <button
                        onClick={() => setIsOpen?.(false)}
                        className="p-2 rounded-xl bg-[#F4F7FC] hover:bg-[#EEF4FF] text-slate-600 hover:text-[#0A47C8] transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Module Badge Indicator */}
                <div className="mb-3 px-3 py-1.5 rounded-xl flex items-center justify-between bg-[#EEF4FF] border border-[#C7DAFA]">
                    <span className="text-[11px] font-black tracking-wider uppercase text-[#082B82]">
                        Microfinance (MFI)
                    </span>
                    <span className="w-2 h-2 rounded-full animate-pulse bg-[#0A47C8]" />
                </div>

                {/* Navigation */}
                <nav className="space-y-1.5">
                    {finalTabs.map((tab) => {
                        const hasSub = Boolean(tab.subItems && tab.subItems.length > 0);
                        const isCurrentTab =
                            pathname === tab.path ||
                            (pathname.startsWith(tab.path + "/") && tab.path !== "/dashboard");
                        const active = isCurrentTab;

                        if (hasSub && tab.subItems) {
                            return (
                                <div key={tab.path} className="space-y-1">
                                    <div
                                        className={`w-full flex items-center justify-between rounded-xl transition-all duration-200 group ${
                                            active
                                                ? "bg-gradient-to-r from-[#001D7A] via-[#053EC2] to-[#0A47C8] text-white font-bold shadow-md shadow-[#053EC2]/25"
                                                : "font-medium hover:bg-[#EEF4FF] text-slate-600 hover:text-[#08246D] border border-transparent hover:border-[#C7DAFA]"
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleNavigate(tab.path)}
                                            className="flex-1 flex items-center gap-3 text-left px-4 py-3 cursor-pointer"
                                        >
                                            <span
                                                className={`${
                                                    active
                                                        ? "text-[#FFD217]"
                                                        : "text-slate-400 group-hover:text-[#0A47C8]"
                                                } transition-colors`}
                                            >
                                                {tab.icon}
                                            </span>
                                            <span className="truncate">{tab.name}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setReportSubmenuOpen((prev) => !prev);
                                            }}
                                            className={`p-2.5 mr-1 rounded-lg transition cursor-pointer ${
                                                active
                                                    ? "text-white hover:bg-white/10"
                                                    : "text-slate-400 hover:text-[#0A47C8] hover:bg-[#EEF4FF]"
                                            }`}
                                            title={reportSubmenuOpen ? "Collapse reports" : "Expand reports"}
                                        >
                                            <ChevronDown
                                                className={`w-4 h-4 transition-transform duration-200 ${
                                                    reportSubmenuOpen ? "rotate-180" : ""
                                                }`}
                                            />
                                        </button>
                                    </div>

                                    {reportSubmenuOpen && (
                                        <div className="pl-3 pr-1 py-1 space-y-1 border-l-2 border-[#0A47C8]/30 ml-5 my-1">
                                            {tab.subItems.map((sub) => {
                                                const subActive = pathname === sub.path;
                                                return (
                                                    <button
                                                        key={sub.path}
                                                        type="button"
                                                        onClick={() => handleNavigate(sub.path)}
                                                        className={`w-full flex items-center gap-2 text-left px-3 py-1.5 rounded-lg text-xs transition-all duration-150 cursor-pointer ${
                                                            subActive
                                                                ? "bg-[#0A47C8] text-white font-bold shadow-xs"
                                                                : "text-slate-600 hover:text-[#08246D] hover:bg-[#EEF4FF]"
                                                        }`}
                                                    >
                                                        <span
                                                            className={`w-1.5 h-1.5 rounded-full ${
                                                                subActive ? "bg-[#FFD217]" : "bg-[#0A47C8]"
                                                            }`}
                                                        />
                                                        <span className="truncate">{sub.name}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        return (
                            <button
                                key={tab.path}
                                onClick={() => handleNavigate(tab.path)}
                                className={`w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl text-sm transition-all duration-200 group cursor-pointer ${
                                    active
                                        ? "bg-gradient-to-r from-[#001D7A] via-[#053EC2] to-[#0A47C8] text-white font-bold shadow-md shadow-[#053EC2]/25"
                                        : "font-medium hover:bg-[#EEF4FF] text-slate-600 hover:text-[#08246D] border border-transparent hover:border-[#C7DAFA]"
                                }`}
                            >
                                <span
                                    className={`${
                                        active
                                            ? "text-[#FFD217]"
                                            : "text-slate-400 group-hover:text-[#0A47C8]"
                                    } transition-colors`}
                                >
                                    {tab.icon}
                                </span>
                                {tab.name}
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom Version Section */}
            <div className="border-t p-4 transition-colors border-[#DCE7FA] bg-[#F4F7FC]/90 backdrop-blur-md">
                <button
                    onClick={() => window.open(CYRAX_URL, "_blank")}
                    className="w-full flex items-center justify-between rounded-xl p-2.5 transition-all group hover:bg-white hover:shadow-sm hover:border-[#C7DAFA] border border-transparent"
                >
                    <div className="flex items-center gap-3">
                        <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-[#C7DAFA] bg-white shadow-sm">
                            <Image
                                src="/default/cyrax.png"
                                alt="Cyrax"
                                fill
                                sizes="36px"
                                loading="eager"
                                className="object-contain p-1"
                            />
                        </div>

                        <div className="text-left">
                            <p className="text-xs font-bold transition-colors text-[#08246D] group-hover:text-[#0A47C8]">
                                Powered by Cyrax
                            </p>
                            <p className="text-[10px] font-medium text-slate-500">
                                {VERSION}
                            </p>
                        </div>
                    </div>

                    <svg
                        className="h-4 w-4 text-slate-400 group-hover:text-[#0A47C8] transition-transform group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </aside>
    );
}
