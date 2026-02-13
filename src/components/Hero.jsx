export default function Hero() {
  return (
    <section className="pt-24 bg-gradient-to-br from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Delicious Food Delivered
            <span className="text-orange-500"> To Your Door</span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg">
            Freshly cooked meals from the best chefs in town. Fast delivery and
            mouth-watering taste guaranteed.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition">
              Explore Menu
            </button>
            <button className="border border-orange-500 text-orange-500 px-6 py-3 rounded-full hover:bg-orange-50">
              Book Table
            </button>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="food"
          className="rounded-3xl shadow-lg"
        />
      </div>
    </section>
  );
}
