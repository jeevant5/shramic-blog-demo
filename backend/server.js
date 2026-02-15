const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const blogs = [
  {
    id: 1,
    title: "Empowering Farmers Through Technology",
    summary: "How digital platforms can transform rural communities.",
    content: "Full blog content about empowering farmers..."
  },
  {
    id: 2,
    title: "Success Story of a Shramic Worker",
    summary: "A journey from hardship to independence.",
    content: "Full success story content..."
  }
];

app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});

app.get("/api/blogs/:id", (req, res) => {
  const blog = blogs.find(b => b.id == req.params.id);
  if (!blog) return res.status(404).json({ message: "Not found" });
  res.json(blog);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
