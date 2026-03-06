import CommonButton from "../common/Button";
export default function AddressForm({
  handleChange,
  isAddressDone,
  address,
  handleSavedAddress,
  setShowForm,
  resetAddress,
  showUsedAddress,
  handleUsedAddress
}) {
  
  return (
    <div className="w-full border rounded-xl p-6 shadow-sm h-fit">
      <h2 className="text-xl md:text-2xl font-semibold mb-6">
        Shipping Address
      </h2>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Full Name */}
        <div className="flex flex-col">
          <label htmlFor="fullName" className="text-sm mb-1">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={address.fullName}
            onChange={handleChange}
            className="border rounded-lg p-2 focus:border-orange-500 outline-none"
          />
        </div>

        {/* Mobile */}
        <div className="flex flex-col">
          <label htmlFor="phone" className="text-sm mb-1">
            Mobile Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={address.phone}
            onChange={handleChange}
            maxLength="10"
            className="border rounded-lg p-2 focus:border-orange-500 outline-none"
          />
        </div>

        {/* PIN Code */}
        <div className="flex flex-col">
          <label htmlFor="pincode" className="text-sm mb-1">
            PIN Code
          </label>
          <input
            id="pincode"
            name="pincode"
            type="text"
            value={address.pincode}
            onChange={handleChange}
            maxLength="6"
            className="border rounded-lg p-2 focus:border-orange-500 outline-none"
          />
        </div>

        {/* State */}
        <div className="flex flex-col">
          <label htmlFor="state" className="text-sm mb-1">
            State
          </label>
          <select
            id="state"
            name="state"
            value={address.state}
            onChange={handleChange}
            className="border rounded-lg p-2 focus:border-orange-500 outline-none"
          >
            <option value="">Select State</option>
            <option value="Chhattisgarh">Chhattisgarh</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Delhi">Delhi</option>
            <option value="Karnataka">Karnataka</option>
          </select>
        </div>

        {/* City */}
        <div className="flex flex-col">
          <label htmlFor="city" className="text-sm mb-1">
            City / District
          </label>
          <input
            id="city"
            name="city"
            type="text"
            value={address.city}
            onChange={handleChange}
            className="border rounded-lg p-2 focus:border-orange-500 outline-none"
          />
        </div>

        {/* House */}
        <div className="flex flex-col md:col-span-2">
          <label htmlFor="house" className="text-sm mb-1">
            House No / Flat No / Building Name
          </label>
          <input
            id="house"
            name="house"
            type="text"
            value={address.house}
            onChange={handleChange}
            className="border rounded-lg p-2 focus:border-orange-500 outline-none"
          />
        </div>

        {/* Area */}
        <div className="flex flex-col md:col-span-2">
          <label htmlFor="area" className="text-sm mb-1">
            Area / Street / Locality
          </label>
          <input
            id="area"
            name="area"
            type="text"
            value={address.area}
            onChange={handleChange}
            className="border rounded-lg p-2 focus:border-orange-500 outline-none"
          />
        </div>

        {/* Address Type */}
        <div className="flex items-center gap-4 md:col-span-2 mt-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="home"
              checked={address.type === "home"}
              onChange={handleChange}
            />
            Home
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="work"
              checked={address.type === "work"}
              onChange={handleChange}
            />
            Work
          </label>
        </div>

        {/* Save Button */}
        <CommonButton
          type="button"
          onClick={() => {handleSavedAddress(address);
            if (setShowForm) setShowForm(false)
            if (resetAddress) resetAddress()
          }}
          disabled={!isAddressDone}
          className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium mt-6 hover:bg-orange-600 transition disabled:opacity-50"
        >
          Save Address
        </CommonButton>
        {showUsedAddress && (
        <CommonButton
        onClick={()=> handleUsedAddress()}
  type="button"
  className="w-full py-3 bg-white border border-gray-300 rounded-lg font-medium hover:shadow-md transition"
>
  + Use Saved Address
</CommonButton>
)}

      </form>
    </div>
  );
}
