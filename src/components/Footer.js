import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 flex items-center justify-center">
                <Image 
                  src="/assets/Logo.png" 
                  alt="Logo Rentique" 
                  width={40} 
                  height={40}
                  quality={100}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-2xl">Rentique</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Leading premium car rental service provider in Malang.
              Delivering an unforgettable driving experience with the best car collection.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">
                <span className="text-sm">FB</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">
                <span className="text-sm">IG</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">
                <span className="text-sm">WA</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white">
                  Daily Rental
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Weekly Rental
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Monthly Rental
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Wedding Package
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Jl. Veteran No. 123</li>
              <li>Malang, Jawa Timur</li>
              <li>+62 812-3456-7890</li>
              <li>info@rentique.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Rentique. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}