import React, { useContext } from "react";
import CartItem from "../components/CartItem";
import { Auth } from "../context/AuthContext";

const CartScreen = () => {
  let { cartItem } = useContext(Auth);
  return (
    <div className="grid h-[95%] grid-cols-3 gap-5">
      {cartItem.map((elem) => {
        return <CartItem key={elem.id} item={elem} />;
      })}
    </div>
  );
};

export default CartScreen;
