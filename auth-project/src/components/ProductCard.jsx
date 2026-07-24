import { Heart, Star, ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const ProductCard = ({ product, isIncart }) => {
  let { setCartItem, increamentQuantity, decreamentQuantity } = useContext(Auth);

  const addCart = () => {
    setCartItem((prev) => [...prev, { ...product, quantity: 1 }]);
    toast.success("Product Added to the cart!!!");
  };

  return (
    <div className="group relative max-w-sm overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800">
      {/* Wishlist */}
      <button className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 shadow-md transition hover:bg-red-50 dark:bg-gray-700">
        <Heart className="h-5 w-5 text-gray-500 hover:fill-red-500 hover:text-red-500 dark:text-gray-300" />
      </button>

      {/* Image */}
      <div className="flex h-72 items-center justify-center overflow-hidden bg-gray-100 p-6 dark:bg-gray-700">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">
        {/* Category */}
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="mt-2 line-clamp-2 truncate text-lg font-bold text-gray-800 dark:text-gray-100">
          {product.title}
        </h2>

        {/* Description */}
        <p className="line-clamp-2 text-sm text-gray-500 dark:text-gray-300">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="ml-1 text-sm font-medium dark:text-gray-100">
              {product.rating.rate}
            </span>
          </div>

          <span className="text-sm text-gray-400 dark:text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-green-600">
              ${product.price}
            </span>
          </div>

          {isIncart ? (
            <button className="flex items-center gap-4 justify-center bg-gray-700 rounded-xl text-white transition hover:bg-gray-800 px-4 py-2">
              <span onClick={() => decreamentQuantity(product.id)} className="text-2xl">-</span>
              <span className="text-2xl">{isIncart.quantity}</span>
              <span onClick={() => increamentQuantity(product.id)} className="text-2xl">+</span>
            </button>
          ) : (
            <button
              onClick={addCart}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition bg-orange-600 hover:bg-orange-700 cursor-pointer"
            >
              <ShoppingCart size={18} />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
