// app/components/Header.tsx
"use client";

import React from "react";
import Link from "next/link";
// import Button
import { IconBookOpen } from "@/com/icons/regular";

import { useTranslations } from "next-intl";
import { useAppContext } from "./app/AppContext";

const Header = () => {
  const { locale } = useAppContext();

  return (
    <header className="sticky top-0 z-1">
      {/* Layout container */}
      <div className="container mx-auto flex items-center h-[80px] justify-between py-auto border-b bg-white/80 backdrop-blur-md">
        {/* 1. Logo Icon */}
        <Link href={`/${locale}`} className="flex flex-row">
          <IconBookOpen className="w-[50px] h-[50px] transition group-hover:-rotate-18" />
          <p className="text-[35px] font-bold pl-4">EduLearn</p>
        </Link>

        {/* 2. Navbar */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link href="/" className="">
            Home
          </Link>
          <Link href="/" className="">
            Courses
          </Link>
          <Link href="/" className="">
            Dashboard
          </Link>
        </nav>

        {/* 3. Others */}
        {/* 3.1. Language Switch */}
        {/* <LanguageSwitch /> */}

        {/* 3.2. Dashboard Button */}
        <Link href="/"></Link>

        {/* 3.3. Login Button */}
      </div>
    </header>
  );
};
export default Header;
