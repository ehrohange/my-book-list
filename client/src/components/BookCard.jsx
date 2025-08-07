import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2Icon } from "lucide-react";
import api from "../lib/axios";
import toast from "react-hot-toast";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

const BookCard = ({ book, setBooks }) => {
  const token = useAuthHeader();
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();

    if (!window.confirm("Are you sure to delete this book?")) return;

    try {
      if (!token) {
        toast.error("No token found. Please login again.");
        return;
      }
      setIsLoading(true);
      await api.delete(`/books/delete/${id}`, {
        headers: {
          Authorization: token,
        },
      });

      setBooks((prev) => prev.filter((book) => book.id !== id));
      toast.success("Book deleted successfully!");
      setIsLoading(false);
    } catch (error) {
      toast.error("Failed to delete book.");
      setIsLoading(false);
      return;
    }
  };

  return (
    <Link
      to={`/booklist/book/${book.id}`}
      className="card relative bg-white shadow-xl !overflow-clip ani border-b-4 border-base-200"
    >
      <div className="card-body !p-0 !overflow-clip">
        <img
          src={book.cover || ""}
          alt={book.title}
          className="w-full aspect-square object-cover mb-1"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/graphics/graphic-2.webp";
          }}
        />
        <div className="flex flex-col w-full gap-1 items-center pb-4 px-2 mt-[-6px]">
          <h2 className="card-title line-clamp-1 font-bold text-neutral text-center uppercase text-xl">
            {book.title}
          </h2>
          <p className="truncate mt-[-8px] text-accent font-semibold">
            By {book.author}
          </p>
          <p className="line-clamp-2 text-neutral/65 text-sm mt-[-4px]">
            {book.description}
          </p>
        </div>
        <div className="absolute pt-4 left-0 px-4 w-full card-actions flex justify-between items-center">
          <span
            className={`border-[2px] ${
              book.status === "To Read"
                ? "bg-[#848484] text-[#EEEEEE] border-[#C1C1C1]"
                : book.status === "Reading"
                ? "bg-[#FFE100] text-[#675B00] border-[#FFF07F]"
                : "bg-[#54DA00] text-[#1C4A00] border-[#A9EC7F]"
            } text-sm px-3 py-1 rounded-md min-w-22 text-center h-8 font-semibold`}
          >
            {book.status}
          </span>
          <button
            className="btn bg-error h-8 btn-xs text-error text-xs"
            onClick={(e) => handleDelete(e, book.id)}
          >
            {isLoading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>{" "}
                Deleting...
              </>
            ) : (
              <Trash2Icon className="size-4" />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
