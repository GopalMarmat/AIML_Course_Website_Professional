import Link from 'next/link';
import { useState } from 'react';
export default function Header(){
  const [open, setOpen] = useState(false);
  return (
    <header className="header glass sticky top-4 z-50 mx-6">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-lg">AI</div>
          <div className="text-white font-semibold">AIML Academy</div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-200">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/course">Course</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact" className="px-3 py-1 border rounded border-white/10">Contact</Link>
        </nav>
        <div className="md:hidden">
          <button onClick={()=>setOpen(!open)} className="px-3 py-2 border rounded border-white/10">Menu</button>
        </div>
      </div>
      {open && (<div className="md:hidden container py-3 space-y-2 text-sm text-slate-200">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/course">Course</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
      </div>)}
    </header>
  );
}
