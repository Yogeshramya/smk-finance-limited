"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  Handshake,
  Coins,
  TrendingUp,
  Check,
  X,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import LoadingOverlay from "@/components/Loading";

const REMEMBER_EMAIL_KEY = "smk_remembered_email";

function BackgroundCandlesticks({ className = "" }: { className?: string }) {
  const bars = [
    { x: 20, top: 38, bodyTop: 52, bodyH: 26, bottom: 92 },
    { x: 46, top: 28, bodyTop: 40, bodyH: 34, bottom: 86 },
    { x: 72, top: 44, bodyTop: 54, bodyH: 22, bottom: 88 },
    { x: 98, top: 22, bodyTop: 34, bodyH: 38, bottom: 84 },
    { x: 124, top: 32, bodyTop: 44, bodyH: 28, bottom: 82 },
    { x: 150, top: 18, bodyTop: 30, bodyH: 36, bottom: 78 },
    { x: 176, top: 26, bodyTop: 36, bodyH: 30, bottom: 76 },
    { x: 202, top: 12, bodyTop: 22, bodyH: 40, bottom: 74 },
  ];

  return (
    <svg
      viewBox="0 0 225 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {bars.map((b) => (
        <g key={b.x}>
          <line
            x1={b.x}
            y1={b.top}
            x2={b.x}
            y2={b.bottom}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x={b.x - 5}
            y={b.bodyTop}
            width="10"
            height={b.bodyH}
            rx="2"
            fill="currentColor"
          />
        </g>
      ))}
    </svg>
  );
}

