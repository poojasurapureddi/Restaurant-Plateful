// app/products/page.tsx

'use client';
import Link from 'next/link';
import { dishes } from '@/components/Data';

export default function ProductList() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Our Dishes</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <Link key={dish.id} href={`/products/${dish.id}`}>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4 space-y-2">
                  <h2 className="text-xl font-semibold text-gray-800">{dish.name}</h2>
                  <p className="text-gray-600 text-sm">{dish.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}