import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border p-4 rounded-xl shadow">
      <img src={product.image} alt={product.name} className="h-40 w-full object-cover"/>
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p>KES {product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="bg-green-500 text-white px-4 py-2 mt-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}