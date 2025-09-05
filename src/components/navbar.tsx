"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full h-14 border-b flex items-center justify-between px-6">
      <h1 className="font-bold text-xl">Huwa One</h1>
      <nav className="flex gap-6">
        <Link href="#about" className="hover:text-blue-600">About</Link>
        <Link href="#services" className="hover:text-blue-600">Services</Link>
        <Link href="#contact" className="hover:text-blue-600">Contact</Link>
      </nav>
    </header>
  );
}
