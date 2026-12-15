import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isPolicyPage = ["/privacy-policy", "/terms-and-conditions"].includes(pathname);

const navItems = [
  { label: "Home", id: "home" },
  { label: "The Valley", id: "the-valley" },
  { label: "The Six Days", id: "the-six-days" },
  { label: "What You Take Back", id: "what-you-take-back" },
  { label: "What This Is Not", id: "what-this-is-not" },
];
  const sectionHref = (id) => (isPolicyPage ? `/#${id}` : `#${id}`);
  const headerClass = isPolicyPage
    ? "relative z-50 w-full bg-[#FCF8F5] px-4 py-5 sm:px-8 md:px-12 lg:px-20 lg:py-4"
    : "fixed top-0 left-0 z-50 w-full bg-black/20 px-4 py-5 backdrop-blur-md sm:px-8 md:px-12 lg:absolute lg:bg-transparent lg:px-20 lg:py-4 lg:backdrop-blur-none";
  const textColor = isPolicyPage ? "text-neutral-900" : "text-white";
  const borderColor = isPolicyPage ? "border-neutral-900/70" : "border-white/80";

  return (
   <header className={headerClass}>
      <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4 lg:gap-10">
        {/* Logo */}
        <div className="shrink-0">
          <a href={isPolicyPage ? "/" : "#home"} aria-label="SoulTales home">
            <img
              src="logo.png"
              alt="SoulTales"
              className={`w-32 sm:w-40 lg:w-52 ${isPolicyPage ? "brightness-0" : ""}`}
            />
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className={`hidden items-center rounded-full border ${borderColor} px-4 py-3 lg:flex lg:px-7 lg:py-5`}>
          {navItems.map((item, index) => {
            const isFirst = index === 0;

            const linkClass = isFirst
              ? `whitespace-nowrap px-3 font-[inter] text-sm font-bold ${textColor} transition-opacity hover:opacity-70 xl:px-4 xl:text-base`
              : `whitespace-nowrap px-3 font-[Inter] text-sm font-light ${textColor} transition-opacity hover:opacity-70 xl:px-4 xl:text-base`;

            return (
              <a
                key={item?.id}
                 href={sectionHref(item.id)}
                className={linkClass}
              >
                {item.label}
              </a>
            );
          })}

          {/* Founder */}
          <a
            href={sectionHref("founder")}
            className={`ml-2 whitespace-nowrap px-3 font-[Inter] text-sm font-normal ${textColor} transition-opacity hover:opacity-70 xl:ml-3 xl:px-4 xl:text-base`}
          >
            Preeti - Founder
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={
              `block h-0.5 w-7 ${isPolicyPage ? "bg-neutral-900" : "bg-white"} transition-transform duration-300 ` +
              (menuOpen ? "translate-y-2 rotate-45" : "")
            }
          />

          <span
            className={
              `block h-0.5 w-7 ${isPolicyPage ? "bg-neutral-900" : "bg-white"} transition-opacity duration-300 ` +
              (menuOpen ? "opacity-0" : "opacity-100")
            }
          />

          <span
            className={
              `block h-0.5 w-7 ${isPolicyPage ? "bg-neutral-900" : "bg-white"} transition-transform duration-300 ` +
              (menuOpen ? "-translate-y-2 -rotate-45" : "")
            }
          />
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={
          "overflow-hidden transition-all duration-300 ease-in-out lg:hidden " +
          (menuOpen
            ? "mt-6 max-h-[500px] opacity-100"
            : "max-h-0 opacity-0")
        }
      >
        <nav className={`flex flex-col items-start gap-1 rounded-2xl border ${borderColor} ${isPolicyPage ? "bg-[#FCF8F5]" : "bg-black/30 backdrop-blur-sm"} px-6 py-6`}>
          {navItems.map((item, index) => {
            const isFirst = index === 0;

            const linkClass = isFirst
              ? `w-full py-2 font-[Poppins] text-base font-bold ${textColor} transition-opacity hover:opacity-70`
              : `w-full py-2 font-[Inter] text-base font-light ${textColor} transition-opacity hover:opacity-70`;

            return (
              <a
                key={item?.id}
                href={sectionHref(item.id)}
                className={linkClass}
              >
                {item.label}
              </a>
            );
          })}

          {/* Founder */}
          <a
            href={sectionHref("founder")}
            className={`w-full border-t ${isPolicyPage ? "border-neutral-900/20" : "border-white/20"} py-3 pt-4 font-[Inter] text-base font-normal ${textColor} transition-opacity hover:opacity-70`}
          >
            Preeti - Founder
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
