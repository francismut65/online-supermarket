import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, totalPrice } = useContext(CartContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Cart</h1>

      {cart.map((item, index) => (
        <div key={index} className="flex justify-between border-b py-2">
          <span>{item.name}</span>
          <span>KES {item.price}</span>
          <button onClick={() => removeFromCart(index)} className="text-red-500">
            Remove
          </button>
        </div>
      ))}

      <h2 className="mt-4">Total: KES {totalPrice}</h2>

      <Link to="/checkout">
        <button className="bg-blue-500 text-white px-4 py-2 mt-4 rounded">
          Proceed to Checkout
        </button>
      </Link>
    </div>
  );
}