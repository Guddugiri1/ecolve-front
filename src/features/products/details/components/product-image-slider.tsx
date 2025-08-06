import ProductInformationSection from "./product-info";

export default function ProductPage() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-7xl flex flex-col md:flex-row gap-5">
        {/* Image Section */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <img
            src="https://picsum.photos/400/300"
            alt="10 Inch Round Compost Plates"
            className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-lg mb-4"
          />
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {[1, 2, 3, 4, 5].map((_, idx) => (
              <img
                key={idx}
                src="https://picsum.photos/80/80"
                alt={`Thumbnail ${idx + 1}`}
                className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg cursor-pointer hover:opacity-80"
              />
            ))}
          </div>
        </div>
          <ProductInformationSection />
      </div>
    </div>
  );
}