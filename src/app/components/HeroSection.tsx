// src/components/HeroSection.tsx
"use client";

import React from "react";
import Link from "next/link";

import { Button } from "@/com/ui/Button";
import { Card, CardContent } from "@/com/ui/Card";

import {
  IconPlay,
  IconArrowRight,
  IconUsers,
  IconBookOpen,
  IconGraduationCap,
} from "@/com/icons/regular";

const HeroSection = () => {
  const stats = [
    { id: 1, icon: IconUsers, label: "Students", value: "50,000+" },
    { id: 2, icon: IconBookOpen, label: "Courses", value: "1,200+" },
    { id: 3, icon: IconGraduationCap, label: "Instructors", value: "300+" },
  ];
  return (
    // Hero Section
    <section className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="container mx-auto px-4">
        {/* 1. Header */}
        <div className="max-w-4xl mx-auto text-center">
          {/* 1.1. Header Title */}
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-black">
            Learn Without Limits
          </h1>

          {/* 1.2. Header subtitle */}
          <p className="text-xl text-black mb-8 max-w-2xl mx-auto">
            Discover thousands of courses from expert instructors <br /> and
            advance your career
          </p>

          {/* 1.3. Header Button */}
          <p className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* 1.3.1. Header Left Button */}
            <Button size="lg" className="bg-gray-500 shadow-black text-lg px-8">
              <IconPlay className="w-5 h-5 mr-2" />
              Start Learning Today
            </Button>

            {/* 1.3.2. Header Right Button */}
            <Link href="/courses">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 border-primary/20"
              >
                View All Courses
                <IconArrowRight className="w-7 h-7 ml-2" />
              </Button>
            </Link>
          </p>
        </div>
      </div>

      {/* 2. Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="text-center bg-background/50 backdrop-blur border-0 shadow-card"
          >
            <CardContent className="pt-8 pb-6">
              {/* 2.1. Stat icon*/}
              <stat.icon className="h-8 w-8 mx-auto mb-4 text-black font-bold" />

              {/* 2.2. Stat value */}
              <div className="text-3xl font-bold mb-2">{stat.value}</div>

              {/* 2.3. Stat lable */}
              <div className="text-black">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
