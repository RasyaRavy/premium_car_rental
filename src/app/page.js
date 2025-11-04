'use client';

import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import CarsSection from "../components/CarsSection";
import AboutSection from "../components/AboutSection";
import BlogSection from "../components/BlogSection";
import Footer from "../components/Footer";
import { cars } from "./rent/page";

export default function Beranda() {

  const blogPosts = [
    {
      id: 1,
      title: "Tips for Choosing Sports Cars for Beginners",
      excerpt:
        "Complete guide to choosing the right sports car for novice drivers.",
      author: "Ahmad Rizki",
      date: "October 15, 2024",
      category: "Tips & Tricks",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Premium Car Maintenance: What You Need to Know",
      excerpt: "How to maintain premium cars to keep them in prime condition.",
      author: "Sari Dewi",
      date: "October 12, 2024",
      category: "Maintenance",
      readTime: "7 min read",
    },
    {
      id: 3,
      title: "Best Destinations for Road Trips with Sports Cars",
      excerpt:
        "Explore amazing routes around Malang and East Java.",
      author: "Budi Santoso",
      date: "October 8, 2024",
      category: "Travel",
      readTime: "6 min read",
    },
  ];

  return (
    <div className="bg-white">
      <Header />
      <HeroSection />
      <CarsSection cars={cars} />
      <AboutSection />
      <BlogSection blogPosts={blogPosts} />
      <Footer />
    </div>
  );
}
