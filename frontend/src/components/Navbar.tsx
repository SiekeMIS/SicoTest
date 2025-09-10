import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        PsicoTest
      </Link>
      <div className="space-x-6 text-lg font-medium">
        <Link to="/" className="text-gray-700 hover:text-blue-600 transition">Home</Link>
        <Link to="/login" className="text-gray-700 hover:text-blue-600 transition">Login</Link>
        <Link 
          to="/register" 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Registrarse
        </Link>
      </div>
    </nav>
  );
}
