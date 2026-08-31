import { dishes } from "@/components/Data";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productid: string }>;
}) {
  const { productid } = await params;
  const productId = parseInt(productid);
  const dish = dishes.find((dish) => dish.id === productId);

  if (!dish) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-red-500 text-xl">
        Post not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2 gap-8 p-8">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover rounded-xl shadow-md"
        />

        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">{dish.name}</h1>
          <p className="text-gray-600 text-lg">{dish.description}</p>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
            <div>
              <p><span className="font-semibold">Category:</span> {dish.category}</p>
              <p><span className="font-semibold">Price:</span> {dish.price}</p>
              <p><span className="font-semibold">Rating:</span> ⭐ {dish.rating} ({dish.reviews} reviews)</p>
              <p><span className="font-semibold">Calories:</span> {dish.calories}</p>
              <p><span className="font-semibold">Protein:</span> {dish.protein}</p>
              <p><span className="font-semibold">Prep Time:</span> {dish.prepTime}</p>
              <p><span className="font-semibold">Spice Level:</span> {dish.spiceLevel}</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mt-4 text-gray-800">Ingredients</h2>
            <p className="text-gray-600">{dish.ingredients}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mt-4 text-gray-800">Preparation</h2>
            <p className="text-gray-600">{dish.preparation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}