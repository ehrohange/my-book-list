import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";
import { Link } from "react-router-dom";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { Book, PlusCircleIcon } from "lucide-react";
import BookCard from "../components/BookCard";
import NoBooks from "../components/NoBooks";

const BookListPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = useAuthHeader();

  useEffect(() => {
    if (!token) {
      toast.error("No token found. Please login again.");
      return;
    }

    const jwt = token.split(" ")[1];
    const decodedToken = jwtDecode(jwt);

    const fetchBookList = async () => {
      try {
        const res = await api.get(`/books/${decodedToken.email}`, {
          headers: {
            Authorization: token,
          },
        });
        setBooks(res.data);
        setLoading(false);
      } catch (error) {
        if (error.response && error.response.status === 429) {
        } else {
          toast.error("Failed to fetch book list. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchBookList();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="max-w-6xl min-h-screen md:min-h-0 flex-grow mx-auto w-full p-4">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h1 className="text-2xl sm:text-4xl font-primary text-neutral">
            My Books
          </h1>
          <Link
            to="/booklist/create"
            className="btn btn-neutral btn-sm sm:btn-md"
          >
            <PlusCircleIcon className="size-4 md:size-6" />
            Add Book
          </Link>
        </div>
        {books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} setBooks={setBooks} />
            ))}
          </div>
        ) : (
          <div className="flex-grow flex items-center justify-center">
            <NoBooks />
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default BookListPage;
