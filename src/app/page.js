'use client';

import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import CarsSection from "../components/CarsSection";
import AboutSection from "../components/AboutSection";
import BlogSection from "../components/BlogSection";
import Footer from "../components/Footer";

export default function Beranda() {
  const cars = [
    {
      id: 1,
      name: "Porsche 911 Turbo S",
      category: "Sports Car",
      price: "Rp 2,500,000",
      period: "/hari",
      image: "/assets/Porsche 911 Turbo S.avif",
      specs: {
        engine: "3.8L Twin-Turbo",
        power: "640 HP",
        transmission: "8-Speed PDK",
        seats: "2+2",
      },
    },
    {
      id: 2,
      name: "Lamborghini Huracán",
      category: "Supercar",
      price: "Rp 3,200,000",
      period: "/hari",
      image: "/assets/Lamborghini Huracán.png",
      specs: {
        engine: "5.2L V10",
        power: "610 HP",
        transmission: "7-Speed DCT",
        seats: "2",
      },
    },
    {
      id: 3,
      name: "BMW M4 Competition",
      category: "Sports Coupe",
      price: "Rp 1,800,000",
      period: "/hari",
      image: "/assets/BMW M4 Competition.png",
      specs: {
        engine: "3.0L Twin-Turbo",
        power: "503 HP",
        transmission: "8-Speed Auto",
        seats: "4",
      },
    },
    {
      id: 4,
      name: "Mercedes-AMG GT R",
      category: "Sports Car",
      price: "Rp 2,800,000",
      period: "/hari",
      image: "/assets/Mercedes-AMG GT R.png",
      specs: {
        engine: "4.0L Twin-Turbo V8",
        power: "577 HP",
        transmission: "7-Speed DCT",
        seats: "2",
      },
    },
    {
      id: 5,
      name: "Audi R8 V10",
      category: "Supercar",
      price: "Rp 3,500,000",
      period: "/hari",
      image: "/assets/Audi R8 V10.png",
      specs: {
        engine: "5.2L V10",
        power: "602 HP",
        transmission: "7-Speed DCT",
        seats: "2",
      },
    },
    {
      id: 6,
      name: "Ferrari 488 GTB",
      category: "Supercar",
      price: "Rp 4,500,000",
      period: "/hari",
      image: "/assets/Ferrari 488 GTB.png",
      specs: {
        engine: "3.9L Twin-Turbo V8",
        power: "661 HP",
        transmission: "7-Speed DCT",
        seats: "2",
      },
    },
    {
      id: 7,
      name: "McLaren 720S",
      category: "Supercar",
      price: "Rp 4,200,000",
      period: "/hari",
      specs: {
        engine: "4.0L Twin-Turbo V8",
        power: "710 HP",
        transmission: "7-Speed DCT",
        seats: "2",
      },
    },
    {
      id: 8,
      name: "Nissan GT-R Nismo",
      category: "Sports Car",
      price: "Rp 2,200,000",
      period: "/hari",
      specs: {
        engine: "3.8L Twin-Turbo V6",
        power: "600 HP",
        transmission: "6-Speed DCT",
        seats: "4",
      },
    },
    {
      id: 9,
      name: "Corvette C8 Stingray",
      category: "Sports Car",
      price: "Rp 2,000,000",
      period: "/hari",
      specs: {
        engine: "6.2L V8",
        power: "495 HP",
        transmission: "8-Speed DCT",
        seats: "2",
      },
    },
    {
      id: 10,
      name: "Aston Martin Vantage",
      category: "Sports Car",
      price: "Rp 3,000,000",
      period: "/hari",
      specs: {
        engine: "4.0L Twin-Turbo V8",
        power: "503 HP",
        transmission: "8-Speed Auto",
        seats: "2",
      },
    },
    {
      id: 11,
      name: "Bentley Continental GT",
      category: "Luxury Coupe",
      price: "Rp 3,800,000",
      period: "/hari",
      specs: {
        engine: "6.0L Twin-Turbo W12",
        power: "626 HP",
        transmission: "8-Speed DCT",
        seats: "4",
      },
    },
    {
      id: 12,
      name: "Maserati MC20",
      category: "Supercar",
      price: "Rp 4,000,000",
      period: "/hari",
      specs: {
        engine: "3.0L Twin-Turbo V6",
        power: "621 HP",
        transmission: "8-Speed DCT",
        seats: "2",
      },
    },
  ];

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
