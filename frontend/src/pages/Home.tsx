import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Navbar />
      <section className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6 bg-gradient-to-b from-white to-blue-50">
        <motion.h1 
          className="text-5xl font-extrabold mb-6 text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Bienvenido a <span className="text-blue-600">PsicoTest</span>
        </motion.h1>

        <motion.p 
          className="text-lg text-gray-600 max-w-xl mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          La forma más moderna y confiable de realizar test psicológicos online.  
          Accede a pruebas, guarda resultados y sigue tu progreso.
        </motion.p>

        <motion.div 
          className="flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Link to="/login" className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            Iniciar Sesión
          </Link>
          <Link to="/register" className="px-6 py-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
            Crear Cuenta
          </Link>
        </motion.div>
      </section>
    </>
  );
}
