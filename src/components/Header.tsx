"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "Industries & Use Cases", href: "/industries" },
    { label: "Our Approach", href: "/approach" },
    { label: "Work", href: "/work" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#FBF8F1]/95 backdrop-blur-md border-b border-[#E7DFD3] shadow-xs"
          : "bg-[#FBF8F1]/90 backdrop-blur-xs border-b border-[#EFE8DC]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-baseline gap-2 group text-[#161311]"
            >
              <span className="font-editorial text-3xl sm:text-4xl tracking-tight text-[#161311] group-hover:text-[#A84B29] transition-colors">
                Sable
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#A84B29] mb-1 inline-block" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                        isActive
                          ? "text-[#161311] bg-[#EFE8DA]"
                          : "text-[#5A524B] hover:text-[#161311] hover:bg-[#F2ECE0]"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {/* Dropdown Menu */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-80 pt-2 z-50">
                        <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-2xl shadow-float p-3 space-y-1">
                          <div className="px-3 py-2 border-b border-[#EAE1D3] mb-1">
                            <span className="text-[11px] font-mono tracking-wider text-[#8C8073] uppercase">
                              Core Practices
                            </span>
                          </div>
                          {servicesData.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              className="group block px-3 py-2 rounded-xl hover:bg-[#F3ECE0] transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-mono text-[#A84B29]">
                                  {s.number}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#A84B29] opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                              <div className="text-sm font-medium text-[#161311] group-hover:text-[#A84B29]">
                                {s.shortTitle}
                              </div>
                            </Link>
                          ))}
                          <div className="pt-1 border-t border-[#EAE1D3] mt-2">
                            <Link
                              href="/services"
                              className="block px-3 py-1.5 text-xs text-center font-medium text-[#A84B29] hover:underline"
                            >
                              View all services overview →
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-[#161311] bg-[#EFE8DA]"
                      : "text-[#5A524B] hover:text-[#161311] hover:bg-[#F2ECE0]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA Pill */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#A84B29] hover:bg-[#8E3D20] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-xs transition-colors"
            >
              Shape a brand or launch
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#5A524B] hover:text-[#161311] rounded-lg focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#E7DFD3] bg-[#FCFAF6] px-4 pt-3 pb-6 space-y-3">
          <nav className="space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className="block px-3 py-2 text-base font-medium text-[#161311] hover:bg-[#F2ECE0] rounded-lg"
                >
                  {link.label}
                </Link>
                {link.hasDropdown && (
                  <div className="pl-4 pr-2 py-1 space-y-1">
                    {servicesData.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block px-3 py-1.5 text-xs text-[#686057] hover:text-[#A84B29] rounded-md"
                      >
                        {s.number} — {s.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="pt-4 border-t border-[#EAE1D3]">
            <Link
              href="/contact"
              className="block w-full text-center bg-[#A84B29] hover:bg-[#8E3D20] text-white text-sm font-medium py-3 rounded-full"
            >
              Shape a brand or launch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
