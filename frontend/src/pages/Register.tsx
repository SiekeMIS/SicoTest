import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { User, Mail, Lock } from "lucide-react";
import { useState } from "react";

// ✅ Esquema de validación con Zod
const registerSchema = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  email: z.string().email("Correo inválido"),
  username: z.string().min(3, "El usuario debe tener al menos 3 caracteres"),
  password: z.string().min(6, "La contraseña debe tener mínimo 6 caracteres"),
});

// ✅ Tipado para TypeScript
type RegisterForm = z.infer<typeof registerSchema>;

export default function Register() {
  const [message, setMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/usuarios/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
          first_name: data.name, // Django usa first_name en su modelo por defecto
        }),
      });

      if (res.ok) {
        setMessage("✅ Usuario registrado con éxito");
        reset();
      } else {
        const errorData = await res.json();
        setMessage("❌ Error: " + JSON.stringify(errorData));
      }
    } catch (err) {
      setMessage("⚠️ Error de conexión con el servidor");
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-[80vh] bg-gradient-to-b from-white to-blue-50 px-4">
        <motion.div 
          className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Crear Cuenta</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            
            {/* Nombre */}
            <div>
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <User className="w-5 h-5 text-gray-500 mr-2" />
                <input 
                  type="text" 
                  placeholder="Nombre completo" 
                  className="w-full outline-none" 
                  {...register("name")} 
                />
              </div>
              {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <Mail className="w-5 h-5 text-gray-500 mr-2" />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full outline-none" 
                  {...register("email")} 
                />
              </div>
              {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            {/* Usuario */}
            <div>
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <User className="w-5 h-5 text-gray-500 mr-2" />
                <input 
                  type="text" 
                  placeholder="Usuario" 
                  className="w-full outline-none" 
                  {...register("username")} 
                />
              </div>
              {errors.username && <p className="text-sm text-red-500 mt-1">{errors.username.message}</p>}
            </div>

            {/* Contraseña */}
            <div>
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <Lock className="w-5 h-5 text-gray-500 mr-2" />
                <input 
                  type="password" 
                  placeholder="Contraseña" 
                  className="w-full outline-none" 
                  {...register("password")} 
                />
              </div>
              {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
            </div>

            {/* Botón */}
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
            >
              {isSubmitting ? "Registrando..." : "Registrarse"}
            </button>
          </form>

          {/* Mensajes de éxito/error */}
          {message && (
            <p className="mt-4 text-center font-medium">
              {message}
            </p>
          )}

          <p className="text-sm text-gray-600 mt-4 text-center">
            ¿Ya tienes cuenta?{" "}
            <a href="/login" className="text-blue-600 hover:underline">Inicia sesión</a>
          </p>
        </motion.div>
      </div>
    </>
  );
}
