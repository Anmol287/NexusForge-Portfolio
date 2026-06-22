import { Profile } from "@/generated/prisma";
import { Github, Linkedin, Twitter, Heart } from "lucide-react";

export default function Footer({ profile }: { profile: Profile }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-slate-200 dark:border-white/10 bg-white/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              {profile.name.split(" ")[0]}<span className="text-pink-500">.</span>
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 flex items-center gap-1.5">
              Built with <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            </p>
          </div>

          <div className="flex items-center gap-4">
            {profile.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </a>
            )}
            {profile.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-blue-500 dark:hover:text-blue-400 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {profile.twitterUrl && (
              <a href={profile.twitterUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-sky-500 dark:hover:text-sky-400 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            )}
          </div>

        </div>
        
        <div className="mt-8 text-center text-sm text-slate-400 dark:text-slate-500">
          &copy; {currentYear} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
