import { LogOut, Moon, Sun } from "lucide-react";
import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { Auth } from "../context/AuthContext";
import logo from "../assets/img/logo.png";

const Navbar = () => {
  let { LoggedInUser, setLoggedInUser, darkMode, toggleDarkMode, cartItem } = useContext(Auth);
  let navigate = useNavigate();
  const cartQuantity = cartItem.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem("LoggedInUser");
    navigate("/register");
  };

  const linkClass = ({ isActive }) =>
    `cursor-pointer hover:text-orange-300 ${isActive ? "text-orange-300" : ""}`;

  return (
    <div className="flex items-center justify-between rounded bg-gradient-to-t from-cyan-700 to-blue-900 p-5 text-white dark:bg-gray-950">
      <div>
        <img className="logo" src={logo} alt="logo" />
      </div>
      <div className="flex gap-10 text-xl text-white">
        <NavLink to="/main" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/main/cart" className={linkClass}>
          <span className="relative inline-flex items-center">
            Cart
            {cartQuantity > 0 && (
              <span className="absolute -right-5 -top-2 flex h-5 min-w-[1.2rem] items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                {cartQuantity}
              </span>
            )}
          </span>
        </NavLink>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleDarkMode}
          className="rounded-full p-2 transition hover:bg-white/15"
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        {LoggedInUser ? (
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 cursor-pointer rounded-sm px-4 py-2 bg-orange-600 hover:bg-orange-700"
          >
            <LogOut size={16} />
            Logout
          </button>
        ) : (
          <NavLink
            to="/"
            className="cursor-pointer rounded-sm px-4 py-2 bg-orange-600 hover:bg-orange-700"
          >
            Login
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
