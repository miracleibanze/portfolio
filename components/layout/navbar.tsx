"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Navbar = ({ brandName }: { brandName: string }) => {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => {
    setOpenMenu((isOpen) => !isOpen);
  };
  const navigation = [
    { label: "Home", href: "#home" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "What I Bring", href: "#what-i-bring" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className="fixed top-0 right-0 left-0 z-100 mx-auto my-3 w-full max-w-7xl px-4 font-bold"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <nav
          aria-label="Main navigation"
          className="glass-panel flex w-full items-center justify-between rounded-full px-4 py-2 text-darkPrimary sm:py-3 md:px-8"
        >
          <h3 className="text-2xl font-bold tracking-wide">
            <a href="#home" className="flex min-h-11 items-center">
              {brandName}
              <span className="text-secondary">.</span>
            </a>
          </h3>
          <ul className="hidden list-none items-center gap-1 text-[15px] sm:flex">
            {navigation.map((item) => (
              <li
                key={item.href}
                className="transition-colors duration-200 hover:text-primary"
              >
                <a
                  href={item.href}
                  className="flex min-h-11 items-center rounded-full px-3 focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <motion.button
            type="button"
            className="flex size-11 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-primary sm:hidden"
            onClick={toggleMenu}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            aria-label={
              openMenu ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={openMenu}
            aria-controls={openMenu ? "dropMenu" : undefined}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={openMenu ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -35, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.8 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-center"
              >
                {openMenu ? <X size={24} /> : <Menu size={24} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </nav>

        <AnimatePresence initial={false}>
          {openMenu && (
            <motion.div
              id="dropMenu"
              initial={{ opacity: 0, scale: 0.94, x: 8, y: -8 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, x: 6, y: -5 }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              style={{ transformOrigin: "top right" }}
              className="glass-panel absolute right-8 top-full mt-3 min-w-64 rounded-2xl p-2 sm:hidden"
            >
              <ul>
                {navigation.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: 0.035 * index,
                    }}
                    className="text-[15px]"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpenMenu(false)}
                      className="flex min-h-11 items-center rounded-xl px-3 transition-colors duration-200 hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
