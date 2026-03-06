import { CheckCircle } from "lucide-react";

function CheckoutSteps({isFirstStepComplete,isSecondStepComplete}) {
  return (
    <div className="w-full max-w-full mx-auto mb-6 sticky top-16 p-4 bg-white shadow-md rounded-b-xl z-30">
      <div className="flex items-center justify-between ">
        {/* Step 1 */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-500 text-white text-sm">
            {isFirstStepComplete?<CheckCircle size={24} className="text-orange-100" />:1}
          </div>
          <span className="text-sm font-medium">Address</span>
        </div>

        <div className="flex-1 h-px bg-orange-200 mx-4"></div>

        {/* Step 2 */}
        <div className="flex items-center gap-2">
          <div
  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${
    isFirstStepComplete
      ? "bg-orange-500 text-white"
      : "bg-orange-100 text-orange-600"
  }`}
>
            {isSecondStepComplete?<CheckCircle size={24} className="text-orange-100"/>:2}
          </div>
          <span className="text-sm text-gray-500">Payment</span>
        </div>

        <div className="flex-1 h-px bg-orange-200 mx-4"></div>

        {/* Step 3 */}
        <div className="flex items-center gap-2">
          <div
  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${
    isSecondStepComplete
      ? "bg-orange-500 text-white"
      : "bg-orange-100 text-orange-600"
  }`}
>
            3
          </div>
          <span className="text-sm text-gray-500">Confirm</span>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSteps;
