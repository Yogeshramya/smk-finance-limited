"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import {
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
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Menu,
    X,
    Sparkles,
} from "lucide-react";
import { Branch } from "@/types/next-auth";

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

export default function Topbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session, update } = useSession();

    const role = session?.user?.role;

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [dropdownCoords, setDropdownCoords] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
    const tabButtonRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const floatingMenuRef = useRef<HTMLDivElement>(null);
    const dropdownCloseTimer = useRef<NodeJS.Timeout | null>(null);
    const navScrollRef = useRef<HTMLElement>(null);

    const updateDropdownPosition = (tabName: string) => {
        const el = tabButtonRefs.current[tabName];
        if (el) {
            const rect = el.getBoundingClientRect();
            const dropdownWidth = 256;
            let left = rect.left;
            if (left + dropdownWidth > window.innerWidth - 12) {
                left = Math.max(12, window.innerWidth - dropdownWidth - 12);
            }
            setDropdownCoords({
                top: rect.bottom + 6,
                left,
            });
        }
    };

    const handleOpenDropdown = (tabName: string) => {
        if (dropdownCloseTimer.current) {
            clearTimeout(dropdownCloseTimer.current);
            dropdownCloseTimer.current = null;
        }
        updateDropdownPosition(tabName);
        setOpenDropdown(tabName);
    };

    const handleScheduleCloseDropdown = () => {
        if (dropdownCloseTimer.current) clearTimeout(dropdownCloseTimer.current);
        dropdownCloseTimer.current = setTimeout(() => {
            setOpenDropdown(null);
        }, 180);
    };

    const handleCancelCloseDropdown = () => {
        if (dropdownCloseTimer.current) {
            clearTimeout(dropdownCloseTimer.current);
            dropdownCloseTimer.current = null;
        }
    };

    const handleSlide = (direction: "left" | "right") => {
        if (!navScrollRef.current) return;
        const el = navScrollRef.current;
        const scrollAmount = Math.max(220, Math.floor(el.clientWidth * 0.65));

        if (el.scrollWidth > el.clientWidth + 5) {
            if (direction === "left") {
                if (el.scrollLeft <= 5) {
                    el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
                } else {
                    el.scrollBy({ left: -scrollAmount, behavior: "smooth" });
                }
            } else {
                const maxScroll = el.scrollWidth - el.clientWidth;
                if (el.scrollLeft >= maxScroll - 5) {
                    el.scrollTo({ left: 0, behavior: "smooth" });
                } else {
                    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
                }
            }
        } else {
            const currentIndex = finalTabs.findIndex(
                (t) => pathname === t.path || (pathname.startsWith(t.path + "/") && t.path !== "/dashboard")
            );
            if (direction === "right") {
                const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % finalTabs.length : 0;
                handleNavigate(finalTabs[nextIndex].path);
            } else {
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : finalTabs.length - 1;
                handleNavigate(finalTabs[prevIndex].path);
            }
        }
    };

    const [branches, setBranches] = useState<Branch[]>([]);
    const [selectedBranch, setSelectedBranch] = useState("");

    const VERSION = process.env.NEXT_PUBLIC_APP_VERSION || "v2.003";
    const CYRAX_URL = "https://cyrax.cloud";

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            const target = event.target as Node;
            const clickedInsideMenu = floatingMenuRef.current?.contains(target);
            const clickedInsideTab = openDropdown && tabButtonRefs.current[openDropdown]?.contains(target);
            if (!clickedInsideMenu && !clickedInsideTab) {
                setOpenDropdown(null);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [openDropdown]);

    useEffect(() => {
        const navEl = navScrollRef.current;
        if (!navEl) return;
        const handleScrollOrResize = () => {
            if (openDropdown) {
                setOpenDropdown(null);
            }
        };
        navEl.addEventListener("scroll", handleScrollOrResize, { passive: true });
        window.addEventListener("resize", handleScrollOrResize);
        return () => {
            navEl.removeEventListener("scroll", handleScrollOrResize);
            window.removeEventListener("resize", handleScrollOrResize);
        };
    }, [openDropdown]);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setOpenDropdown(null);
    }, [pathname]);

    useEffect(() => {
        if (navScrollRef.current) {
            const activeEl = navScrollRef.current.querySelector("[data-active='true']");
            if (activeEl) {
                activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
            }
        }
    }, [pathname]);

    const userRole = session?.user?.role;
    const activeBranchId = session?.user?.activeBranch?._id;
    const userBranches = session?.user?.branches;

    useEffect(() => {
        let isMounted = true;

        const loadBranches = async () => {
            try {
                const res = await fetch("/api/branches/list");
                const data = await res.json();

                if (!isMounted) return;

                let availableBranches: Branch[] = [];

                if (userRole === "ADMINISTRATOR" || userRole === "ACCOUNTS_HEAD") {
                    availableBranches = data.branches || [];
                } else if (userRole === "AREA_MANAGER") {
                    availableBranches = userBranches || [];
                }

                setBranches(availableBranches);

                if (activeBranchId) {
                    setSelectedBranch(activeBranchId);
                } else if (availableBranches.length > 0) {
                    setSelectedBranch(availableBranches[0]._id);
                }
            } catch (error) {
                console.error("Failed to fetch branches:", error);
            }
        };

        loadBranches();

        return () => {
            isMounted = false;
        };
    }, [userRole, activeBranchId, userBranches]);

    const handleBranchChange = async (branchId: string) => {
        setSelectedBranch(branchId);

        const selectedBranchObj = branches.find((b) => b._id === branchId);

        await update({
            user: {
                ...session?.user,
                activeBranch: selectedBranchObj ?? null,
            },
        });

        window.location.reload();
    };

    const handleLogout = async () => {
        await signOut({ callbackUrl: "/" });
    };

    const canSwitchBranch =
        session?.user?.role === "ADMINISTRATOR" ||
        session?.user?.role === "ACCOUNTS_HEAD" ||
        session?.user?.role === "AREA_MANAGER";

    /* ---------------- NAVIGATION TABS DEFINITIONS ---------------- */
    const constantBaseTabs: TabItem[] = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <LayoutDashboard className="w-4 h-4" />,
        },
        {
            name: "Report",
            path: "/dashboard/report",
            icon: <BarChart3 className="w-4 h-4" />,
            subItems: [
                { name: "Report Hub", path: "/dashboard/report" },
                { name: "Day Sheet", path: "/dashboard/report/day-sheet" },
                { name: "Loan Report", path: "/dashboard/report/loan-report" },
                { name: "Client Report", path: "/dashboard/report/client-report" },
                { name: "Bill Report", path: "/dashboard/report/bill-report" },
                { name: "Arrear Report", path: "/dashboard/report/arrear" },
                { name: "Outstanding", path: "/dashboard/report/outstanding" },
                { name: "Weekly Demand Sheet", path: "/dashboard/report/weekly-demand-sheet" },
                { name: "Summary Report", path: "/dashboard/report/summary-report" },
            ],
        },
        {
            name: "Trial Balance",
            path: "/dashboard/trial-balance",
            icon: <Scale className="w-4 h-4" />,
        },
    ];

    const mfiTabs: TabItem[] = [
        { name: "Center", path: "/dashboard/group", icon: <MapPin className="w-4 h-4" /> },
        { name: "Customer", path: "/dashboard/client", icon: <Users className="w-4 h-4" /> },
        { name: "Loan", path: "/dashboard/fund", icon: <Wallet className="w-4 h-4" /> },
        { name: "Scheme", path: "/dashboard/scheme", icon: <Layers className="w-4 h-4" /> },
        { name: "Payment", path: "/dashboard/bill", icon: <Receipt className="w-4 h-4" /> },
    ];

    const managerTabs: TabItem[] = [
        {
            name: "Income",
            path: "/dashboard/credit",
            icon: <TrendingUp className="w-4 h-4" />,
        },
        {
            name: "Expenses",
            path: "/dashboard/debit",
            icon: <TrendingDown className="w-4 h-4" />,
        },
    ];

    const adminTabs: TabItem[] = [
        {
            name: "Income",
            path: "/dashboard/credit",
            icon: <TrendingUp className="w-4 h-4" />,
        },
        {
            name: "Expenses",
            path: "/dashboard/debit",
            icon: <TrendingDown className="w-4 h-4" />,
        },
        {
            name: "Approval",
            path: "/dashboard/approval",
            icon: <CheckSquare className="w-4 h-4" />,
        },
        {
            name: "Branches",
            path: "/dashboard/branches",
            icon: <Building2 className="w-4 h-4" />,
        },
        {
            name: "Staffs",
            path: "/dashboard/employees",
            icon: <Briefcase className="w-4 h-4" />,
        },
        ...(role === "ADMINISTRATOR"
            ? [
                {
                    name: "Staff Payroll",
                    path: "/dashboard/staff-salary",
                    icon: <Coins className="w-4 h-4" />,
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

    const finalTabs: TabItem[] = [
        constantBaseTabs[0], // Dashboard
        ...mfiTabs,
        constantBaseTabs[1], // Report
        constantBaseTabs[2], // Trial Balance
        ...roleTabs,
    ];

    const handleNavigate = (path: string) => {
        router.push(path);
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 w-full print:hidden transition-colors duration-300 bg-white/95 backdrop-blur-xl border-b border-[#DCE7FA] shadow-xs text-[#08246D]">
            {/* ROW 1: BRAND LOGO + ACCOUNT & UTILITY CONTROLS */}
            <div className="h-16 px-4 md:px-6 flex items-center justify-between gap-4">
                {/* Left: Mobile Toggle + Logo + Brand Title */}
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        className="md:hidden p-2 rounded-xl transition-colors cursor-pointer bg-[#F4F7FC] text-[#08246D] hover:bg-[#EEF4FF] hover:text-[#0A47C8]"
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>

                    <div
                        onClick={() => router.push("/dashboard")}
                        className="flex items-center gap-2.5 cursor-pointer group select-none min-w-0"
                    >
                        <div className="relative w-8 h-8 rounded-xl overflow-hidden shrink-0 bg-white p-0.5 border border-[#DCE7FA] shadow-2xs group-hover:scale-105 transition-transform">
                            <Image
                                src="/default/logo.png"
                                alt="Logo"
                                fill
                                sizes="32px"
                                priority
                                className="object-contain p-0.5"
                            />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <h1 className="text-sm md:text-base font-black tracking-tight truncate leading-tight bg-gradient-to-r from-[#001D7A] via-[#053EC2] to-[#0B61E8] bg-clip-text text-transparent">
                                SMK Finance Limited
                            </h1>
                            <div className="hidden sm:flex items-center gap-1.5 mt-0.5">
                                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.2 rounded-full border bg-[#EEF4FF] text-[#082B82] border-[#C7DAFA]">
                                    Microfinance (MFI)
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Branch + Profile + Logout */}
                <div className="flex items-center gap-2 md:gap-3 shrink-0">
                    {/* Employee Profile Button */}
                    {session?.user && (
                        <button
                            onClick={() => router.push("/dashboard/profile")}
                            title="View Employee Profile"
                            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl transition-all text-left shadow-2xs group cursor-pointer bg-[#F4F7FC] hover:bg-[#EEF4FF] border border-[#DCE7FA] hover:border-[#BFD5FA] text-[#08246D]"
                        >
                            <div className="w-6 h-6 md:w-7 md:h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs bg-gradient-to-br from-[#053EC2] to-[#001D7A] text-[#FFD217]">
                                {session.user.name ? session.user.name.charAt(0).toUpperCase() : "U"}
                            </div>
                            <div className="hidden xl:flex flex-col min-w-0">
                                <span className="text-[9px] uppercase font-bold tracking-wider leading-tight text-slate-400 group-hover:text-[#0A47C8]">
                                    {role?.replace("_", " ") || "User"}
                                </span>
                                <span className="text-xs font-bold truncate max-w-28 leading-tight text-[#08246D]">
                                    {session.user.name}
                                </span>
                            </div>
                        </button>
                    )}

                    {/* Branch Selector */}
                    {session?.user &&
                        (canSwitchBranch ? (
                            <select
                                className="rounded-xl px-2.5 py-1.5 text-xs font-semibold max-w-28 sm:max-w-40 shadow-2xs transition-all cursor-pointer border border-[#C7DAFA] bg-[#EEF4FF]/70 text-[#08246D] focus:outline-none focus:ring-2 focus:ring-[#0A47C8] hover:bg-[#EEF4FF]"
                                value={selectedBranch}
                                onChange={(e) => handleBranchChange(e.target.value)}
                            >
                                {branches.map((branch) => (
                                    <option
                                        key={branch._id}
                                        value={branch._id}
                                        className="font-medium text-slate-800"
                                    >
                                        {branch.name}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <div className="hidden sm:flex items-center">
                                <span className="text-xs font-bold px-2.5 py-1.5 rounded-xl shadow-2xs truncate max-w-32 bg-[#EEF4FF] border border-[#DCE7FA] text-[#08246D]">
                                    {session.user.branch?.name}
                                </span>
                            </div>
                        ))}

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="group flex items-center gap-1.5 font-bold text-xs px-3 py-1.5 rounded-xl shadow-sm transition-all duration-200 cursor-pointer bg-gradient-to-r from-[#001D7A] to-[#083BA8] hover:from-[#053EC2] hover:to-[#0B61E8] text-white border border-[#001D7A]"
                    >
                        <span className="hidden sm:inline">Logout</span>
                        <svg
                            className="w-3.5 h-3.5 text-[#FFD217] group-hover:text-white transition-colors"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {/* ROW 2: HORIZONTAL PILL NAVIGATION BAR */}
            <div className="hidden md:flex items-center justify-between h-13 px-2 sm:px-4 border-t gap-1.5 sm:gap-2.5 border-[#DCE7FA] bg-[#F4F7FC]/85">
                {/* Left Slide Arrow */}
                <button
                    type="button"
                    onClick={() => handleSlide("left")}
                    aria-label="Slide tabs left"
                    title="Slide left"
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-xs active:scale-90 bg-white hover:bg-[#EEF4FF] text-[#08246D] hover:text-[#0A47C8] border border-[#DCE7FA] hover:border-[#BFD5FA] hover:shadow-sm"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Horizontal Navigation Pills */}
                <nav
                    ref={navScrollRef}
                    className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 scroll-smooth"
                >
                    {finalTabs.map((tab) => {
                        const hasSub = Boolean(tab.subItems && tab.subItems.length > 0);
                        const isCurrentTab =
                            pathname === tab.path ||
                            (pathname.startsWith(tab.path + "/") && tab.path !== "/dashboard");
                        const active = isCurrentTab;
                        const isDropdownOpen = openDropdown === tab.name;

                        if (hasSub && tab.subItems) {
                            return (
                                <div
                                    key={tab.path}
                                    ref={(el) => {
                                        tabButtonRefs.current[tab.name] = el;
                                    }}
                                    className="relative shrink-0 flex items-center"
                                    data-active={active ? "true" : "false"}
                                    onMouseEnter={() => handleOpenDropdown(tab.name)}
                                    onMouseLeave={handleScheduleCloseDropdown}
                                >
                                    <div
                                        className={`flex items-center rounded-full text-xs font-bold transition-all whitespace-nowrap ${active
                                            ? "bg-gradient-to-r from-[#001D7A] via-[#053EC2] to-[#0A47C8] text-white shadow-md shadow-[#053EC2]/25"
                                            : "text-slate-600 hover:text-[#082B82] hover:bg-[#EEF4FF]"
                                            }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleNavigate(tab.path)}
                                            className="flex items-center gap-1.5 py-1.5 pl-3.5 pr-1.5 cursor-pointer"
                                            title={`Open ${tab.name} Page`}
                                        >
                                            <span className={active ? "text-[#FFD217]" : "text-slate-400"}>
                                                {tab.icon}
                                            </span>
                                            <span>{tab.name}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (isDropdownOpen) {
                                                    setOpenDropdown(null);
                                                } else {
                                                    handleOpenDropdown(tab.name);
                                                }
                                            }}
                                            className="p-1.5 mr-1 rounded-full hover:bg-black/10 transition-colors cursor-pointer"
                                            title={`Toggle ${tab.name} Menu`}
                                            aria-label={`Toggle ${tab.name} Menu`}
                                        >
                                            <ChevronDown
                                                className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
                                            />
                                        </button>
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <button
                                key={tab.path}
                                type="button"
                                data-active={active ? "true" : "false"}
                                onClick={() => handleNavigate(tab.path)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${active
                                    ? "bg-gradient-to-r from-[#001D7A] via-[#053EC2] to-[#0A47C8] text-white shadow-md shadow-[#053EC2]/25"
                                    : "text-slate-600 hover:text-[#082B82] hover:bg-[#EEF4FF]"
                                    }`}
                            >
                                <span className={active ? "text-[#FFD217]" : "text-slate-400"}>
                                    {tab.icon}
                                </span>
                                <span>{tab.name}</span>
                            </button>
                        );
                    })}
                </nav>

                {/* Right Slide Arrow */}
                <button
                    type="button"
                    onClick={() => handleSlide("right")}
                    aria-label="Slide tabs right"
                    title="Slide right"
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-xs active:scale-90 bg-white hover:bg-[#EEF4FF] text-[#08246D] hover:text-[#0A47C8] border border-[#DCE7FA] hover:border-[#BFD5FA] hover:shadow-sm"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>

                {/* Right: Cyrax Version Pill */}
                <div className="hidden xl:flex items-center gap-2 shrink-0 pl-3 border-l border-[#DCE7FA]">
                    <button
                        onClick={() => window.open(CYRAX_URL, "_blank")}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all text-slate-500 hover:text-[#0A47C8] hover:bg-[#EEF4FF]"
                    >
                        <Sparkles className="w-3 h-3 text-[#0A47C8]" />
                        <span>Cyrax {VERSION}</span>
                    </button>
                </div>
            </div>

            {/* FLOATING DROPDOWN FOR SUB-ITEMS */}
            {openDropdown && (() => {
                const currentTab = finalTabs.find((t) => t.name === openDropdown);
                if (!currentTab?.subItems) return null;

                return (
                    <div
                        ref={floatingMenuRef}
                        style={{
                            position: "fixed",
                            top: `${dropdownCoords.top}px`,
                            left: `${dropdownCoords.left}px`,
                            zIndex: 100,
                        }}
                        onMouseEnter={handleCancelCloseDropdown}
                        onMouseLeave={handleScheduleCloseDropdown}
                        className="min-w-64 max-h-[75vh] overflow-y-auto rounded-2xl p-2 shadow-2xl border backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 bg-white border-[#DCE7FA] text-slate-800 shadow-[#08246D]/12"
                    >
                        <div className="px-3 py-2 border-b border-[#DCE7FA]/80 flex items-center justify-between mb-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-[#0A47C8]">
                                {currentTab.name} Hub & Reports
                            </span>
                            <span className="text-[10px] text-slate-400 font-semibold">
                                {currentTab.subItems.length} Reports
                            </span>
                        </div>
                        <div className="space-y-1 py-1">
                            {currentTab.subItems.map((sub) => {
                                const subActive = pathname === sub.path;
                                return (
                                    <button
                                        key={sub.path}
                                        type="button"
                                        onClick={() => handleNavigate(sub.path)}
                                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left cursor-pointer ${subActive
                                            ? "bg-[#0A47C8] text-white font-bold shadow-xs"
                                            : "text-slate-600 hover:bg-[#EEF4FF] hover:text-[#082B82]"
                                            }`}
                                    >
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full ${subActive ? "bg-[#FFD217]" : "bg-[#0A47C8]"}`}
                                        />
                                        <span className="truncate">{sub.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                );
            })()}

            {/* MOBILE DRAWER */}
            {isMobileMenuOpen && (
                <div className="md:hidden fixed inset-0 top-16 z-50 bg-[#001D7A]/40 backdrop-blur-xs flex flex-col justify-start">
                    <div className="w-full max-h-[85vh] overflow-y-auto p-4 shadow-2xl border-b transition-colors bg-white border-[#DCE7FA] text-slate-800">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#DCE7FA]">
                            <span className="text-xs font-black uppercase tracking-wider text-[#0A47C8]">
                                Navigation Menu
                            </span>
                            <span className="text-[10px] font-bold text-slate-400">
                                Microfinance
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {finalTabs.map((tab) => {
                                const hasSub = Boolean(tab.subItems && tab.subItems.length > 0);
                                const isCurrentTab =
                                    pathname === tab.path ||
                                    (pathname.startsWith(tab.path + "/") && tab.path !== "/dashboard");
                                const active = isCurrentTab;

                                if (hasSub && tab.subItems) {
                                    return (
                                        <div key={tab.path} className="col-span-full space-y-1 my-1">
                                            <button
                                                type="button"
                                                onClick={() => handleNavigate(tab.path)}
                                                className={`w-full flex items-center justify-between p-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all ${active
                                                    ? "bg-[#0A47C8] text-white shadow-xs"
                                                    : "bg-[#F4F7FC] text-[#08246D] hover:bg-[#EEF4FF]"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    {tab.icon}
                                                    <span>{tab.name}</span>
                                                </div>
                                                <span className="text-[10px] font-semibold opacity-80">
                                                    Open Report Hub &rarr;
                                                </span>
                                            </button>
                                            <div className="grid grid-cols-2 gap-1 pl-3 pt-1 border-l-2 border-[#0A47C8]/40 ml-2">
                                                {tab.subItems.map((sub) => {
                                                    const subActive = pathname === sub.path;
                                                    return (
                                                        <button
                                                            key={sub.path}
                                                            type="button"
                                                            onClick={() => handleNavigate(sub.path)}
                                                            className={`p-2 rounded-lg text-xs font-semibold text-left transition-all ${subActive
                                                                ? "bg-[#0A47C8] text-white"
                                                                : "text-slate-600 hover:bg-[#EEF4FF]"
                                                                }`}
                                                        >
                                                            {sub.name}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <button
                                        key={tab.path}
                                        type="button"
                                        onClick={() => handleNavigate(tab.path)}
                                        className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-bold text-left transition-all ${active
                                            ? "bg-[#0A47C8] text-white shadow-xs"
                                            : "text-slate-700 hover:bg-[#EEF4FF]"
                                            }`}
                                    >
                                        <span className={active ? "text-[#FFD217]" : "text-[#0A47C8]"}>
                                            {tab.icon}
                                        </span>
                                        <span>{tab.name}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Mobile Version Link */}
                        <div className="mt-4 pt-3 border-t border-[#DCE7FA] flex justify-between items-center text-xs">
                            <span className="text-slate-400">SMK Dashboard {VERSION}</span>
                            <button
                                onClick={() => window.open(CYRAX_URL, "_blank")}
                                className="text-[#0A47C8] font-bold"
                            >
                                Powered by Cyrax
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
