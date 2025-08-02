// app/products/page.tsx

'use client';
import Link from 'next/link';

export const dishes = [
  {
    id: 1,
    name: "Grilled Salmon",
    image: "https://images.unsplash.com/photo-1707576517985-a2e912cca325?q=80",
    description: "Delicious grilled salmon served with fresh veggies.",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1649688423692-308d2fc1027d?q=80",
    description: "Classic Margherita pizza topped with basil and mozzarella.",
  },
  {
    id: 3,
    name: "Caesar Salad",
    image: "https://images.unsplash.com/photo-1633368475182-7c4773552630?q=80",
    description: "Crisp romaine with parmesan, croutons, and Caesar dressing.",
  },
  {
    id: 4,
    name: "Spaghetti Bolognese",
     image:
      "https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Traditional Italian pasta with rich, meaty tomato sauce.", 
  },
  {
    id: 5,
    name: "Cheeseburger",
    image:
      "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Juicy beef patty topped with melted cheese, lettuce, and tomato.",
  },
  {
    id: 6,
    name: "Grilled Chicken",
    image:
      "https://images.unsplash.com/photo-1597652096872-658bf24731ec?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Perfectly grilled chicken breast with a side of mashed potatoes.",
 
  },
  {
    id: 7,
    name: "Sushi Platter", 
    image:
      "https://images.unsplash.com/photo-1625937751876-4515cd8e78bd?q=80&w=1898&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "A variety of fresh sushi rolls served with soy sauce and wasabi.",
   
  },
  {
    id: 8,
    name: "Pancakes",
    image:
      "https://images.unsplash.com/photo-1450152021501-598b36b17449?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Fluffy pancakes topped with syrup and fresh berries.",
    
  },
  {
    id: 9,
    name: "Chocolate Lava Cake",
    image:
      "https://images.unsplash.com/photo-1673551490243-f29547426841?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Rich chocolate cake with a gooey molten center, served with ice cream.",
    
  },
  {
    id: 10,
    name: "Avocado Toast",
    image:
      "https://images.unsplash.com/photo-1623691751811-25db777cb59a?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Fresh avocado on toasted sourdough bread with a sprinkle of chili flakes.",
     
  },
  {
    id: 11,
    name: "Seafood Paella",
    image:
      "https://images.unsplash.com/photo-1623961990059-28356e226a77?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Traditional Spanish dish with rice, shrimp, mussels, and saffron also spices.",
    
  },
  {
    id: 12,
    name: "Vegetable Stir Fry",
    image:
      "https://images.unsplash.com/photo-1503146234394-631200675614?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Healthy stir-fried vegetables with a savory soy and ginger sauce spices and also flavours.",
   
  }
 ];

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

