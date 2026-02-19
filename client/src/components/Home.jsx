import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Navbar from "./Navbar";
import axios from "axios";
import Loading from "./Loading";

function Home() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const token = Cookies.get("token");
        const response = await axios.get("http://localhost:5000/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const newUser = {
          firstName: response.data.user.first_name,
          lastName: response.data.user.last_name,
          email: response.data.user.email,
          gender: response.data.user.gender,
        };

        setUser(newUser);
      } catch (err) {
        console.log("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex justify-center items-center bg-gray-300">
        {loading ? (
          <Loading />
        ) : (
          <div className="bg-white p-8 rounded-lg shadow-lg w-100">
            <h1 className="text-center text-gray-500 font-bold text-4xl mb-4">
              Your Profile
            </h1>
            <p className="text-gray-500 font-bold mb-2">
              First name:
              <span className="text-gray-400 font-normal ml-4">
                {user.firstName}
              </span>
            </p>
            <p className="text-gray-500 font-bold mb-2">
              Last name:
              <span className="text-gray-400 font-normal ml-4">
                {user.lastName}
              </span>
            </p>
            <p className="text-gray-500 font-bold mb-2">
              Email:
              <span className="text-gray-400 font-normal ml-4">
                {user.email}
              </span>
            </p>
            <p className="text-gray-500 font-bold mb-2">
              Gender:
              <span className="text-gray-400 font-normal ml-4">
                {user.gender}
              </span>
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
