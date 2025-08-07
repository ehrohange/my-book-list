import LandingPage from "./pages/LandingPage";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import BookListPage from "./pages/BookListPage";
import AddBookPage from "./pages/AddBookPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import HideLoginAndHomeRoutes from "./routes/HideLoginAndHomeRoutes";
import PrivateRoutes from "./routes/PrivateRoutes";

function App() {
  return (
    <div className="relative h-full w-full bg-base-100/60">
      <Routes>
        {/* Unprotected routes */}
        <Route element={<HideLoginAndHomeRoutes />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Protected routes */}
        <Route element={<PrivateRoutes />}>
          <Route path="/booklist" element={<BookListPage />} />
          <Route path="/booklist/create" element={<AddBookPage />} />
          <Route path="/booklist/book/:id" element={<BookDetailsPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
