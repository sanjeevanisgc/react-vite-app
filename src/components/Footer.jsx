export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-2xl font-bold text-white">Foodie</h3>
          <p className="mt-3">Delicious food delivered fresh & fast.</p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2">
            <li>Home</li>
            <li>Menu</li>
            <li>Reviews</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Subscribe</h4>
          <input
            placeholder="Your email"
            className="mt-3 w-full p-3 rounded-lg text-black"
          />
        </div>
      </div>

      <p className="text-center text-gray-500 mt-10">
        © 2026 Foodie. All rights reserved.
      </p>
    </footer>
  );
}
