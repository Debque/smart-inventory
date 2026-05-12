import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/loginPage"; // Make sure the path to your Login file is correct
import Dashboard from "./Pages/dashboard"; // Make sure the path is correct
import AddStock from "./Pages/addStock"; // Make sure the path is correct
import RegisterPage from "./Pages/registerPage"; // Make sure the path is correct

function App() {
  return (
    <Router>
      <Routes>
        {/* This makes the Login page the first thing people see */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* This is your inventory dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* This is the page to add new stock */}
        <Route path="/add-stock" element={<AddStock />} />
      </Routes>
    </Router>
  );
}

export default App;