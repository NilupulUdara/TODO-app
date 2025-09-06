import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPost } from "../services/postService";

export function PostShow() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (id) {
      getPost(id).then((res) => {
        setTitle(res.data.title);
        setBody(res.data.body);
      });
    }
  }, [id]);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
      <div className="w-full max-w-3xl relative">

        
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full opacity-30 animate-pulse"></div>

        <div className="relative z-10 bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">📄 Task Details</h1>
            <Link
              to="/"
              className="inline-block px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow hover:from-purple-500 hover:to-blue-500 transition"
            >
              ← Back to Tasks
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">{title}</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{body}</p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to={`/edit/${id}`}
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-500 to-green-600 rounded-2xl shadow hover:from-green-600 hover:to-green-700 transition"
            >
              Edit Task
            </Link>
            <Link
              to="/"
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-gray-500 to-gray-600 rounded-2xl shadow hover:from-gray-600 hover:to-gray-700 transition"
            >
              Back to Tasks
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
