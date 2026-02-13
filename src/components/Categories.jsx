const items = [
  { title: "Pizza", img: "https://images.unsplash.com/photo-1548365328-8b849e6dcb73" },
  { title: "Burgers", img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { title: "Desserts", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b" },
  { title: "Healthy", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd" },
];

export default function Categories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Popular Categories
        </h2>
        <p className="text-gray-600 mt-3">
          Choose your favorite food category
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-12">
          {items.map((item) => (
            <div key={item.title} className="group cursor-pointer">
              <img
                src={item.img}
                alt={item.title}
                className="rounded-2xl h-48 w-full object-cover group-hover:scale-105 transition"
              />
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
