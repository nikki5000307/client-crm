import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("test@gmail.com");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    if (email && password) {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-300 via-purple-300 to-white font-sans">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
      >
        {/* Logo + Title */}
        <div className="text-center">
          <img src="/logo.png" alt="Logo" className="mx-auto mb-4 h-12 w-12" />
          <h1 className="text-2xl font-bold text-indigo-600">Client Portal</h1>
          <p className="mt-1 text-gray-500">Your gateway to smart trading</p>
        </div>

        {/* Form */}
        <form className="mt-6 space-y-4" onSubmit={handleLogin}>
          {/* Email */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 pl-10 pr-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                placeholder="test@gmail.com"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 pl-10 pr-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                placeholder="Enter your password"
              />
            </div>
            <a
              href="#"
              className="mt-1 inline-block text-sm text-indigo-500 hover:underline"
            >
              Forgot password?
            </a>
          </div>

          {/* Remember me */}
          <div className="flex items-center gap-2">
            <input type="checkbox" className="rounded text-indigo-500" />
            <span className="text-sm text-gray-600">Remember me</span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2 text-white font-semibold hover:bg-blue-700 transition"
          >
            Sign In as Client
          </button>
        </form>

        {/* Redirect */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/create-account"
            className="text-blue-600 hover:underline font-medium"
          >
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
