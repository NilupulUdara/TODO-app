import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/userService"; // use your service function

interface LoginData {
  email: string;
  password: string;
}

export function LoginForm() {
  const [loginData, setLoginData] = useState<LoginData>({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<LoginData>>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: Partial<LoginData> = {};
    if (!loginData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(loginData.email)) newErrors.email = "Email is invalid";
    if (!loginData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setMessage("");
      const response = await loginUser(loginData); // call service
      localStorage.setItem("token", response.data.token);
      setMessage("Logged in successfully!");
      setLoginData({ email: "", password: "" });
      navigate("/");
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8 relative overflow-hidden">
        {/* Background circles */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full opacity-30 animate-pulse"></div>

        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6 relative z-10">
          🔑 Login
        </h2>

        {message && (
          <p
            className={`mb-4 text-center font-medium relative z-10 ${
              message.includes("success") ? "text-green-500" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {["email", "password"].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                {field}
              </label>
              <input
                type={field === "password" ? "password" : "text"}
                name={field}
                value={loginData[field as keyof LoginData]}
                onChange={handleChange}
                placeholder={`Enter your ${field}`}
                className={`w-full px-5 py-3 border rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ${
                  errors[field as keyof LoginData] ? "border-red-500" : "border-gray-300"
                }`}
                required
              />
              {errors[field as keyof LoginData] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[field as keyof LoginData]}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-2xl hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600 relative z-10">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-500 font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
