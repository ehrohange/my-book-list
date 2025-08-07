import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { jwtDecode } from "jwt-decode";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AddBookPage = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("To Read");
  const [cover, setCover] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const token = useAuthHeader();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error("No token found. Please login again.");
      return;
    }

    const jwt = token.split(" ")[1];
    const decodedToken = jwtDecode(jwt);

    if (!title.trim() || !author.trim() || !description.trim() || !cover.trim() || !status) {
      toast.error("All fields are required!");
      return;
    }

    setIsLoading(true);

    try {
      await api.post(
        `/books/create/${decodedToken.email}`,
        {
          title,
          author,
          description,
          cover,
          status,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );
      toast.success("Book listing created successfully!");
      navigate("/booklist");
    } catch (error) {
      if (error.response.status === 429) {
        toast.error("Slow down! You're creating books too fast!", {
          duration: 4000,
          icon: "💀",
        });
      } else {
        toast.error("Failed to create book listing. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary/10 flex flex-col">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to="/booklist" className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5 text-neutral" />
            <span className="text-neutral">Back to Booklist</span>
          </Link>
          <div className="card bg-white border-b-4 border-base-200">
            <div className="card-body">
              <h2 className="card-title text-neutral/90 text-2xl">
                Create New Book Listing
              </h2>
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Book Title"
                    value={title}
                    className="input input-bordered bg-gray-100"
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Author Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Author Name"
                    value={author}
                    className="input input-bordered bg-gray-100"
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Description</span>
                  </label>
                  <textarea
                    placeholder="Write the description of the book here..."
                    value={description}
                    className="textarea textarea-bordered h-24 bg-gray-100"
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="w-full flex flex-col sm:flex-row-reverse items-center justify-between gap-2">
                  <div className="form-control flex-2 w-full">
                    <label className="label">
                      <span className="label-text">Status</span>
                    </label>
                    <select
                      className="select select-bordered bg-white font-semibold text-center"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="To Read">To Read</option>
                      <option value="Reading">Reading</option>
                      <option value="Finished">Finished</option>
                    </select>
                  </div>
                  <div className="form-control flex-3 w-full">
                    <label className="label">
                      <span className="label-text">
                        Book Cover Image URL / NA
                      </span>
                    </label>
                    <input
                      type="text"
                      placeholder="Book Cover Image URL / NA"
                      value={cover}
                      className="input input-bordered bg-gray-100"
                      onChange={(e) => setCover(e.target.value)}
                    />
                  </div>
                </div>
                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    className="btn btn-neutral mt-2"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-1">
                        <span className="loading loading-spinner loading-sm"></span>
                        <span>Creating...</span>
                      </span>
                    ) : (
                      "Create Listing"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AddBookPage;
