"use client";
import CourseSection from "@/components/courseSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <div id="courses">
        <CourseSection />
      </div>

      <Footer />
    </>
  );
}
