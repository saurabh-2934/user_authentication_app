import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Cookies from "js-cookie";
import axiosInstance from "../utils/axiosInstance";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const onSubmitForm = async (event) => {
    event.preventDefault();

    try {
      const response = await axiosInstance.post("/login", {
        email,
        password,
      });

      const accessToken = response.data.accessToken;

      //Save access token
      Cookies.set("token", accessToken);
      navigate("/");
      setError(false);
    } catch (err) {
      setError(true);
      setErrorMsg("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-300">
      <form
        className="bg-white p-8 rounded-lg shadow-lg w-100"
        onSubmit={onSubmitForm}>
        <h1 className="text-2xl text-center font-bold text-gray-700 mb-5">
          Login page
        </h1>

        <div className="mb-4">
          <label className="text-xl font-bold text-gray-500">Email</label>
          <input
            type="text"
            placeholder="enter your email"
            className="w-full mt-1 p-1 border rounded-md"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="text-xl font-bold text-gray-500">Password</label>
          <input
            type="password"
            placeholder="enter your password"
            className="w-full mt-1 p-1 border rounded-md"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full mb-1 bg-blue-600 text-white p-2 rounded-md">
          Login
        </button>

        {error && (
          <p className="text-sm text-red-500 font-medium">{errorMsg}</p>
        )}

        <p className="text-center text-sm text-gray-600">
          <Link to="/create-account">
            create an account or{" "}
            <span className="text-blue-600 underline">signUp</span>
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
