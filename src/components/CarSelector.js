import Image from "next/image";

export default function CarSelector({ cars, selectedCar, onCarSelect }) {
  if (selectedCar) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <h3 className="text-xl font-bold text-gray-900 mb-6">
        Select a Car to Rent
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cars.slice(0, 6).map((car) => (
          <div
            key={car.id}
            onClick={() => onCarSelect(car)}
            className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all"
          >
            <div className="relative h-32 bg-gray-100 rounded-lg mb-3">
              {car.image ? (
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-contain rounded-lg"
                  style={
                    car.name === "Ferrari 488 GTB"
                      ? { transform: "scaleX(-1)" }
                      : {}
                  }
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center rounded-lg">
                  <span className="text-gray-500 text-xs">No Image</span>
                </div>
              )}
            </div>

            <h4 className="font-semibold text-gray-900 text-sm mb-1">
              {car.name}
            </h4>
            <p className="text-xs text-gray-600 mb-2">{car.category}</p>
            <div className="text-blue-600 font-bold text-sm">
              {car.price}
              {car.period}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <a
          href="/#cars"
          className="text-blue-600 hover:text-blue-700 font-medium text-sm"
        >
          View All Cars →
        </a>
      </div>
    </div>
  );
}
