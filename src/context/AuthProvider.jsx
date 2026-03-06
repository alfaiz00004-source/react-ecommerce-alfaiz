import { useState, useMemo, useEffect } from "react";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const [loading, setLoading] = useState(false);

  const isAuthenticated = !!user;

  const login = async (credentials) => {
    setLoading(true);

    try {
      if (credentials.email?.trim() && credentials.password?.trim()) {
        const fakeUser = {
          id: crypto.randomUUID(),
          name: "Demo User",
          email: credentials.email,
          role: "user",
        };

        setUser(fakeUser);
        return true;
      }

      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (credentials) => {
    setLoading(true);

    try {
      if (
        credentials.name?.trim() &&
        credentials.email?.trim() &&
        credentials.password?.trim() &&
        (!credentials.confirmPassword ||
          credentials.password === credentials.confirmPassword)
      ) {
        const newUser = {
          id: crypto.randomUUID(),
          name: credentials.name,
          email: credentials.email,
          role: "user",
        };

        setUser(newUser);
        return true;
      }

      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      loading,
      login,
      register,
      logout,
    }),
    [user, isAuthenticated, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