function GrowthChartIllustration() {
  return (
    <svg
      viewBox="0 0 520 260"
      fill="none"
      aria-hidden="true"
      className="w-full max-w-[460px] h-auto select-none pointer-events-none"
    >
      <defs>
        <linearGradient id="barFront1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6EC6FF" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#1B75F0" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#083B9E" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="barTop1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B8E6FF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#42A2FF" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="barSide1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2680F5" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#062B7A" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="barReflection" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4DB5FF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#042676" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="goldArrowGrad" x1="40" y1="205" x2="380" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5A700" />
          <stop offset="45%" stopColor="#FFD217" />
          <stop offset="100%" stopColor="#FFF066" />
        </linearGradient>
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#FFB800" floodOpacity="0.45" />
        </filter>
        <filter id="blueGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#38A3FF" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Soft floor glow */}
      <ellipse cx="260" cy="222" rx="220" ry="22" fill="#3298FF" fillOpacity="0.18" />

      {/* Ascending 3D Glass Bars */}
      {[
        { x: 64, topY: 168, h: 46 },
        { x: 152, topY: 142, h: 72 },
        { x: 240, topY: 112, h: 102 },
        { x: 328, topY: 78, h: 136 },
      ].map((bar, idx) => {
        const w = 52;
        const depth = 16;
        const baseY = bar.topY + bar.h;
        return (
          <g key={idx} filter="url(#blueGlow)">
            {/* Reflection */}
            <rect
              x={bar.x}
              y={baseY + 2}
              width={w}
              height={26}
              rx="3"
              fill="url(#barReflection)"
            />
            {/* Front face */}
            <rect
              x={bar.x}
              y={bar.topY}
              width={w}
              height={bar.h}
              rx="4"
              fill="url(#barFront1)"
              stroke="#99D6FF"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            {/* Top face */}
            <polygon
              points={`${bar.x},${bar.topY} ${bar.x + depth},${bar.topY - 10} ${bar.x + w + depth},${bar.topY - 10} ${bar.x + w},${bar.topY}`}
              fill="url(#barTop1)"
              stroke="#C9ECFF"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            {/* Right side face */}
            <polygon
              points={`${bar.x + w},${bar.topY} ${bar.x + w + depth},${bar.topY - 10} ${bar.x + w + depth},${baseY - 10} ${bar.x + w},${baseY}`}
              fill="url(#barSide1)"
              stroke="#6CC0FF"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Glossy edge highlight */}
            <line
              x1={bar.x + 3}
              y1={bar.topY + 4}
              x2={bar.x + 3}
              y2={baseY - 6}
              stroke="#E3F5FF"
              strokeOpacity="0.5"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Sweeping Golden Upward Arrow */}
      <g filter="url(#goldGlow)">
        <path
          d="M 38 194 C 145 162, 238 112, 326 42 L 310 28 L 374 18 L 364 82 L 348 66 C 254 134, 152 178, 38 194 Z"
          fill="url(#goldArrowGrad)"
        />
        {/* Crisp top highlight along arrow */}
        <path
          d="M 62 184 C 156 153, 244 106, 330 39"
          stroke="#FFF9B8"
          strokeOpacity="0.7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default function Login() {
  const { data: session } = useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  useEffect(() => {
    if (session?.user) {
      window.location.href = "/dashboard";
    }
  }, [session]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (res?.error === "No user found") {
      toast.error("No account found with this username");
    } else if (res?.error === "Invalid password") {
      toast.error("Incorrect password");
    } else if (res?.error === "ROLE_MISMATCH") {
      toast.error("Access denied for this role");
    } else if (res?.ok) {
      if (rememberMe && email.trim()) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim());
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }

      toast.success("Login successful");
      window.location.href = "/dashboard";
    } else {
      toast.error("Something went wrong");
    }
  }

  const features = [
    {
      icon: Handshake,
      title: "Easy Loans",
      desc: "For your personal and business goals",
    },
    {
      icon: Coins,
      title: "Flexible Solutions",
      desc: "Tailored to your needs",
    },
    {
      icon: TrendingUp,
      title: "Grow Together",
      desc: "Build a stronger financial future",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#F7FAFF] via-[#EFF4FC] to-[#E5EEFB] flex flex-col justify-center font-sans selection:bg-[#FFD000]/40 selection:text-[#08246D]">
      <LoadingOverlay show={loading} />

      {/* Desktop Left Royal-Blue Sweeping Curved Background */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="heroBlueBg" x1="0" y1="0" x2="1" y2="0.85">
              <stop offset="0%" stopColor="#001D7A" />
              <stop offset="52%" stopColor="#053EC2" />
              <stop offset="100%" stopColor="#0B61E8" />
            </linearGradient>
            <linearGradient id="softOverlayCurve" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#46A2FF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#001D7A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Main convex curved blue region */}
          <path
            d="M 0 0 L 795 0 C 905 265, 865 615, 675 900 L 0 900 Z"
            fill="url(#heroBlueBg)"
          />
          {/* Subtle inner light-blue curve layer */}
          <path
            d="M 0 0 L 660 0 C 790 290, 740 620, 520 900 L 0 900 Z"
            fill="url(#softOverlayCurve)"
          />
        </svg>
      </div>

      {/* Mobile / Tablet Top Blue Hero Backdrop */}
      <div className="lg:hidden absolute inset-x-0 top-0 h-[470px] sm:h-[430px] pointer-events-none overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-[#001D7A] via-[#053EC2] to-[#0B61E8] rounded-b-[48px] shadow-xl" />
      </div>

      {/* Background Candlestick Watermarks */}
      <BackgroundCandlesticks className="hidden lg:block absolute left-[24%] top-[44%] w-64 text-white/10 pointer-events-none" />
      <BackgroundCandlesticks className="hidden md:block absolute right-[2%] top-[28%] w-56 text-[#0A3496]/[0.06] pointer-events-none" />

      {/* Bottom-Left Yellow & Blue Sweeping Waves */}
      <svg
        viewBox="0 0 600 180"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute left-0 bottom-0 w-[300px] sm:w-[460px] lg:w-[560px] h-24 sm:h-32 lg:h-40 pointer-events-none z-10"
      >
        <defs>
          <linearGradient id="leftGoldWave" x1="0" y1="0" x2="1" y2="0.5">
            <stop offset="0%" stopColor="#FFE033" />
            <stop offset="100%" stopColor="#F5B400" />
          </linearGradient>
          <linearGradient id="leftBlueWave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#002287" />
            <stop offset="100%" stopColor="#0641C7" />
          </linearGradient>
        </defs>
        <path
          d="M 0 38 C 140 20, 290 95, 520 180 L 0 180 Z"
          fill="url(#leftGoldWave)"
        />
        <path
          d="M 0 72 C 130 62, 265 118, 440 180 L 0 180 Z"
          fill="url(#leftBlueWave)"
        />
      </svg>

      {/* Bottom-Right Glowing Golden Wave */}
      <svg
        viewBox="0 0 520 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-[260px] sm:w-[400px] lg:w-[500px] h-20 sm:h-28 lg:h-36 pointer-events-none z-0"
      >
        <defs>
          <linearGradient id="rightGoldWave" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFD000" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#FFE142" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#F5B200" />
          </linearGradient>
        </defs>
        <path
          d="M 90 160 C 235 140, 380 85, 520 0 L 520 160 Z"
          fill="url(#rightGoldWave)"
        />
      </svg>

      {/* Main Content Container */}
      <main className="relative z-20 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* LEFT COLUMN: Hero Messaging + 3D Growth Illustration */}
          <div className="lg:col-span-7 text-white flex flex-col justify-between lg:min-h-[620px] pt-2 lg:pt-4 lg:pr-10">
            <div className="space-y-6 max-w-lg">
              {/* Top Yellow Accent Line */}
              <div className="w-12 h-1.5 rounded-full bg-gradient-to-r from-[#FFE033] to-[#F5B700]" />

              {/* Hero Title & Subtitle */}
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] text-white">
                  Your Trusted
                  <br />
                  Finance Partner
                </h1>
                <p className="text-sm sm:text-base font-medium text-blue-100/95 flex flex-wrap items-center gap-2.5">
                  <span>Loans</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD217]" />
                  <span>Dream</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD217]" />
                  <span>Growth</span>
                </p>
              </div>

              {/* 3 Feature Rows */}
              <div className="space-y-4 pt-2">
                {features.map((feat) => (
                  <div key={feat.title} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/25 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-inner">
                      <feat.icon className="w-5 h-5 text-white" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-white leading-tight">
                        {feat.title}
                      </h2>
                      <p className="text-xs sm:text-[13px] text-blue-100/80 mt-0.5">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom 3D Ascending Bars & Gold Arrow */}
            <div className="hidden lg:block mt-4 -mb-6 pl-4">
              <GrowthChartIllustration />
            </div>
          </div>

          {/* RIGHT COLUMN: Floating White Sign-In Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[435px] bg-white/95 backdrop-blur-md rounded-[28px] shadow-[0_24px_70px_-12px_rgba(9,33,104,0.22)] border border-white/90 px-6 py-8 sm:px-10 sm:py-10">
              {/* Brand Logo (cropped cleanly to visible bounds of /default/logo.png) */}
              <div className="flex justify-center mb-4">
                <div className="relative w-[240px] sm:w-[270px] h-[104px] sm:h-[116px] overflow-hidden">
                  <Image
                    src="/default/logo.png"
                    alt="SMK Finance — Dream Grow Prosper"
                    width={270}
                    height={270}
                    priority
                    className="w-[240px] sm:w-[270px] h-[240px] sm:h-[270px] max-w-none -mt-[62px] sm:-mt-[70px] object-contain select-none"
                  />
                </div>
              </div>

              {/* Greeting */}
              <div className="text-center space-y-1 mb-7">
                <h2 className="text-2xl sm:text-[28px] font-black text-[#082B82] tracking-tight">
                  Welcome back
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Secure access to your finance dashboard
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email / Username Input */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="w-[18px] h-[18px] text-[#0A2E8A]/80" strokeWidth={1.9} />
                  </div>
                  <Input
                    type="text"
                    placeholder="Email / Username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    className="pl-11 h-12 rounded-xl bg-[#F8FAFD] border border-slate-200/90 text-slate-900 text-sm font-medium focus-visible:ring-2 focus-visible:ring-[#0A47C8] focus-visible:border-transparent transition-all placeholder:text-slate-400 shadow-2xs"
                    required
                  />
                </div>

                {/* Password Input */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="w-[18px] h-[18px] text-[#0A2E8A]/80" strokeWidth={1.9} />
                  </div>
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    className="pl-11 pr-11 h-12 rounded-xl bg-[#F8FAFD] border border-slate-200/90 text-slate-900 text-sm font-medium focus-visible:ring-2 focus-visible:ring-[#0A47C8] focus-visible:border-transparent transition-all placeholder:text-slate-400 shadow-2xs"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-[#082B82] transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-[18px] h-[18px]" />
                    ) : (
                      <Eye className="w-[18px] h-[18px]" />
                    )}
                  </button>
                </div>

                {/* Remember me + Forgot Password */}
                <div className="flex items-center justify-between pt-1 pb-2 text-xs">
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none text-slate-700 font-semibold">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={rememberMe}
                      onClick={() => setRememberMe((prev) => !prev)}
                      className={`w-4.5 h-4.5 rounded-[5px] flex items-center justify-center border transition-colors cursor-pointer ${rememberMe
                          ? "bg-[#082B82] border-[#082B82] text-white"
                          : "bg-white border-slate-300 text-transparent hover:border-[#082B82]"
                        }`}
                    >
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </button>
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(true)}
                    className="font-bold text-[#0C46BD] hover:text-[#082B82] hover:underline transition-colors cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Sign In Button */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12.5 rounded-xl bg-gradient-to-r from-[#FFE033] via-[#FFD000] to-[#F7B700] hover:from-[#FFE859] hover:via-[#FFD71A] hover:to-[#F2AC00] text-[#08246D] font-extrabold text-base tracking-wide shadow-[0_12px_26px_-6px_rgba(245,180,0,0.62)] border border-[#F5C400] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-[#08246D]/30 border-t-[#08246D] rounded-full animate-spin" />
                      Authenticating...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Sign In
                      <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Forgot Password Support Dialog */}
      {forgotModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-password-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001D7A]/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#EEF4FF] text-[#082B82] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3
                  id="forgot-password-title"
                  className="text-base font-extrabold text-[#082B82]"
                >
                  Password Reset Assistance
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                aria-label="Close dialog"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For security reasons, staff and branch passwords are reset directly by your{" "}
              <span className="font-bold text-[#082B82]">System Administrator</span>. Please contact your branch admin to issue a password reset.
            </p>
            <div className="flex justify-end pt-1">
              <Button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="bg-[#082B82] hover:bg-[#062064] text-white font-bold text-xs rounded-xl px-5 cursor-pointer"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
