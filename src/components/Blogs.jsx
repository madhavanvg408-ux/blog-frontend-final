import React, { useEffect, useState } from "react";
import Footer from "./common/Footer";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";
import { API } from "../api"; // ✅ USE API INSTANCE

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [admin, setAdmin] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    // 🔐 Firebase auth check
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.uid === "GXJ2u1jTbdh11sKpVabjZ0j2hKE2") {
        setAdmin(true);
      } else {
        setAdmin(false);
      }
    });

    // 📡 Fetch blogs from Render backend
    API.get("/api/blogs")
      .then((res) => setBlogs(res.data))
      .catch((err) => console.error("Error fetching blogs:", err));

    return () => unsubscribe();
  }, []);

  // ❤️ Like handler
  const handleLike = async (blog_id) => {
    try {
      await API.patch(`/api/blogs/like/${blog_id}`);
      const res = await API.get("/api/blogs");
      setBlogs(res.data);
    } catch (error) {
      console.error("Error liking blog:", error);
    }
  };

  // ➕ Create new blog (ADMIN only)
  const handleNewBlogSubmit = async (event) => {
    event.preventDefault();

    const today = new Date();
    const date = today.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    try {
      await API.post("/api/blogs", {
        newTitle,
        newContent,
        date,
        likes: 0,
      });

      const res = await API.get("/api/blogs");
      setBlogs(res.data);
      setNewTitle("");
      setNewContent("");
    } catch (error) {
      console.error("Error creating blog:", error);
    }
  };

  return (
    <div className="blog-section py-14">
      <h2 className="text-center text-5xl font-bold mb-14">
        Latest <span className="text-orange-400">Blogs</span> 📚
      </h2>

      {/* ✍️ Admin-only blog form */}
      {admin && (
        <div className="blog-creation-form mb-8" style={{ width: "80%", margin: "auto" }}>
          <form onSubmit={handleNewBlogSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Blog Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="p-2 border rounded"
              required
            />
            <textarea
              placeholder="Blog Content"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="p-2 border rounded"
              rows="4"
              required
            />
            <button type="submit" className="bg-orange-400 text-white p-2 rounded hover:bg-orange-600">
              Add Blog
            </button>
          </form>
        </div>
      )}

      {/* 📚 Blog list */}
      <div className="blogs-container grid grid-cols-1 md:grid-cols-2 gap-6 container mx-auto px-4">
        {blogs.map((blog) => (
          <div key={blog._id} className="blog-post mb-8 p-6 bg-white shadow-lg rounded-lg">
            <h3 className="font-semibold text-2xl text-gray-800 mb-3">{blog.newTitle}</h3>
            <p className="text-gray-400 text-sm mb-4">{blog.date}</p>
            <p className="text-gray-600 mb-4">{blog.newContent}</p>

            <span
              className="text-blue-500 cursor-pointer"
              onClick={() => handleLike(blog._id)}
            >
              Like
            </span>
            <span className="ml-2">{blog.likes} Likes</span>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default Blogs;
