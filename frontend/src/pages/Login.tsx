import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { User, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext"; // 👈 usar contexto global

// 📌 Validación con Zod
const loginSchema = z.object({
  email: z.string().email("El email no es válido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

type LoginData = z.infer<typeof loginSchema>;

export default function Login() {
  const { login } = useAuth(); // 👈 función login del contexto
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginData) => {
    try {
      const response = await fetch("http://localhost:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Credenciales inválidas");
      }

      const result = await response.json();
      console.log("✅ Login exitoso:", result);

      // 🔑 Guardar tokens y usuario en el contexto (y localStorage dentro del contexto)
      login(result.user, result.access, result.refresh);

      // 🔄 Redirigir según rol
      const rol = result.user?.rol;
      if (rol === "psicologo") {
        window.location.href = "/dashboard/psicologo";
      } else if (rol === "evaluado") {
        window.location.href = "/dashboard/evaluado";
      } else {
        window.location.href = "/dashboard/admin";
      }
    } catch (error: any) {
      alert(error.message);
    }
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
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Iniciar Sesión
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {/* Email */}
            <div>
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <User className="w-5 h-5 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Email"
                  {...register("email")}
                  className="w-full outline-none"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <Lock className="w-5 h-5 text-gray-500 mr-2" />
                <input
                  type="password"
                  placeholder="Contraseña"
                  {...register("password")}
                  className="w-full outline-none"
                />
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
            >
              {isSubmitting ? "Ingresando..." : "Entrar"}
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-4 text-center">
            ¿No tienes cuenta?{" "}
            <a href="/register" className="text-blue-600 hover:underline">
              Regístrate
            </a>
          </p>
        </motion.div>
      </div>
    </>
  );
}
