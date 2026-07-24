import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { Auth } from "../context/AuthContext";

const ProductsPage = () => {
  const { cartItem } = useContext(Auth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProductsData = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setData(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getProductsData();
  }, []);

  if (loading) {
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center"
        role="status"
        aria-label="Loading products"
      >
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-black dark:border-gray-700 dark:border-t-white" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 p-4 md:grid-cols-2 xl:grid-cols-4">
      {data.map((elem) => {
        const isIncart = cartItem.find((val) => val.id === elem.id);
        return <ProductCard key={elem.id} product={elem} isIncart={isIncart} />;
      })}
    </div>
  );
};

export default ProductsPage;
