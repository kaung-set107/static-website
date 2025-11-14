import CourseCard from "@/components/features/CoursesCardList";
import HeroSection from "@/components/features/HeroSection";
import { courses } from "../lib/data";
import Image from "next/image";
import React from "react";
import CoursesCardList from "@/components/features/CoursesCardList";
import AboutUs from "@/components/features/AboutUs";
import ContactUs from "@/components/features/Contact";
import Footer from "@/components/features/Footer";

const Index = () => {
  return (
    <>
      <HeroSection />
      <CoursesCardList courses={courses} />
      <AboutUs />
      <ContactUs />
      <Footer />  
    </>
  );
};

export default Index;
