import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogList from "./BlogList.js";
import BlogDetails from "./BlogDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
