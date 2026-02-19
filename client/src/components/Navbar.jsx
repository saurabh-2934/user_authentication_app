import axiosInstance from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function Navbar() {
  const navigate = useNavigate();
  const onClickLogout = async () => {
    try {
      await axiosInstance.post("/logout");

      // Remove access token
      Cookies.remove("token");

      navigate("/login");
    } catch (error) {
      console.log("Logout error");
    }
  };

  return (
    <div className="w-full bg-gray-500 text-right p-2">
      <button
        type="button"
        className=" mb-1 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition duration-200"
        onClick={onClickLogout}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;
