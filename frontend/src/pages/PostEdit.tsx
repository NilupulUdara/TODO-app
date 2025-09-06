import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getPost, updatePost } from "../services/postService";

export function PostEdit() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getPost(id).then((res) => {
        setTitle(res.data.title);
        setBody(res.data.body);
        setStatus(res.data.status);
      });
    }
  }, [id]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    updatePost(id, { title, body, status }).then(() => navigate("/"));
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
      <div className="w-full max-w-3xl relative">

        <div className="absolute -top-32 -left-32 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full opacity-30 animate-pulse"></div>

        <div className="relative z-10 bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">✏️ Edit Task</h1>
            <Link
              to="/"
              className="inline-block px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow hover:from-purple-500 hover:to-blue-500 transition"
            >
              ← Back to Tasks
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

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={status}
                onChange={(e) => setStatus(e.target.checked)}
                className="h-4 w-4 text-indigo-500 rounded border-gray-300 focus:ring-indigo-500"
              />
              <label className="text-gray-700 font-medium">Status</label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-2xl shadow hover:from-green-600 hover:to-green-700 transition"
            >
              Update Task
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
