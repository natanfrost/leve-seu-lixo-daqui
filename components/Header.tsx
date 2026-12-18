"use client";

import { useState } from "react";
import { NAV, SITE } from "@/lib/content";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand-title">
          <Image
            src="/images/logo-wave.png"
            alt="Logo Leve Seu Lixo Daqui"
            width={30}
            height={18}
            className="brand-logo"
            priority
          />
          <a href="#topo" className="brand" aria-label={SITE.name}>
            <span className="brand-text">{SITE.name}</span>
          </a>
        </div>
        <nav className="nav-desktop" aria-label="Principal">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" className="nav-mobile" aria-label="Principal (mobile)">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
