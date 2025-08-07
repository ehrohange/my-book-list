import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow w-full max-w-6xl px-6 flex flex-col-reverse md:flex-row items-center justify-center gap-16 mx-auto py-20">
        <img
          src={`/graphics/graphic-1.webp`}
          alt="capybara reading a book"
          className="aspect-square max-w-96 md:size-1/2 md:max-w-none"
        />
        <div className="flex flex-col gap-5 text-center items-center md:text-start md:items-start">
          <div className="flex flex-col text-neutral text-4xl font-primary">
            <h1>Welcome to MYBOOKLIST!</h1>
            <h1>Your online book diary</h1>
          </div>
          <p className="text-xl">
            Whether you're planning your next read or celebrating a finished book, MyBookList helps you stay on top of your reading life — simple, personal, and always organized.
          </p>

          <Link
            to={"/login"}
            className="btn btn-neutral w-full max-w-52 hover:scale-[1.05]"
          >
            <span>Get Started!</span>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LandingPage;
