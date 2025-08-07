import { Link, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const location = useLocation();
  const currentLocation = location.pathname.split("/").filter(Boolean).pop();
  return (
    <header
      className={`border-b-base-content/10 ${
        currentLocation !== "login" && currentLocation !== undefined && "bg-neutral"
      }`}
    >
      <div className="mx-auto w-full max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <Link to={`/`}>
            <h1
              className={`text-3xl font-bold ${
        currentLocation === "login" && currentLocation === undefined ? "text-neutral" : "text-accent"
      } font-primary`}
            >
              MYBOOKLIST
            </h1>
          </Link>
          {!currentLocation && (
            <Link to={"/login"} className="btn btn-neutral w-full max-w-32">
              <span>Login</span>
            </Link>
          )}
          {currentLocation && currentLocation !== "login" && (
            <div>
              <Sidebar />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
