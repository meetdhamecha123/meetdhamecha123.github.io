import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import profileImg from "@/assets/profile.jpg";
import profile from "@/data/profile.json";

export default function HeroSection() {
  return (
    <header id="top" className="border-b border-border px-5 pb-12 pt-28 md:px-12 md:pb-16 md:pt-36">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[1fr_230px]">
        <div id="about" className="motion-safe:animate-fade-up">
          <p className="font-mono text-sm text-primary">Surat, Gujarat, India</p>
          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">Meet Dhamecha</h1>
          <p className="mt-3 text-2xl font-medium tracking-tight">{profile.headline}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">I have {profile.years} years of experience. At Sattvam Soft, I built a multi-model API that lets developers stream answers, set spending limits and track usage by API key.</p>
          <p className="mt-3 text-sm text-muted-foreground">Available for remote roles with US and Canadian working-hour overlap, including night shifts.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="action primary-action" href="/Meet_Dhamecha_Resume.pdf" download><Download size={16} />Download Resume</a>
            <a className="action" href="#projects">View Projects <ArrowDown size={16} /></a>
          </div>
          <div className="mt-5 flex flex-wrap gap-5 text-sm">
            <a className="profile-link" href="https://github.com/meetdhamecha123"><Github size={16} />GitHub</a>
            <a className="profile-link" href="https://www.linkedin.com/in/meet-dhamecha-616021236"><Linkedin size={16} />LinkedIn</a>
            <a className="profile-link" href="#contact"><Mail size={16} />Contact Me</a>
          </div>
        </div>
        <img src={profileImg} alt="Meet Dhamecha" width="230" height="260" className="hidden aspect-[7/8] w-full rounded-xl border border-border object-cover md:block" />
      </div>
    </header>
  );
}
