import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import AddonsPage from "../features/addons/pages/AddonsPage";
import CakesPage from "../features/cakes/pages/CakesPage";
import LoginPage from "../features/auth/pages/LoginPage";
import CustomersPage from "../features/customers/pages/CustomersPage";
import OrdersPage from "../features/orders/pages/OrdersPage";
import AdminLayout from "./layout/AdminLayout";
import OverviewPage from "./pages/OverviewPage";
import { getAdminSession } from "../features/auth/adminSession";

const ProtectedLayout = () => {
  const location = useLocation();
  const session = getAdminSession();

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};

const AppRouter = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedLayout />}>
      <Route element={<AdminLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/cakes" element={<CakesPage />} />
        <Route path="/addons" element={<AddonsPage />} />
        <Route path="/customers" element={<CustomersPage />} />
      </Route>
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRouter;
