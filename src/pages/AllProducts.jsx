import SingleProduct from "../components/SingleProduct";
import useFetch from "../hooks/useFetch";

export default function AllProducts() {
  const { data = [], isLoading, isError, error } = useFetch(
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
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="border border-red-200 bg-red-50 text-red-700 p-4 rounded-xl">
          {String(error || "Something went wrong")}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        All Products
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((item) => (
          <SingleProduct
            key={item.id}
            category={item.category}
            description={item.description}
            id={item.id}
            image={item.image}
            price={item.price}
            count={item.rating?.count}
            rate={item.rating?.rate}
            title={item.title}
          />
        ))}
      </div>
    </div>
  );
}