import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { User, Mail, Lock } from "lucide-react";
import { useState } from "react";

// ✅ Esquema de validación con Zod
const registerSchema = z.object({
  nombre: z.string().min(1, { message: "El nombre es obligatorio" }),
  email: z.string().email({ message: "Debe ser un correo válido" }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }),
  rol: z.enum(["psicologo", "evaluado", "admin"], { message: "El rol es obligatorio" }),  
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
          nombre: data.nombre,          // ✅ coincide con Django
          email: data.email,
          password_hash: data.password, // ✅ Django espera "password_hash"
          rol: data.rol,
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
                  {...register("nombre")} 
                />
              </div>
              {errors.nombre && <p className="text-sm text-red-500 mt-1">{errors.nombre.message}</p>}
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

            {/* Rol */}
            <div>
              <select 
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("rol")}
              >
                <option value="">Selecciona un rol</option>
                <option value="psicologo">Psicólogo</option>
                <option value="evaluado">Evaluado</option>
                <option value="admin">Administrador</option>
              </select>
              {errors.rol && <p className="text-sm text-red-500 mt-1">{errors.rol.message}</p>}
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
