import AddressForm from "../components/checkout/AddressForm";
import PaymentForm from "../components/checkout/PaymentForm";
import OrderSummary from "../components/checkout/OrderSummary";
import CheckoutSteps from "../components/checkout/CheckoutSteps";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { useAddressForm } from "../hooks/useAddressForm";

function Checkout() {
  const { cart } = useContext(CartContext);
  const items = cart;
  const { handleSavedAddress, savedAddress } = useContext(UserContext);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [paymentObject, setPaymentObject] = useState({
    cardNumber: "",
    cardHolderName: "",
    expiryDate: "",
    cvv: "",
  });

  const { address, handleChange, isAddressDone, setAddress } = useAddressForm();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = items.length > 0 ? 20 : 0;
  const tax = items.length > 0 ? 20 : 0;
  const handlingFee = paymentMethod === "cod" ? 10 : 0;
  const total = subtotal + shipping + tax + handlingFee;

  const hasSavedAddress = savedAddress.length > 0;

  const handlePayment = (method) => {
    setPaymentMethod(method);

    if (method === "card") {
      setPaymentObject({
        cardNumber: "",
        cardHolderName: "",
        expiryDate: "",
        cvv: "",
      });
    } else if (method === "upi") {
      setPaymentObject({
        upiId: "",
      });
    } else if (method === "cod") {
      setPaymentObject({
        cash: "cash",
      });
    }
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentObject((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isPaymentDone =
    Object.keys(paymentObject).length > 0 &&
    Object.values(paymentObject).every((value) => String(value).trim().length > 0);

  const handleUsedAddress = () => {
    if (!hasSavedAddress) return;

    const usedAddress = savedAddress.find((item) => item.isDefault === true) || savedAddress[0];
    if (!usedAddress) return;

    setAddress(usedAddress);
  };

  return (
    <main className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-12">Checkout</h1>
        {items.length === 0 ? (
          <div className="border rounded-xl p-10 shadow-sm text-center bg-white">
            <ShoppingCart size={64} className="mx-auto text-orange-500 mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">No Items in Checkout</h2>
            <p className="text-gray-600 mb-8">
              Your cart is empty. Add products first to continue checkout.
            </p>
            <Link
              to="/products"
              className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <CheckoutSteps
              isFirstStepComplete={isAddressDone}
              isSecondStepComplete={isPaymentDone}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <AddressForm
                handleChange={handleChange}
                isAddressDone={isAddressDone}
                handleSavedAddress={handleSavedAddress}
                address={address}
                showUsedAddress={hasSavedAddress}
                handleUsedAddress={handleUsedAddress}
              />

              <div className={isAddressDone === false ? "pointer-events-none opacity-50" : ""}>
                <PaymentForm
                  handlePayment={handlePayment}
                  value={paymentMethod}
                  paymentInput={handlePaymentChange}
                />
              </div>

              <div className={isPaymentDone === false ? "pointer-events-none opacity-50" : ""}>
                <OrderSummary
                  items={items}
                  method={paymentMethod}
                  subtotal={subtotal}
                  shipping={shipping}
                  tax={tax}
                  handlingFee={handlingFee}
                  total={total}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Checkout;
