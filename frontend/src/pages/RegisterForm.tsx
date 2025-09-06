import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/userService";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function RegisterForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // validation
  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setMessage("");
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      setMessage("Registered successfully!");
      setFormData({ name: "", email: "", password: "", confirmPassword: "" });
      navigate("/login");
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Something went wrong.");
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
          📝 Create Account
        </h2>

        {message && (
          <p
            className={`mb-4 text-center font-medium relative z-10 ${message.includes("success") ? "text-green-500" : "text-red-500"
              }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {["name", "email", "password", "confirmPassword"].map((field) => (
            <div key={field}>
              <label
                className="block text-sm font-medium text-gray-700 mb-2 capitalize"
              >
                {field.replace(/([A-Z])/g, " $1")}
              </label>
              <input
                type={field.toLowerCase().includes("password") ? "password" : "text"}
                name={field}
                value={formData[field as keyof FormData]}
                onChange={handleChange}
                placeholder={`Enter your ${field}`}
                className={`w-full px-5 py-3 border rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ${errors[field as keyof FormData] ? "border-red-500" : "border-gray-300"
                  }`}
                required
              />
              {errors[field as keyof FormData] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[field as keyof FormData]}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-2xl hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600 relative z-10">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-500 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
