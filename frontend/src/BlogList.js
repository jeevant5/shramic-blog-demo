import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/blogs")
      .then(res => setBlogs(res.data))
      .catch(err => console.log(err));
  }, []);

return (
  <div className="container">
    <h1>Shramic Community Blogs</h1>
    {blogs.map(blog => (
      <div className="card" key={blog.id}>
        <h2>{blog.title}</h2>
        <p>{blog.summary}</p>
        <Link to={`/blog/${blog.id}`}>Read More</Link>
      </div>
    ))}
  </div>
);
}
export default BlogList;
