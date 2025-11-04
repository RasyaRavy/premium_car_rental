"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import CarSelector from "../../components/CarSelector";

// Helper function untuk format currency yang konsisten
const formatCurrency = (amount) => {
  if (typeof amount !== "number" || isNaN(amount)) return "0";
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

// Data mobil - sumber data utama
export const cars = [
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

// Additional services list
export const additionalServicesList = [
  { id: "driver", name: "Professional Driver", price: 500000 },
  { id: "insurance", name: "Full Insurance Coverage", price: 300000 },
  { id: "gps", name: "GPS Navigation", price: 100000 },
  { id: "fuel", name: "Full Tank Fuel", price: 200000 },
];

function RentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const carId = searchParams.get("carId");
  const [isClient, setIsClient] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    licenseNumber: "",
    startDate: "",
    endDate: "",
    pickupLocation: "Jl Premium IV No 18",
    additionalServices: [],
  });

  const [selectedCar, setSelectedCar] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceChange = (serviceId) => {
    setFormData((prev) => ({
      ...prev,
      additionalServices: prev.additionalServices.includes(serviceId)
        ? prev.additionalServices.filter((id) => id !== serviceId)
        : [...prev.additionalServices, serviceId],
    }));
  };

  const handleCarSelect = (car) => {
    setSelectedCar(car);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Hitung total pembayaran
    const days = formData.startDate && formData.endDate 
      ? Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))
      : 0;
    
    const carPrice = selectedCar ? parseInt(selectedCar.price.replace(/[^\d]/g, "")) : 0;
    const servicesPrice = formData.additionalServices.reduce((total, serviceId) => {
      const service = additionalServicesList.find((s) => s.id === serviceId);
      return total + (service ? service.price : 0);
    }, 0);
    
    const totalPrice = carPrice * days + servicesPrice;
    
    // Buat object booking
    const bookingData = {
      id: Date.now(), // ID unik berdasarkan timestamp
      bookingDate: new Date().toISOString(),
      customer: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        licenseNumber: formData.licenseNumber,
      },
      car: selectedCar,
      rental: {
        startDate: formData.startDate,
        endDate: formData.endDate,
        days: days,
        pickupLocation: formData.pickupLocation,
      },
      additionalServices: formData.additionalServices.map(serviceId => {
        const service = additionalServicesList.find(s => s.id === serviceId);
        return service;
      }),
      pricing: {
        carPrice: carPrice,
        carTotal: carPrice * days,
        servicesTotal: servicesPrice,
        total: totalPrice,
      },
      status: "pending"
    };
    
    // Simpan ke localStorage
    try {
      // Ambil data booking yang sudah ada
      const existingBookings = JSON.parse(localStorage.getItem('carBookings') || '[]');
      
      // Tambahkan booking baru
      existingBookings.push(bookingData);
      
      // Simpan kembali ke localStorage
      localStorage.setItem('carBookings', JSON.stringify(existingBookings));
      
      // Simpan juga booking terakhir untuk ditampilkan di success page
      localStorage.setItem('latestBooking', JSON.stringify(bookingData));
      
      console.log("Booking saved to localStorage:", bookingData);
      
      // Redirect ke success page
      setTimeout(() => {
        router.push("/rent/success");
      }, 500);
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      alert("Terjadi kesalahan saat menyimpan data. Silakan coba lagi.");
    }
  };

  // Set client-side rendering flag
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Set selected car berdasarkan carId dari URL
  useEffect(() => {
    if (carId) {
      const car = cars.find((c) => c.id === parseInt(carId));
      setSelectedCar(car);
    }
  }, [carId]);

  const calculateTotal = () => {
    if (!selectedCar || !formData.startDate || !formData.endDate) return 0;

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    const carPrice = parseInt(selectedCar.price.replace(/[^\d]/g, ""));
    const servicesPrice = formData.additionalServices.reduce(
      (total, serviceId) => {
        const service = additionalServicesList.find((s) => s.id === serviceId);
        return total + (service ? service.price : 0);
      },
      0
    );

    return carPrice * days + servicesPrice;
  };

  // Prevent hydration mismatch
  if (!isClient) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <div className="pt-24 pb-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <div className="text-gray-500">Loading...</div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

      <div className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Rent Your Dream Car
            </h1>
            <p className="text-xl text-gray-600">
              Fill out the form below to complete your rental booking
            </p>
          </div>

          {/* Car Selection */}
          <CarSelector
            cars={cars}
            selectedCar={selectedCar}
            onCarSelect={handleCarSelect}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Rental Information
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Driver License Number *
                      </label>
                      <input
                        type="text"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter license number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your complete address"
                    />
                  </div>

                  {/* Rental Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Rental Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Start Date *
                        </label>
                        <input
                          type="date"
                          name="startDate"
                          value={formData.startDate}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          End Date *
                        </label>
                        <input
                          type="date"
                          name="endDate"
                          value={formData.endDate}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lokasi Pickup
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        readOnly
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 cursor-not-allowed"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                        <svg
                          className="w-5 h-5 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      📍 Lokasi pickup tetap di alamat ini dengan akses mudah
                      dan parkir gratis
                    </p>
                  </div>

                  {/* Additional Services */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Additional Services
                    </h3>
                    <div className="space-y-3">
                      {additionalServicesList.map((service) => (
                        <label
                          key={service.id}
                          className="flex items-center space-x-3 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={formData.additionalServices.includes(
                              service.id
                            )}
                            onChange={() => handleServiceChange(service.id)}
                            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <div className="flex-1 flex justify-between">
                            <span className="text-gray-700">
                              {service.name}
                            </span>
                            <span className="text-gray-900 font-medium">
                              +Rp {formatCurrency(service.price)}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
                  >
                    Submit Rental Request
                  </button>
                </form>
              </div>
            </div>
            {/* Summary Section */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Rental Summary
                </h3>

                {selectedCar ? (
                  <div className="space-y-4">
                    <div className="border-b border-gray-200 pb-4">
                      <h4 className="font-semibold text-gray-900">
                        {selectedCar.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {selectedCar.category}
                      </p>
                      <div className="mt-2 text-lg font-bold text-blue-600">
                        {selectedCar.price}
                        {selectedCar.period}
                      </div>
                    </div>

                    {formData.startDate && formData.endDate && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Rental Period:</span>
                          <span className="text-gray-900">
                            {Math.ceil(
                              (new Date(formData.endDate) -
                                new Date(formData.startDate)) /
                                (1000 * 60 * 60 * 24)
                            )}{" "}
                            days
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Car Rental:</span>
                          <span className="text-gray-900">
                            Rp{" "}
                            {formatCurrency(
                              parseInt(
                                selectedCar.price.replace(/[^\d]/g, "")
                              ) *
                                Math.ceil(
                                  (new Date(formData.endDate) -
                                    new Date(formData.startDate)) /
                                    (1000 * 60 * 60 * 24)
                                )
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {formData.additionalServices.length > 0 && (
                      <div className="border-t border-gray-200 pt-4">
                        <h5 className="font-medium text-gray-900 mb-2">
                          Additional Services:
                        </h5>
                        {formData.additionalServices.map((serviceId) => {
                          const service = additionalServicesList.find(
                            (s) => s.id === serviceId
                          );
                          return (
                            <div
                              key={serviceId}
                              className="flex justify-between text-sm"
                            >
                              <span className="text-gray-600">
                                {service?.name}
                              </span>
                              <span className="text-gray-900">
                                +Rp {formatCurrency(service?.price || 0)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span className="text-gray-900">Total:</span>
                        <span className="text-blue-600">
                          Rp {formatCurrency(calculateTotal())}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No car selected</p>
                    <a
                      href="/#cars"
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Browse Cars →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
export default function RentPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-gray-50 min-h-screen">
          <Header />
          <div className="pt-24 pb-16">
            <div className="max-w-6xl mx-auto px-6 text-center">
              <div className="text-gray-500">Loading...</div>
            </div>
          </div>
          <Footer />
        </div>
      }
    >
      <RentPageContent />
    </Suspense>
  );
}
