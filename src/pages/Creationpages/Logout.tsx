import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function Logout() {
  useEffect(() => {
    // Clear auth session
    localStorage.removeItem("isAuthenticated");
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-50 to-white font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg text-center"
      >
        <h1 className="text-2xl font-bold text-red-600">
          You’ve been logged out
        </h1>
        <p className="mt-2 text-gray-500">Thank you for using Client Portal.</p>

        <Link
          to="/login"
          className="mt-6 inline-block w-full rounded-lg bg-red-600 py-2 text-white font-semibold hover:bg-red-700 transition"
        >
          Login Again
        </Link>
      </motion.div>
    </div>
  );
}
