import { useContext, useState } from "react";
import AddressForm from "../components/checkout/AddressForm";
import { UserContext } from "../context/UserContext";
import { useAddressForm } from "../hooks/useAddressForm";
import CommonButton from "../components/common/Button";

function Address() {
  const { savedAddress, handleSavedAddress, handleDelete,handleDefault} = useContext(UserContext);
  const { setAddress,address, handleChange, isAddressDone,resetAddress} =
  useAddressForm();
  const [showForm, setShowForm] = useState(false);

  const handleEdit = (id) => {
    const selectedAddress = savedAddress.find(item => item.id === id);
    setAddress(selectedAddress);
    setShowForm(true);
    handleDelete(id);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-12">My Addresses</h1>
          <p className="text-gray-600 text-sm">
            Manage your saved delivery addresses
          </p>
        </div>

        <CommonButton
          onClick={() => setShowForm(!showForm)}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition"
        >
          {showForm ? "Cancel" : "Add New Address"}
        </CommonButton>
      </div>

      {/* Address Form (Toggle) */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-md">
          <AddressForm
  address={address}
  handleChange={handleChange}
  isAddressDone={isAddressDone}
  handleSavedAddress={handleSavedAddress}
  setShowForm={setShowForm}
  resetAddress={resetAddress}
  showUsedAddress={false}
/>
        </div>
      )}

      {/* Saved Address Cards */}

      {savedAddress.length === 0 ? (
        !showForm && (

  // ✅ Empty Address UI
  <div className="col-span-full border rounded-xl p-10 shadow-sm text-center bg-white">

    <h2 className="text-2xl md:text-3xl font-bold mb-4">
      No Saved Addresses
    </h2>

    <p className="text-gray-600 mb-8">
      You haven’t added any delivery address yet.
      Add a new address to continue shopping.
    </p>

    <CommonButton
      onClick={() => setShowForm(true)}
      className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg transition"
    >
      Add Address
    </CommonButton>

  </div>
  )

) : (

  <div className="grid md:grid-cols-2 gap-6">
    {savedAddress.map((address) => (
      <div
        key={address.id}
        className="border rounded-xl p-5 shadow-sm bg-white relative"
      >
        {address.isDefault && (
          <span className="absolute top-3 right-3 text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
            Default
          </span>
        )}

        <h3 className="text-lg font-semibold mb-2">
          {address.fullName} ({address.type})
        </h3>

        <p className="text-gray-600 text-sm">
          {address.house}, {address.area}
        </p>
        <p className="text-gray-600 text-sm">
          {address.city}, {address.state} - {address.pincode}
        </p>
        <p className="text-gray-600 text-sm mt-1">
          Phone: +91 {address.phone}
        </p>

        <div className="flex gap-4 mt-4">
          <CommonButton
          onClick={()=> handleEdit(address.id)} 
          className="text-sm text-orange-600 hover:underline cursor-pointer">
            Edit
          </CommonButton>
          <CommonButton 
          onClick={()=> handleDelete(address.id)}
          className="text-sm text-red-500 hover:underline">
            Delete
          </CommonButton>
          {!address.isDefault && (
            <CommonButton 
            onClick={()=>handleDefault(address.id)}
             className="text-sm text-gray-600 hover:underline">
              Set as Default
            </CommonButton>
          )}
        </div>
      </div>
    ))}
  </div>

)}

    </div>
  );
}

export default Address;


