import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/blogs/${id}`)
      .then(res => setBlog(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!blog) return <p>Loading...</p>;

return (
  <div className="container">
    <div className="card">
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
    </div>
  </div>
);
}

export default BlogDetails;
