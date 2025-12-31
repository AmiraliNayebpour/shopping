import SingleProduct from "../components/SingleProduct";
import useRandomProducts from "../hooks/useRandomProducts";

export default function Home() {
  const { popular, discounted, isLoading, isError, error } = useRandomProducts(
    "https://fakestoreapi.com/products"
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <span className="text-lg font-medium text-gray-600">Loading...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center mt-10 text-red-500 font-medium">
        {String(error)}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" dir="rtl">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
        محصولات پرطرفدار
      </h1>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            ⭐ محصولات محبوب
          </h2>
          <span className="text-sm text-gray-500">Top rated by users</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {popular.map((item) => (
            <SingleProduct
              key={item.id}
              {...item}
              rate={item.rating?.rate}
              count={item.rating?.count}
            />
          ))}
        </div>
      </section>

      <hr className="my-12 border-gray-200" />
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            🔥 محصولات تخفیف دار
          </h2>
          <span className="text-sm text-gray-500">Most reviewed items</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {discounted.map((item) => (
            <SingleProduct key={item.id} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
}
