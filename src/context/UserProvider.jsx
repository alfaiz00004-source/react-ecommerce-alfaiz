import {UserContext} from "./UserContext";
import {useState ,useEffect} from "react";

export const UserProvider = ({children}) => {
    const [savedAddress,setSavedAddress] = useState(()=> {
        const saved = localStorage.getItem("savedAddress");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
      localStorage.setItem("savedAddress",JSON.stringify(savedAddress));
    }, [savedAddress]);
    
    const handleSavedAddress = (address) => {
        const normalizedType = address.addressType || address.type || "home";
        setSavedAddress((prev) => [
            ...prev,
            {
                ...address,
                type: normalizedType,
                id: crypto.randomUUID(),
                isDefault: prev.length === 0,
            },
        ]);
    };
    const handleDelete = (id) => {
  setSavedAddress((prev) => {
    const filtered = prev.filter(item => item.id !== id);

    // Check if koi default address bacha hai
    const hasDefault = filtered.some(item => item.isDefault);

    // Agar default nahi bacha aur array empty nahi hai
    if (!hasDefault && filtered.length > 0) {
      filtered[0] = { ...filtered[0], isDefault: true };
    }

    return filtered;
  });
};

    const handleDefault = (id) => {
  setSavedAddress((prev) => {
    // Step 1: Update isDefault
    const updated = prev.map((item) =>
      item.id === id
        ? { ...item, isDefault: true }
        : { ...item, isDefault: false }
    );

    // Step 2: Sort so default comes first
    return updated.sort((a, b) => b.isDefault - a.isDefault);
  });
};

    
    
    return (
        <UserContext.Provider value={{savedAddress,handleSavedAddress,handleDelete,handleDefault}}>
            {children}
        </UserContext.Provider>
    )
}
