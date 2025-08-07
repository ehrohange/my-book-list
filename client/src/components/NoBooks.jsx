import { Book } from "lucide-react";
import { Link } from "react-router-dom";

const NoBooks = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center">
      <div className="bg-accent rounded-full p-8">
        <Book className="size-10 text-base-100/90" />
      </div>
      <h3 className="text-2xl font-bold text-base-content/90">No listing yet</h3>
      <p className="text-base-content/70">
        📚 Start your reading adventure! Add your first book and let your literary journey begin with MyBookList. 🌟
      </p>
      <Link to="/booklist/create" className="btn btn-neutral">
        Add A Book Listing
      </Link>
    </div>
  );
};

export default NoBooks;
