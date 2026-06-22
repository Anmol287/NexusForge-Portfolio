"use client";

import FadeIn from "./FadeIn";
import MagneticButton from "./MagneticButton";
import { Send, Mail, MapPin} from "lucide-react";
import { submitContact } from "@/app/actions/contact";
import { useRef, useState } from "react";
import { toast } from "sonner";

export default function ContactSection({ email }: { email: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, setIsPending] = useState(false);

  async function action(formData: FormData) {
    setIsPending(true);
    const result = await submitContact(formData);
    setIsPending(false);

    if (result.success) {
      toast.success(result.message);
      formRef.current?.reset();
    } else {
      toast.error(result.message);
    }
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-500/10 to-pink-500/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500">Connect</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Have a project in mind or just want to say hi? I'd love to hear from you. Drop a message below and I'll get back to you as soon as possible.
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Left Side: Contact Info */}
          <div className="flex-1 w-full flex flex-col gap-8">
            <FadeIn delay={0.1} direction="right">
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm group">
                <div className="p-4 bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-2xl group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Email</h4>
                  <a href={`mailto:${email}`} className="text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
                    {email}
                  </a>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} direction="right">
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm group">
                <div className="p-4 bg-pink-100 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400 rounded-2xl group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Location</h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    Available for Remote Work
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Side: Contact Form */}
          <div className="flex-[1.5] w-full">
            <FadeIn delay={0.3} direction="left">
              <form 
                ref={formRef} 
                action={action}
                className="bg-white/80 dark:bg-slate-900/80 p-8 md:p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/10 shadow-xl backdrop-blur-xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      id="name" 
                      required
                      placeholder="John Doe"
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Your Email</label>
                    <input 
                      type="email" 
                      name="email" 
                      id="email" 
                      required
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="subject" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Subject (Optional)</label>
                  <input 
                    type="text" 
                    name="subject" 
                    id="subject" 
                    placeholder="What is this regarding?"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>

                <div className="mb-8">
                  <label htmlFor="content" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Your Message</label>
                  <textarea 
                    name="content" 
                    id="content" 
                    rows={5}
                    required
                    placeholder="Hello! I have a project..."
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                  />
                </div>

                <MagneticButton className="w-full">
                  <button 
                    type="submit" 
                    disabled={isPending}
                    className="w-full flex items-center justify-center gap-2 py-4 px-8 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-lg transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:hover:scale-100 shadow-xl shadow-slate-900/20 dark:shadow-white/10 group"
                  >
                    {isPending ? "Sending..." : "Send Message"}
                    <Send className={`w-5 h-5 ${isPending ? 'animate-pulse' : 'group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform'}`} />
                  </button>
                </MagneticButton>
              </form>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
