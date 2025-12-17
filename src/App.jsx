import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Layout from "./components/Layout";

import UsersList from "./pages/UsersList";
import RatingsList from "./pages/RatingsList";

import DashboardHome from "./pages/DashboardHome";
import SellersList from "./pages/SellersList";
import SellerDetails from "./pages/SellerDetails";
import OffersList from "./pages/OffersList";
import FeedbackList from "./pages/FeedbackList";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<DashboardHome />} />
              <Route path="/sellers" element={<SellersList />} />
              <Route path="/sellers/:sellerId" element={<SellerDetails />} />
              <Route path="/offers" element={<OffersList />} />
              <Route path="/feedback" element={<FeedbackList />} />
              <Route path="/users" element={<UsersList />} />
              <Route path="/ratings" element={<RatingsList />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
