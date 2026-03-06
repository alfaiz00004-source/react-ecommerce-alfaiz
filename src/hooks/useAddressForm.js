import { useState } from "react";

const defaultAddress = {
  fullName: "",
  phone: "",
  pincode: "",
  state: "",
  city: "",
  house: "",
  area: "",
  type: "home",
};

const requiredFields = [
  "fullName",
  "phone",
  "pincode",
  "state",
  "city",
  "house",
  "area",
  "type"
];

export function useAddressForm(initialData = defaultAddress) {
  const [address, setAddress] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isAddressDone = requiredFields.every(
    (field) => String(address[field]).trim().length > 0
  );

  const resetAddress = () => {
    setAddress(defaultAddress);
  };

  return {
    address,
    handleChange,
    isAddressDone,
    resetAddress,
    setAddress, // edit ke liye useful
  };
}