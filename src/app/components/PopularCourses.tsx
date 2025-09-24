// src/components/PopularCourses.tsx
"use client";

import React from "react";
import Link from "next/link";

import { Button } from "./ui/Button";
import { IconArrowRight } from "@/com/icons/regular";

const PopularCourses = () => {
  return (
    <section className="py-20">
      {/* Popular Courses */}
      <div className="container mx-auto px-4">
        {/* 1. Header */}
        <div className="text-center mb-12">
          {/* 1.1. Course Header Title */}
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Popular Courses
          </h2>

          {/* 1.2. Course Header Summary */}
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our most popular courses designed by industry experts
          </p>
        </div>

        {/* 2. Courses */}
        <div className="grid grid-cols-1 md:grid-cols-2 mx-auto"></div>

        {/* 3. View All Courses Button */}
        <div className="text-center">
          <Link href="/courses">
            <Button size="lg" variant="outline" className="border-primary/20">
              View All Courses
              <IconArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
export default PopularCourses;
