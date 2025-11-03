import Image from "next/image";
import Link from "next/link";

export default function CarCard({ car }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-64 bg-gray-200">
        {car.image ? (
          <Image
            src={car.image}
            alt={car.name}
            fill
            quality={100}
            className="object-contain"
            style={car.name === "Ferrari 488 GTB" ? { transform: 'scaleX(-1)' } : {}}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
            <span className="text-gray-500 text-sm">
              Image Placeholder
            </span>
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700">
          {car.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {car.name}
        </h3>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-gray-600">
          <div>
            <span className="font-medium">Engine:</span>{" "}
            {car.specs.engine}
          </div>
          <div>
            <span className="font-medium">Power:</span>{" "}
            {car.specs.power}
          </div>
          <div>
            <span className="font-medium">Trans:</span>{" "}
            {car.specs.transmission}
          </div>
          <div>
            <span className="font-medium">Seats:</span>{" "}
            {car.specs.seats}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {car.price}
            </span>
            <span className="text-gray-600">{car.period}</span>
          </div>
          <Link 
            href={`/rent/${car.id}`}
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium inline-block text-center"
          >
            Rent Now
          </Link>
        </div>
      </div>
    </div>
  );
}