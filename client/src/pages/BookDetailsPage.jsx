import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../lib/axios";
import { ArrowLeftIcon, SaveIcon, Trash2Icon } from "lucide-react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { jwtDecode } from "jwt-decode";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const BookDetailsPage = () => {
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  const token = useAuthHeader();

  const jwt = token.split(" ")[1];
  const decodedToken = jwtDecode(jwt);

  useEffect(() => {
    if (!token) {
      toast.error("No token found. Please login again.");
      return;
    }
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/book/${id}`, {
          headers: {
            Authorization: token,
          },
        });
        setBook(res.data);
      } catch (error) {
        toast.error("Failed to fetch the book.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <span className="loading loading-dots loading-lg"></span>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <span className="loading loading-dots loading-lg"></span>
      </div>
    );
  }

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this book listing?"))
      return;

    try {
      await api.delete(`/books/delete/${id}`, {
        headers: {
          Authorization: token,
        },
      });
      toast.success("Book listing deleted");
      navigate("/booklist");
    } catch (error) {
      toast.error("Error in deleting book listing.");
    }
  };

  const handleSave = async () => {
    if (
      !book.title.trim() ||
      !book.author.trim() ||
      !book.description.trim() ||
      !book.cover.trim() ||
      !book.status
    ) {
      toast.error("All fields are required!");
      return;
    }
    try {
      setSaving(true);
      await api.put(`/books/update/${id}`, book, {
        headers: {
          Authorization: token,
        },
      });
      toast.success("Book listing updated successfully!");
      navigate("/booklist");
    } catch (error) {
      toast.error("Failed to update book listing.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary/10 flex flex-col">
      <Navbar />
      <div className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/booklist" className="btn btn-ghost">
              <ArrowLeftIcon className="size-5 text-neutral" />
              <span className="text-neutral">Back to Booklist</span>
            </Link>
            <button
              onClick={handleDelete}
              className="btn btn-error btn-outline"
            >
              <Trash2Icon className="size-5" />
              Delete Book
            </button>
          </div>
          <div className="card bg-white border-b-4 border-base-200">
            <div className="card-body">
              <h2 className="card-title text-neutral/90 text-2xl">
                Create New Book Listing
              </h2>
              <form className="space-y-2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Book Title"
                    value={book.title}
                    className="input input-bordered bg-gray-100"
                    onChange={(e) =>
                      setBook({ ...book, title: e.target.value })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Author Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Author Name"
                    value={book.author}
                    className="input input-bordered bg-gray-100"
                    onChange={(e) =>
                      setBook({ ...book, author: e.target.value })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Description</span>
                  </label>
                  <textarea
                    placeholder="Write the description of the book here..."
                    value={book.description}
                    className="textarea textarea-bordered h-24 bg-gray-100"
                    onChange={(e) =>
                      setBook({ ...book, description: e.target.value })
                    }
                  />
                </div>
                <div className="w-full flex flex-col sm:flex-row-reverse items-center justify-between gap-2">
                  <div className="form-control flex-2 w-full">
                    <label className="label">
                      <span className="label-text">Status</span>
                    </label>
                    <select
                      className="select select-bordered bg-white font-semibold text-center"
                      value={book.status}
                      onChange={(e) =>
                        setBook({ ...book, status: e.target.value })
                      }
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
                      value={book.cover}
                      className="input input-bordered bg-gray-100"
                      onChange={(e) =>
                        setBook({ ...book, cover: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="card-actions justify-end">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="btn btn-neutral mt-2"
                    disabled={saving}
                  >
                    {saving ? (
                      <span className="flex items-center gap-1">
                        <span className="loading loading-spinner loading-sm"></span>
                        <span>Saving...</span>
                      </span>
                    ) : (
                      <>
                        <SaveIcon className="size-5" /> Save Changes
                      </>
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

export default BookDetailsPage;
