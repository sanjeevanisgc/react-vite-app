export default function Features() {
  const features = [
    { title: "Fast Delivery", desc: "Get your food delivered in under 30 mins." },
    { title: "Fresh Ingredients", desc: "Only organic and fresh ingredients." },
    { title: "Best Chefs", desc: "Prepared by top professional chefs." },
  ];

  return (
    <section className="py-20 bg-orange-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Why Choose Us</h2>

        <div className="grid md:grid-cols-3 gap-10 mt-12">
          {features.map((f) => (
            <div key={f.title} className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold text-orange-500">{f.title}</h3>
              <p className="text-gray-600 mt-3">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
