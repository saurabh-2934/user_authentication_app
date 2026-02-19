import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function SignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("select");
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const onChangeFname = (event) => {
    setFirstName(event.target.value);
  };

  const onChangeLname = (event) => {
    setLastName(event.target.value);
  };

  const onChangeEmail = (event) => {
    setEmail(event.target.value);
  };

  const onChangePass = (event) => {
    setPassword(event.target.value);
  };

  const onChangeGender = (event) => {
    setGender(event.target.value);
  };

  const onSubmitForm = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/user/create", {
        firstName,
        lastName,
        email,
        password,
        gender,
      });

      if (response.data.success) {
        setSuccess(true);
        setError(false);
      }

      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setGender("select");
    } catch (err) {
      setError(true);
      setSuccess(false);
      setErrorMsg(err.response?.data.error_msg);
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-300">
      <form
        className="bg-white p-8 rounded-lg shadow-lg w-100"
        onSubmit={onSubmitForm}>
        {success ? (
          "Account created successfully"
        ) : (
          <div>
            <h1 className="text-2xl text-center font-bold text-gray-700 mb-5">
              SignUp page
            </h1>
            <div className="mb-4">
              <label
                className="text-xl font-bold text-gray-500"
                htmlFor="fName">
                First name
              </label>
              <input
                type="text"
                id="fName"
                placeholder="enter first name"
                className="w-full mt-1 p-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={firstName}
                onChange={onChangeFname}
              />
            </div>
            <div className="mb-4">
              <label
                className="text-xl font-bold text-gray-500"
                htmlFor="lName">
                Last name
              </label>
              <input
                type="text"
                id="lName"
                placeholder="enter last name"
                className="w-full mt-1 p-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={lastName}
                onChange={onChangeLname}
              />
            </div>
            <div className="mb-4">
              <label
                className="text-xl font-bold text-gray-500"
                htmlFor="email">
                Email
              </label>
              <input
                type="text"
                id="email"
                placeholder="enter your email"
                className="w-full mt-1 p-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={email}
                onChange={onChangeEmail}
              />
            </div>
            <div className="mb-4">
              <label className="text-xl font-bold text-gray-500" htmlFor="pass">
                Password
              </label>
              <input
                type="password"
                id="pass"
                placeholder="enter your password"
                className="w-full mt-1 p-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={password}
                onChange={onChangePass}
              />
            </div>
            <div className="mb-4">
              <label
                className="text-xl font-bold text-gray-500"
                htmlFor="gender">
                Gender
              </label>
              <select
                id="gender"
                className="ml-5 text-center p-1 text-gray-500 outline-none cursor-pointer"
                value={gender}
                onChange={onChangeGender}>
                <option>select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Others</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full mb-1 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition duration-200">
              create account
            </button>
            {error && (
              <p className="text-sm text-red-500 font-medium">{errorMsg}*</p>
            )}
          </div>
        )}
        <p className="text-center text-sm text-gray-600 cursor-pointer">
          <Link to="/">
            <span className="text-blue-600 underline">Login</span>
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
