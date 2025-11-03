import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen bg-white flex flex-col pt-20"
    >
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-16 px-6 lg:px-12 py-16 flex-1 items-center max-w-7xl mx-auto w-full">
        {/* Left Content */}
        <div className="flex flex-col justify-center space-y-10">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-[0.9] tracking-tight">
              Premium
              <br />
              Car Rental
              <br />
              <span className="text-gray-700">in Malang</span>
            </h1>

            <p className="text-gray-600 text-xl leading-relaxed max-w-lg font-light">
              Don't deny yourself the pleasure of driving the best premium
              cars from around the world here and now
            </p>
          </div>

          {/* Car Brand Icons */}
          <div className="flex items-center space-x-5 flex-wrap gap-y-3">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer p-2">
              <Image
                src="/assets/porsche.png"
                alt="Porsche"
                width={32}
                height={32}
                quality={100}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer p-2">
              <Image
                src="/assets/lamborghini.jpg"
                alt="Lamborghini"
                width={32}
                height={32}
                quality={100}
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer p-2">
              <Image
                src="/assets/hyundai.jpg"
                alt="Hyundai"
                width={32}
                height={32}
                quality={100}
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer p-2">
              <Image
                src="/assets/ducati.png"
                alt="Ducati"
                width={32}
                height={32}
                quality={100}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right Content - Car Image */}
        <div className="flex items-center justify-center relative lg:justify-end">
          <div className="relative w-full max-w-2xl">
            <Image
              src="/assets/MobilKanan.png"
              alt="Premium Sports Car"
              width={700}
              height={500}
              className="w-full h-auto object-contain drop-shadow-2xl"
              priority
            />

            {/* Decorative Elements */}
            <div className="absolute top-16 right-12 w-5 h-5 bg-red-500 rounded-full animate-pulse"></div>
            <div className="absolute top-24 right-20 w-3 h-3 bg-blue-500 rounded-full"></div>
            <div className="absolute bottom-20 right-8 w-4 h-4 bg-yellow-400 rounded-full"></div>
            <div className="absolute top-12 left-16 w-3 h-3 bg-green-500 rounded-full animate-bounce"></div>
            <div className="absolute bottom-32 left-12 w-3 h-3 bg-purple-500 rounded-full"></div>

            {/* Background gradient circle */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full opacity-30 blur-3xl transform scale-125"></div>
          </div>
        </div>
      </main>
    </section>
  );
}