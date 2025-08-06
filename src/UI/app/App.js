import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TodoList from "../components/TodoList";
import Auth from "../features/auth/Auth";

function App() {
  const isLoggedIn = () => {
    const data = localStorage.getItem("USER");
    return !!data;
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/auth" 
          element={!isLoggedIn() ? <Auth /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/dashboard" 
          element={isLoggedIn() ? <TodoList /> : <Navigate to="/auth" />} 
        />
        <Route 
          path="/" 
          element={<Navigate to={isLoggedIn() ? "/dashboard" : "/auth"} />} 
        />
      </Routes>
    </Router>
  );
}

export default App;