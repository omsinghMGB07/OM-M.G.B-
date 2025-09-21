"use client"
import React from "react";
import { assets} from "@/assets/assets";
import Link from "next/link"
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";

const Navbar = () => {

  const { isSeller, router } = useAppContext();

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 border-b border-gray-300 text-gray-700">
      <div className="cursor-pointer w-28 md:w-32" onClick={() => router.push('/')}>
        <h1 className="font-bold text-2xl text-red-600 hover:text-gray-900 transition w-28 md:w-32">OM M.G.B</h1>
      {/* <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRayVGYC55LYRKiIhbgxWjGxFQ53bK93MZZ2g&s" alt="" /> */}
      </div>
      {/* <Image
        className="cursor-pointer w-28 md:w-32"
        onClick={() => router.push('/')}
        src={assets.logo}
        alt="logo"
      /> */}
      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link href="/" className="text-red-600 hover:text-gray-900 text-xs border px-4 py-1.5 rounded-full transition">
          Home
        </Link>
        <Link href="/all-products" className="text-red-600 hover:text-gray-900 text-xs border px-4 py-1.5 rounded-full transition">
          Shop
        </Link>
        <Link href="/" className="text-red-600 hover:text-gray-900 text-xs border px-4 py-1.5 rounded-full transition">
          About Us
        </Link>
        <Link href="/" className="text-red-600 hover:text-gray-900 text-xs border px-4 py-1.5 rounded-full transition">
          Contact
        </Link>

        {isSeller && <button onClick={() => router.push('/seller')} className="text-xs border px-4 py-1.5 rounded-full">Seller Dashboard</button>}

      </div>

      <ul className="hidden md:flex items-center gap-4 ">
        <Image className="w-4 h-4" src={assets.search_icon} alt="search icon" />
        <button className="flex items-center gap-2 hover:text-gray-900 transition">
          <Image src={assets.user_icon} alt="user icon" />
          Account
        </button>
      </ul>

      <div className="flex items-center md:hidden gap-3">
        {isSeller && <button onClick={() => router.push('/seller')} className="text-xs border px-4 py-1.5 rounded-full">Seller Dashboard</button>}
        <button className="flex items-center gap-2 hover:text-gray-900 transition">
          <Image src={assets.user_icon} alt="user icon" />
          Account
        </button>
      </div>
    </nav>
  );
};

export default Navbar;