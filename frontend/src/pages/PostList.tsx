import { useEffect, useState } from "react";
import { deletePost, getPosts, updatePost } from "../services/postService";
import type { Post } from "../types/Post";
import { Link } from "react-router-dom";

export function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPosts().then((res) => setPosts(res.data));
  }, []);

  const handleDelete = (id: number | string) => {
    if (confirm("Are you sure?")) {
      deletePost(id).then(() => {
        setPosts(posts.filter((p) => p.id !== id));
      });
    }
  };

  const toggleStatus = (post: Post) => {
    const updatedPost = { ...post, status: !post.status };
    updatePost(post.id, updatedPost).then((res) => {
      setPosts((prev) => prev.map((p) => (p.id === post.id ? res.data : p)));
    });
  };

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">📄 TODO App</h1>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none w-full sm:w-64 mb-2 sm:mb-0"
          />
          
          <Link
            to={"/create"}
            className="inline-block px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl shadow hover:from-purple-500 hover:to-indigo-500 transition"
          >
            + Create Task
          </Link>
        </div>

        <div className="hidden md:block overflow-x-auto shadow-2xl rounded-2xl border border-gray-200">
          <table className="w-full text-sm text-left text-gray-700">
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Body</th>
                <th className="px-6 py-3 text-center">Status</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post) => (
                <tr
                  key={post.id}
                  className="odd:bg-white even:bg-gray-50 border-b border-gray-200 hover:bg-gray-100 transition"
                >
                  <td className="px-6 py-3 font-semibold">{post.id}</td>
                  <td className="px-6 py-3">{post.title}</td>
                  <td className="px-6 py-3 truncate max-w-xs">{post.body}</td>
                  <td className="px-6 py-3 text-center">
                    <input
                      type="checkbox"
                      checked={post.status}
                      onChange={() => toggleStatus(post)}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </td>
                  <td className="px-6 py-3 flex justify-center gap-2">
                    <Link
                      to={`/edit/${post.id}`}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-green-500 to-green-600 rounded-2xl hover:from-green-600 hover:to-green-700 transition"
                    >
                      Edit
                    </Link>
                    <Link
                      to={`/show/${post.id}`}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl hover:from-purple-500 hover:to-indigo-600 transition"
                    >
                      Show
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-2xl hover:from-red-600 hover:to-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 md:hidden mt-4">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow-2xl rounded-2xl p-4 border border-gray-200 relative overflow-hidden"
            >
              <h2 className="text-lg font-bold text-gray-800">{post.title}</h2>
              <p className="text-gray-600 mt-1 truncate">{post.body}</p>
              <div className="flex items-center mt-3">
                <input
                  type="checkbox"
                  checked={post.status}
                  onChange={() => toggleStatus(post)}
                  className="w-5 h-5 mr-2 cursor-pointer"
                />
                <span className="text-sm text-gray-700">Completed</span>
              </div>
              <div className="flex gap-2 mt-4">
                <Link
                  to={`/edit/${post.id}`}
                  className="flex-1 text-center px-3 py-2 text-xs font-medium text-white bg-gradient-to-r from-green-500 to-green-600 rounded-2xl hover:from-green-600 hover:to-green-700 transition"
                >
                  Edit
                </Link>
                <Link
                  to={`/show/${post.id}`}
                  className="flex-1 text-center px-3 py-2 text-xs font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl hover:from-purple-500 hover:to-indigo-600 transition"
                >
                  Show
                </Link>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="flex-1 text-center px-3 py-2 text-xs font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-2xl hover:from-red-600 hover:to-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
