import { Minus, Plus, Trash2 } from "lucide-react";

const CartItem = ({ item }) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800 sm:flex-row">
      {/* Product Image */}
      <div className="flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-xl bg-gray-100 p-3 dark:bg-gray-700">
        <img
          src={item.image}
          alt={item.title}
          className="h-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between mt-4">
        <div>
          <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
            {item.category}
          </span>

          <h3
            className="mt-2 truncate text-lg font-semibold text-gray-900 dark:text-gray-100"
            title={item.title}
          >
            {item.title}
          </h3>

          <p className="mt-1 line-clamp-2 text-sm text-gray-500 dark:text-gray-300">
            {item.description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          {/* Quantity */}
          <div className="flex items-center rounded-xl border border-gray-200">
            <button className="p-2 hover:bg-gray-100">
              <Minus size={18} />
            </button>

            <span className="min-w-[40px] text-center font-semibold">
              {item.quantity}
            </span>

            <button className="p-2 hover:bg-gray-100">
              <Plus size={18} />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-xl font-bold text-green-600">${item.price}</p>
          </div>

          {/* Remove */}
          <button className="rounded-xl bg-red-50 p-3 text-red-600 transition hover:bg-red-100">
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
