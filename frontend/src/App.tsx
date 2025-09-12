import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useAuth } from "./context/AuthContext"; 

// 📌 Componente para proteger rutas privadas
function PrivateRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuth();

  if (!user) {
    // Si no hay usuario logueado → redirigir al login
    return <Navigate to="/login" />;
  }

  return children;
}

// 📌 Dashboards de ejemplo (tú crearás las páginas reales)
function DashboardPsicologo() {
  return <h1>Panel del Psicólogo</h1>;
}

function DashboardEvaluado() {
  return <h1>Panel del Evaluado</h1>;
}

function DashboardAdmin() {
  return <h1>Panel del Administrador</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Privadas */}
        <Route
          path="/dashboard/psicologo"
          element={
            <PrivateRoute>
              <DashboardPsicologo />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/evaluado"
          element={
            <PrivateRoute>
              <DashboardEvaluado />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <PrivateRoute>
              <DashboardAdmin />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
