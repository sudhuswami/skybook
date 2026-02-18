import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import SearchPage from "../pages/SearchPage";
import BookingLayout from "../layouts/BookingLayout";
import FlightsPage from "../pages/booking/FlightsPage";
import PassengerPage from "../pages/booking/PassengerPage";
import ExtrasPage from "../pages/booking/ExtrasPage";
import CheckoutPage from "../pages/booking/CheckoutPage";
import ConfirmationPage from "../pages/booking/ConfirmationPage";

const AppRouter = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/search" element={<SearchPage />} />

        <Route path="/booking" element={<BookingLayout />}>
          <Route path="flights" element={<FlightsPage />} />
          <Route path="passenger" element={<PassengerPage />} />
          <Route path="extras" element={<ExtrasPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="confirmation" element={<ConfirmationPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/search" />} />
    </Routes>
  );
};

export default AppRouter;

