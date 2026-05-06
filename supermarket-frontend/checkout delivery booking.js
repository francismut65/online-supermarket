import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    // save delivery details
    navigate("/payment");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Delivery Details</h1>

      <input
        type="text"
        placeholder="Delivery Address"
        className="border p-2 w-full mt-2"
        onChange={(e) => setAddress(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 w-full mt-2"
        onChange={(e) => setDate(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-4 py-2 mt-4"
      >
        Continue to Payment
      </button>
    </div>
  );
}