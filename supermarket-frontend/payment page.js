export default function Payment() {
  const handlePayment = () => {
    alert("Payment successful (mock)");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Payment</h1>

      <button
        onClick={handlePayment}
        className="bg-purple-500 text-white px-4 py-2 mt-4"
      >
        Pay with M-Pesa / Card
      </button>
    </div>
  );
}