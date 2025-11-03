'use client';

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

// Helper function untuk format currency yang konsisten
const formatCurrency = (amount) => {
  if (typeof amount !== 'number' || isNaN(amount)) return '0';
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

export default function RentCarPage() {
  const params = useParams(); // useParams hook untuk dynamic route
  const router = useRouter();
  const carId = params.carId; // Mengambil carId dari URL path
  
  const [isClient, setIsClient] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    licenseNumber: '',
    startDate: '',
    endDate: '',
    pickupLocation: 'Jl Premium IV No 18',
    additionalServices: []
  });

  // Data mobil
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

  // Set client-side rendering flag
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Set selected car berdasarkan carId dari URL params
  useEffect(() => {
    if (carId && isClient) {
      const car = cars.find((c) => c.id === parseInt(carId));
      if (car) {
        setSelectedCar(car);
      } else {
        // Redirect jika car tidak ditemukan
        router.push('/');
      }
    }
  }, [carId, isClient, router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      additionalServices: checked
        ? [...prev.additionalServices, name]
        : prev.additionalServices.filter((service) => service !== name),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    console.log('Selected car:', selectedCar);
    
    // Simulate API call
    setTimeout(() => {
      router.push('/rent/success');
    }, 1000);
  };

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

  if (!selectedCar) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <div className="pt-24 pb-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <div className="text-red-500">Car not found</div>
            <button 
              onClick={() => router.push('/')}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Back to Home
            </button>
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
              Rent {selectedCar.name}
            </h1>
            <p className="text-xl text-gray-600">
              Complete your rental booking for this amazing car
            </p>
          </div>

          {/* Car Info */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            {/* Car Image */}
            <div className="relative h-96 bg-gradient-to-br from-blue-50 to-gray-50 flex items-center justify-center">
              {selectedCar.image ? (
                <img
                  src={selectedCar.image}
                  alt={selectedCar.name}
                  className="max-w-[70%] h-auto object-contain"
                  style={selectedCar.name === "Ferrari 488 GTB" ? { transform: 'scaleX(-1)' } : {}}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
                  <span className="text-gray-600 text-lg">No Image Available</span>
                </div>
              )}
            </div>

            {/* Car Details */}
            <div className="p-6">
              <div className="mb-6">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                  {selectedCar.category}
                </span>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedCar.name}</h3>
                <div className="text-blue-600 font-bold text-2xl">
                  {selectedCar.price}{selectedCar.period}
                </div>
              </div>

              {/* Car Description */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Description</h4>
                <p className="text-gray-700 leading-relaxed">
                  Experience the ultimate driving pleasure with the {selectedCar.name}. This {selectedCar.category.toLowerCase()} combines exceptional performance, luxury, and cutting-edge technology to deliver an unforgettable driving experience. Perfect for special occasions, business trips, or when you simply want to enjoy the thrill of driving a premium vehicle.
                </p>
              </div>

              {/* Car Specifications */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg">
                    <span className="text-sm text-gray-600 block">Engine</span>
                    <span className="font-medium text-gray-900">{selectedCar.specs.engine}</span>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg">
                    <span className="text-sm text-gray-600 block">Power</span>
                    <span className="font-medium text-gray-900">{selectedCar.specs.power}</span>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg">
                    <span className="text-sm text-gray-600 block">Transmission</span>
                    <span className="font-medium text-gray-900">{selectedCar.specs.transmission}</span>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg">
                    <span className="text-sm text-gray-600 block">Seats</span>
                    <span className="font-medium text-gray-900">{selectedCar.specs.seats}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rental Form */}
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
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
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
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
                      min={formData.startDate || new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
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
                  📍 Lokasi pickup tetap di alamat ini dengan akses mudah dan parkir gratis
                </p>
              </div>

              {/* Additional Services */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Additional Services (Optional)
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="driver"
                      checked={formData.additionalServices.includes('driver')}
                      onChange={handleServiceChange}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div className="flex-1 flex justify-between">
                      <span className="text-gray-700">Professional Driver</span>
                      <span className="text-gray-900 font-medium">+Rp 500,000</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="insurance"
                      checked={formData.additionalServices.includes('insurance')}
                      onChange={handleServiceChange}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div className="flex-1 flex justify-between">
                      <span className="text-gray-700">Full Insurance Coverage</span>
                      <span className="text-gray-900 font-medium">+Rp 300,000</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="gps"
                      checked={formData.additionalServices.includes('gps')}
                      onChange={handleServiceChange}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div className="flex-1 flex justify-between">
                      <span className="text-gray-700">GPS Navigation</span>
                      <span className="text-gray-900 font-medium">+Rp 100,000</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="fuel"
                      checked={formData.additionalServices.includes('fuel')}
                      onChange={handleServiceChange}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div className="flex-1 flex justify-between">
                      <span className="text-gray-700">Full Tank Fuel</span>
                      <span className="text-gray-900 font-medium">+Rp 200,000</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Rental Summary */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Rental Summary
                </h3>

                <div className="space-y-4">
                  <div className="border-b border-gray-200 pb-4">
                    <h4 className="font-semibold text-gray-900">{selectedCar.name}</h4>
                    <p className="text-sm text-gray-600">{selectedCar.category}</p>
                    <div className="mt-2 text-lg font-bold text-blue-600">
                      {selectedCar.price}{selectedCar.period}
                    </div>
                  </div>

                  {formData.startDate && formData.endDate && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Rental Period:</span>
                        <span className="text-gray-900">
                          {Math.ceil(
                            (new Date(formData.endDate) - new Date(formData.startDate)) /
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
                            parseInt(selectedCar.price.replace(/[^\d]/g, "")) *
                              Math.ceil(
                                (new Date(formData.endDate) - new Date(formData.startDate)) /
                                  (1000 * 60 * 60 * 24)
                              )
                          )}
                        </span>
                      </div>
                    </div>
                  )}

                  {formData.additionalServices.length > 0 && (
                    <div className="border-t border-gray-200 pt-4">
                      <h5 className="font-medium text-gray-900 mb-2">Additional Services:</h5>
                      {formData.additionalServices.map((serviceId) => {
                        const servicePrices = {
                          driver: 500000,
                          insurance: 300000,
                          gps: 100000,
                          fuel: 200000,
                        };
                        const serviceNames = {
                          driver: "Professional Driver",
                          insurance: "Full Insurance Coverage",
                          gps: "GPS Navigation",
                          fuel: "Full Tank Fuel",
                        };
                        return (
                          <div key={serviceId} className="flex justify-between text-sm">
                            <span className="text-gray-600">{serviceNames[serviceId]}</span>
                            <span className="text-gray-900">+Rp {formatCurrency(servicePrices[serviceId])}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {formData.startDate && formData.endDate && (
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span className="text-gray-900">Total:</span>
                        <span className="text-blue-600">
                          Rp{" "}
                          {formatCurrency(
                            (() => {
                              const days = Math.ceil(
                                (new Date(formData.endDate) - new Date(formData.startDate)) /
                                  (1000 * 60 * 60 * 24)
                              );
                              const carPrice = parseInt(selectedCar.price.replace(/[^\d]/g, ""));
                              const servicesPrice = formData.additionalServices.reduce((total, serviceId) => {
                                const servicePrices = {
                                  driver: 500000,
                                  insurance: 300000,
                                  gps: 100000,
                                  fuel: 200000,
                                };
                                return total + (servicePrices[serviceId] || 0);
                              }, 0);
                              return carPrice * days + servicesPrice;
                            })()
                          )}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg mt-6"
              >
                Submit Rental Request
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}