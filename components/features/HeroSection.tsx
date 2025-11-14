"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Img2 from "../../public/img2.gif";
import { useTheme } from "next-themes";

export default function HeroSection() {
  const { theme } = useTheme();
  return (
    <section className="relative overflow-hidden" id="home">
      {/* Background wave shape */}
      <div className="absolute inset-0">
        <svg
          className={theme==='dark' ? "absolute bottom-0 left-0 w-full text-gray-900" :"absolute bottom-0 left-0 w-full text-blue-100"}
          viewBox="0 0 1440 320"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="currentColor"
            d="M0,224L48,213.3C96,203,192,181,288,165.3C384,149,480,139,576,149.3C672,160,768,192,864,192C960,192,1056,160,1152,133.3C1248,107,1344,85,1392,74.7L1440,64V320H0Z"
          ></path>
        </svg>
      </div>

      <div className="relative container mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 text-center md:text-left z-10"
        >
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight text-gray-800 mb-4">
            Learn <span className="text-blue-600">Anything</span>, Anytime,{" "}
            <br /> From{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Anywhere
            </span>
          </h1>

          <p className="text-gray-600 text-lg mb-6">
            Join thousands of learners and explore top-rated courses crafted by
            industry experts. Level up your skills today with our online
            learning platform.
          </p>

          {/* Search Bar */}
          <div className="flex items-center bg-white shadow-lg rounded-full p-2 w-full max-w-md mx-auto md:mx-0 mb-6">
            <input
              type="text"
              placeholder="Search for courses..."
              className="flex-grow px-4 py-2 outline-none rounded-l-full text-gray-700"
            />
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-all">
              Search
            </button>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all">
              Explore Courses
            </button>
            <button className="px-6 py-3 rounded-full border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition-all">
              Become an Instructor
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        {/* <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 flex justify-center relative"
        >
          <div className="relative w-[380px] h-[380px] md:w-[480px] md:h-[480px]">
            <div className="absolute inset-0  rounded-full blur-3xl opacity-30"></div>
            <Image
              src={Img2}
              alt="Online Learning Illustration"
              fill
              className="object-contain relative z-10"
            />
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}
