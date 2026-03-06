import { FaCcMastercard, FaCcVisa } from "react-icons/fa";
import { SiGooglepay, SiPaytm, SiPhonepe } from "react-icons/si";
import { IndianRupee } from "lucide-react";
import CommonButton from "../common/Button";

function PaymentForm({ value, handlePayment, paymentInput }) {
  return (
    <form className="w-full border rounded-xl p-6 shadow-sm h-fit">
      <h2 className="text-xl md:text-2xl font-semibold mb-6">Payment Details</h2>

      {/* Payment Method Selection */}
      <div className="space-y-3 mb-6">
        <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">
          Select Payment Method
        </h3>

        <label
          className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer transition ${
            value === "card" ? "border-orange-500 bg-orange-50" : "hover:bg-gray-50"
          }`}
        >
          <input
            type="radio"
            onChange={(e) => handlePayment(e.target.value)}
            name="paymentType"
            value="card"
            checked={value === "card"}
          />
          <span className="text-sm">Credit / Debit Card</span>
        </label>

        <label
          className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer transition ${
            value === "upi" ? "border-orange-500 bg-orange-50" : "hover:bg-gray-50"
          }`}
        >
          <input
            type="radio"
            onChange={(e) => handlePayment(e.target.value)}
            name="paymentType"
            value="upi"
            checked={value === "upi"}
          />
          <span className="text-sm">UPI</span>
        </label>

        <label
          className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer transition ${
            value === "cod" ? "border-orange-500 bg-orange-50" : "hover:bg-gray-50"
          }`}
        >
          <input
            type="radio"
            onChange={(e) => handlePayment(e.target.value)}
            name="paymentType"
            value="cod"
            checked={value === "cod"}
          />
          <span className="text-sm">Cash on Delivery (COD)</span>
        </label>
      </div>

      {/* ---------------- CARD SECTION ---------------- */}
      {value === "card" && (
      <div className="border rounded-xl p-5 mb-6 bg-gray-50">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-medium">Card Details</h4>
          <div className="flex items-center gap-2 text-gray-500">
            <FaCcVisa size={30} />
            <FaCcMastercard size={30} />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm">Card Number</label>
            <input
              onChange={paymentInput}
              name="cardNumber"
              type="text"
              placeholder="1234 5678 9012 3456"
              className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-0 focus:border-orange-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-sm">Card Holder Name</label>
            <input
              onChange={paymentInput}
              name="cardHolderName"
              type="text"
              placeholder="Name on card"
              className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-0 focus:border-orange-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm">Expiry Date</label>
              <input
                onChange={paymentInput}
                name="expiryDate"
                type="text"
                placeholder="MM/YY"
                className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-0 focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-sm">CVV</label>
              <input
                onChange={paymentInput}
                name="cvv"
                type="text"
                inputMode="numeric"
                maxLength="3"
                autoComplete="off"
                placeholder="123"
                className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-0 focus:border-orange-500 transition-colors"
              />
            </div>
          </div>
        </div>
      </div>)}

      {/* ---------------- UPI SECTION ---------------- */}
      {value === "upi" && (
      <div className="border rounded-xl p-5 mb-6 bg-gray-50">
        <h4 className="text-sm font-medium mb-4">UPI Payment</h4>

        <div className="grid grid-cols-4 gap-3 mb-4">
          <CommonButton
            type="button"
            aria-label="Google Pay"
            className="border rounded-lg p-4 hover:border-orange-500 hover:text-orange-600 transition flex items-center justify-center"
          >
            <SiGooglepay size={30} />
          </CommonButton>

          <CommonButton
            type="button"
            aria-label="PhonePe"
            className="border rounded-lg p-4 hover:border-orange-500 hover:text-orange-600 transition flex items-center justify-center"
          >
            <SiPhonepe size={30} />
          </CommonButton>

          <CommonButton
            type="button"
            aria-label="Paytm"
            className="border rounded-lg p-4 hover:border-orange-500 hover:text-orange-600 transition flex items-center justify-center"
          >
            <SiPaytm size={30} />
          </CommonButton>

          <CommonButton
            type="button"
            aria-label="BHIM"
            className="border rounded-lg p-4 hover:border-orange-500 hover:text-orange-600 transition flex items-center justify-center"
          >
            <IndianRupee size={28} />
          </CommonButton>
        </div>

        <div className="flex items-center my-4">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-xs text-gray-500">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <div>
          <label className="text-sm">Enter UPI ID</label>
          <input
            onChange={paymentInput}
            name="upiId"
            type="text"
            placeholder="example@upi"
            className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-0 focus:border-orange-500 transition-colors"
          />
        </div>
      </div>)}

      {/* ---------------- COD SECTION ---------------- */}
      {value === "cod" && (
      <div className="border rounded-xl p-5 mb-6 bg-gray-50">
        <h4 className="text-sm font-medium mb-2">Cash on Delivery</h4>
        <p className="text-sm text-gray-600">
          Pay with cash upon delivery. Additional charges may apply.
        </p>
      </div>)}
    </form>
  );
}

export default PaymentForm;


