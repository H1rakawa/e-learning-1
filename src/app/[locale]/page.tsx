// Homepage
import React from "react";

import Header from "@/com/Header";
import HeroSection from "@/com/HeroSection";
import PopularCourses from "@/com/PopularCourses";

export default function Homepage() {
  return (
    <div className="">
      {/* 1. Header */}
      <Header />

      <main>
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Popular Courses */}
        <PopularCourses />
      </main>
    </div>
  );
}
