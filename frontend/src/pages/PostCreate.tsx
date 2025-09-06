import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPost } from "../services/postService";

export function PostCreate() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    createPost({ title, body, status: false }).then(() => navigate("/"));
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
      <div className="w-full max-w-3xl relative">

        <div className="absolute -top-32 -left-32 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full opacity-30 animate-pulse"></div>

        <div className="relative z-10 bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">📝 Create New Post</h1>
            <Link
              to="/"
              className="inline-block px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow hover:from-purple-500 hover:to-blue-500 transition"
            >
              ← Back to Posts
            </Link>
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter post title"
                className="w-full px-5 py-3 border rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Body</label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Enter post body"
                rows={5}
                className="w-full px-5 py-3 border rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-2xl shadow hover:from-green-600 hover:to-green-700 transition"
            >
              Create Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
