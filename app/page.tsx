"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../app/components/Navbar";

export default function HomePage() {

  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const router = useRouter();

  const handleGetStarted = () => {
    if (isLoggedIn) {
      router.push("/resume"); 
    } else {
      router.push("/login");  
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <Image
        src="/Background.svg"
        alt="Background"
        fill
        priority
        className="object-cover -z-20"
      />

      <Navbar/>
<header

  className="relative w-full min-h-[600px] md:min-h-[700px] text-white pt-24 md:pt-36"
>
  <Image
    fill
    className="object-cover -z-10"
    alt="Hero background"
    src="/bg-image.jpg"
    priority
  />

  <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between h-full max-w-6xl mx-auto px-4 md:px-12 gap-6">
    <div className="max-w-xl text-center md:text-left order-2 md:order-1">
      <div className="flex items-center justify-center md:justify-start gap-2 bg-white/10 px-4 py-2 rounded-full w-fit mb-6">
        <Image
          src="/users1.png"
          alt="Trusted users"
          width={40}
          height={20}
          className="rounded-full"
        />
        <p className="text-xs sm:text-sm text-white">
          Trusted by 35,000+ people
        </p>
      </div>

      <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 leading-snug">
        The Future of Career <br /> Planning is here
      </h1>

      <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6">
        “Navigate your future with expert insights, industry trends, 
        and detailed career roadmaps.”
      </p>

      <Link
        href="/resume"
        className="px-8 py-4 rounded-xl bg-[#0077b6] text-white text-lg md:text-xl font-bold hover:bg-[#0096c7]"
      >
        Get Started with your Career Path
      </Link>
    </div>

<div className="relative w-[240px] sm:w-[300px] md:w-[400px] order-1 md:order-2 mb-6 md:mb-0 flex justify-end">
  <div className="relative bg-[#FFF9C4] shadow-lg rounded-2xl p-6 w-[260px] text-center">
    <div className="absolute top-2 right-2 text-xs font-semibold bg-black text-white rounded-full px-3 py-1">
      Satisfaction Rate 93.5%
    </div>
    <Image
      src="/youngman.png"
      alt="Satisfaction"
      width={150}
      height={120}
      className="mx-auto"
    />
    <p className="mt-3 text-sm font-medium text-[#000000cc]">
      1.2 Million Students already found their Career
    </p>
  </div>
</div>

  </div>

  <div className="absolute bottom-12 left-12 text-white">
    <p className="font-semibold text-lg md:text-2xl">Get Updates Live</p>
  </div>
  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center text-white">
    <p className="text-sm">Newsletter</p>
    <p className="text-lg">Latest Job Trends</p>
  </div>
  <div className="absolute bottom-12 right-12 text-white text-right">
    <p className="text-sm">Achievements</p>
    <p className="text-lg">Read our Success Stories</p>
  </div>
</header>

      <section
        id="career-guidance"
        className="py-20 px-4 md:px-12 lg:px-24 bg-[#ebfcff]"
      >
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-[#000000cc]">
            Discover and Build In-Demand Career Skills
          </h2>
          <p className="text-[#00000099] mt-4 text-base md:text-lg italic">
            <span className="font-semibold">Enhance Your </span>
            <span className="font-bold">Potential </span>
            <span className="font-semibold">Through </span>
            <span className="font-bold">Skill Development</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-2xl shadow p-8 flex flex-col md:flex-row items-center gap-6">
            <Image
              src="/fro_bac.png"
              alt="Frontend backend"
              width={250}
              height={200}
              className="object-contain"
            />
            <div className="flex-1">
              <p className="text-[#00add0] font-semibold">
                Let’s see what we got
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#000000cc] mt-2">
                Explore Relevant Career Skills
              </h3>
              <p className="text-[#00000099] mt-4 text-sm md:text-base">
                In today’s dynamic job market, acquiring the right skills is key
                to staying competitive. This section helps you identify and
                develop essential skills across industries.
              </p>
              <span className="inline-block mt-4 px-4 py-1 text-green-600 border border-green-600 rounded-md text-sm font-semibold">
                Updated
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-8 flex flex-col md:flex-row items-center gap-6">
            <Image
              src="/lettering.png"
              alt="Skill illustration"
              width={250}
              height={200}
              className="object-contain"
            />
            <div className="flex-1">
              <p className="text-[#00add0] font-semibold">
                Transform with Skill Training
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#000000cc] mt-2">
                Unlock Growth Through Skill Development Opportunities
              </h3>
              <p className="text-[#00000099] mt-4 text-sm md:text-base">
                Build your expertise through targeted skill training. Unlock
                opportunities and shape your future success.
              </p>
              <span className="inline-block mt-4 px-4 py-1 text-green-600 border border-green-600 rounded-md text-sm font-semibold">
                Updated
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-8 flex flex-col md:flex-row items-center gap-6 lg:col-span-2">
            <Image
              src="/db.png"
              alt="Database illustration"
              width={250}
              height={200}
              className="object-contain"
            />
            <div className="flex-1">
              <p className="text-[#00add0] font-semibold">
                Enhance your Knowledge with
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#000000cc] mt-2">
                Access Comprehensive Educational Resources
              </h3>
              <p className="text-[#00000099] mt-4 text-sm md:text-base">
                Explore a wide range of learning materials, tools, and guides to
                enhance your knowledge. From study aids to expert articles,
                these resources are designed to support your academic and
                personal growth.
              </p>
              <span className="inline-block mt-4 px-4 py-1 text-green-600 border border-green-600 rounded-md text-sm font-semibold">
                Updated
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-center my-20">
        
<Link
  href="/resume"
  className="px-8 py-4 rounded-xl bg-[#0077b6] text-white text-xl font-bold hover:bg-[#0096c7]"
>
  Get Started
</Link>
      </div>

      <footer
        id="contact"
        className="bg-[#0077b6] text-white py-12 px-6 md:px-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg font-semibold">Call Our helpline</p>
            <p className="mt-1 text-sm">
              Got career-related questions? Talk to our experts.
            </p>
            <p className="text-lg font-bold mt-2">+91 9876543210</p>
          </div>
          <div className="md:text-right">
            <p className="text-xl font-semibold">Contact Us</p>
            <p>9, stamp colony</p>
            <p>Chennai - 987 002</p>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-6">
          <Image src="/letter.png" alt="Mail" width={24} height={24} />
          <a href="mailto:stamp@gmail.com" className="underline">
            stamp@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
};