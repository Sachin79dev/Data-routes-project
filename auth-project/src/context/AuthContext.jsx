import { createContext, useEffect, useState } from "react";

export const Auth = createContext();

export const AuthProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );
  const [LoggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("LoggedInUser")),
  );

  const [cartItem, setCartItem] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const increamentQuantity = (id) => {
    setCartItem((prev) => {
      return prev.map((val) => {
        return val.id === id ? { ...val, quantity: val.quantity + 1 } : val;
      });
    });
  };



  const decreamentQuantity = (id) => {
    setCartItem((prev) => {
      return prev.map((val) => {
        return val.id === id && val.quantity > 0
          ? { ...val, quantity: val.quantity - 1 }
          : val;
      });
    });
  };

  console.log("Registered Users:", registeredUsers);
  console.log("LoggedIn User:", LoggedInUser);

  return (
    <Auth.Provider
      value={{
        registeredUsers,
        setRegisteredUsers,
        LoggedInUser,
        setLoggedInUser,
        cartItem,
        darkMode,
        setCartItem,
        toggleDarkMode,
        increamentQuantity,
        decreamentQuantity,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
