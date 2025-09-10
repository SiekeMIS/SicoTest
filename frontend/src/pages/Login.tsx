import type { FormEvent } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { User, Lock } from "lucide-react";

export default function Login() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Login enviado");
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-[80vh] bg-gradient-to-b from-blue-50 to-white px-4">
        <motion.div 
          className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Iniciar Sesión</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
              <User className="w-5 h-5 text-gray-500 mr-2" />
              <input 
                type="text" 
                placeholder="Usuario o Email" 
                className="w-full outline-none"
              />
            </div>
            <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
              <Lock className="w-5 h-5 text-gray-500 mr-2" />
              <input 
                type="password" 
                placeholder="Contraseña" 
                className="w-full outline-none"
              />
            </div>
            <button 
              type="submit" 
              className="bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Entrar
            </button>
          </form>
          <p className="text-sm text-gray-600 mt-4 text-center">
            ¿No tienes cuenta?{" "}
            <a href="/register" className="text-blue-600 hover:underline">Regístrate</a>
          </p>
        </motion.div>
      </div>
    </>
  );
}
