import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  return (
    <div className="fixed left-0 z-50 md:left-2/4 md:-translate-x-2/4 md:top-10 w-full md:w-2/4 lg:w-1/4 p-4 bg-white/30 border-white md:border md:rounded-full shadow-lg">
      <ul className="flex justify-between">
        <li>
          <Link
            href="#home"
            className="hover:text-fifth hover:text-2xl duration-300 cursor-pointer"
          >
            Home
          </Link>
        </li>{' '}
        <li>
          <Link
            href="#about"
            className="hover:text-fifth hover:text-2xl duration-300 cursor-pointer"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="#services"
            className="hover:text-fifth hover:text-2xl duration-300 cursor-pointer"
          >
            Services
          </Link>
        </li>
        <li>
          <Link
            href="#contact"
            className="hover:text-fifth hover:text-2xl duration-300 cursor-pointer"
          >
            Contact
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
