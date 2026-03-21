"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import {signIn} from "next-auth/react"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false, // Hum manually redirect karenge success par
    });

    if (result?.error) {
      toast.error("Access Denied", { description: "Invalid credentials!" });
    } else {
      toast.success("Identity Verified 🙌 !");
      router.push("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden">
      {/* 🚔 "Police" Style Background Glimmer & Blobs */}
      <div className="absolute top-1/4 left-1/4 w-160 h-120 bg-blue-600/10 rounded-full blur-[180px]" />
      <div className="absolute bottom-1/4 right-1/4 w-120 h-160 bg-red-600/10 rounded-full blur-[200px]" />

      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-md z-10 p-4">
        <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/5 p-10 rounded-[2.5rem] shadow-2xl">
          {/* Logo Section */}
          <div className="mb-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-tr from-blue-600 to-purple-600 mb-6 shadow-lg shadow-blue-500/20">
              <Lock className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-white">
              NEXUS<span className="text-blue-500">FORGE</span>
            </h1>
            <p className="text-gray-500 text-sm mt-2 font-medium">Identity Management Systems</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div className="space-y-2">
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="email"
                  required
                  placeholder="Admin Email"
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-gray-600"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* 🔒 Password Input with Eye Toggler */}
            <div className="space-y-2">
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type={showPassword ? "text" : "password"} // Dynamic Input Type
                  required
                  placeholder="Security Key"
                  className="w-full pl-12 pr-12 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-gray-600"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                {/* 👁️ Eye Icon Toggler */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full group relative flex items-center justify-center py-4 bg-white text-black font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all overflow-hidden active:scale-95 disabled:opacity-70"
            >
              <span className="z-10 flex items-center gap-2">
                {isSubmitting ? "Authenticating..." : "Authorize Access"}
                {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </span>
            </button>
          </form>
          {/* 
          <p className="mt-8 text-center text-[10px] text-gray-600 uppercase tracking-[0.2em] font-bold">
            Secure Terminal — System v7.5
          </p> */}
        </div>
      </div>
    </div>
  );
}
