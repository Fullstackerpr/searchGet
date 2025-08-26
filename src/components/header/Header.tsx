import { memo } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex items-center justify-around px-8 py-4 bg-slate-900 text-white shadow-md">
      <h2 className="text-2xl font-bold">My App</h2>

      <nav className="flex gap-10 text-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `transition-colors duration-200 ${
              isActive
                ? "text-sky-400 font-semibold"
                : "text-slate-300 hover:text-white"
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/view"
          className={({ isActive }) =>
            `transition-colors duration-200 ${
              isActive
                ? "text-sky-400 font-semibold"
                : "text-slate-300 hover:text-white"
            }`
          }
        >
          View Student
        </NavLink>
      </nav>
    </header>
  );
};

export default memo(Header);
