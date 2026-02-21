 "use client";
import { useState } from "react";
import Link from "next/link";

const experiences = [
  { id: 1, title: "Eiffel Tower Skip-the-Line Tour", city: "Paris", category: "Tours", price: 49, rating: 4.8, reviews: 2341, image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=500", duration: "2 hours" },
  { id: 2, title: "Colosseum Guided Experience", city: "Rome", category: "History", price: 39, rating: 4.7, reviews: 1893, image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=500", duration: "3 hours" },
  { id: 3, title: "Santorini Sunset Cruise", city: "Santorini", category: "Cruises", price: 89, rating: 4.9, reviews: 987, image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=500", duration: "4 hours" },
  { id: 4, title: "Tokyo Street Food Tour", city: "Tokyo", category: "Food", price: 55, rating: 4.8, reviews: 1234, image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500", duration: "3 hours" },
  { id: 5, title: "New York Helicopter Tour", city: "New York", category: "Adventure", price: 199, rating: 4.9, reviews: 567, image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=500", duration: "30 mins" },
  { id: 6, title: "Dubai Desert Safari", city: "Dubai", category: "Adventure", price: 75, rating: 4.7, reviews: 3201, image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=500", duration: "6 hours" },
  { id: 7, title: "Bangkok Street Food Walk", city: "Bangkok", category: "Food", price: 35, rating: 4.6, reviews: 876, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500", duration: "2.5 hours" },
  { id: 8, title: "Machu Picchu Guided Trek", city: "Cusco", category: "Adventure", price: 120, rating: 4.9, reviews: 432, image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=500", duration: "8 hours" },
  { id: 9, title: "Athens Acropolis Tour", city: "Athens", category: "History", price: 45, rating: 4.7, reviews: 1567, image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=500", duration: "2 hours" },
];

const categories = ["All", "Tours", "History", "Cruises", "Food", "Adventure"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = experiences.filter((exp) => {
    const matchCategory = activeCategory === "All" || exp.category === activeCategory;
    const matchSearch = exp.title.toLowerCase().includes(search.toLowerCase()) || exp.city.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-orange-500">ExploreX</h1>
        <div className="flex gap-4 text-sm text-gray-600">
          <Link href="/" className="hover:text-orange-500">Home</Link>
          <Link href="/" className="hover:text-orange-500">Experiences</Link>
        </div>
      </nav>

      <div className="bg-orange-500 text-white py-16 px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Find Your Next Adventure</h2>
        <p className="text-lg mb-8 opacity-90">Book unforgettable experiences around the world</p>
        <div className="max-w-xl mx-auto flex gap-2">
          <input
            type="text"
            placeholder="Search cities, experiences..."
            className="flex-1 px-4 py-3 rounded-lg text-gray-800 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="bg-white text-orange-500 font-semibold px-6 py-3 rounded-lg hover:bg-orange-50">
            Search
          </button>
        </div>
      </div>

      <div className="px-6 py-6 flex gap-3 overflow-x-auto max-w-6xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full border transition whitespace-nowrap ${
              activeCategory === cat
                ? "bg-orange-500 text-white border-orange-500"
                : "border-orange-300 text-orange-500 hover:bg-orange-500 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="px-6 max-w-6xl mx-auto mb-4 text-gray-500 text-sm">
        Showing {filtered.length} experiences
      </div>

      <div className="px-6 pb-12 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((exp) => (
          <Link href={`/experiences/${exp.id}`} key={exp.id} className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img src={exp.image} alt={exp.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <span className="text-xs bg-orange-100 text-orange-500 px-2 py-1 rounded-full">{exp.category}</span>
              <h3 className="font-semibold text-gray-800 mt-2 text-lg">{exp.title}</h3>
              <p className="text-gray-500 text-sm mt-1">📍 {exp.city} · ⏱ {exp.duration}</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-yellow-400">★</span>
                <span className="text-sm font-medium">{exp.rating}</span>
                <span className="text-gray-400 text-sm">({exp.reviews} reviews)</span>
              </div>
              <div className="flex items-center justify-between mt-4">
                <p className="text-orange-500 font-bold text-lg">from ${exp.price}</p>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-orange-600 transition">
                  Book Now
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}