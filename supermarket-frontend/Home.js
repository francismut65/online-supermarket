import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Milk", price: 60, image: "/milk.jpg" },
  { id: 2, name: "Bread", price: 50, image: "/bread.jpg" },
  { id: 3, name: "Rice", price: 120, image: "/rice.jpg" },
];

export default function Home() {
  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}