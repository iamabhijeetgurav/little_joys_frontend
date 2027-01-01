import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearAdminSession, getAdminSession } from "../../features/auth/adminSession";

const AdminLayout = () => {
  const navigate = useNavigate();
  const session = getAdminSession();

  const logout = () => {
    clearAdminSession();
    navigate("/login", { replace: true });
  };

  return (
    <main className="admin-authenticated-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span>Little Joys</span><strong>Admin</strong></div>
        <nav>
          <NavLink end to="/">Overview</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/cakes">Cakes</NavLink>
          <NavLink to="/addons">Add-ons</NavLink>
          <NavLink to="/customers">Customers</NavLink>
        </nav>
      </aside>
      <section className="admin-workspace">
        <header className="admin-topbar">
          <div><p>Welcome back</p><h1>{session?.user?.name || "Administrator"}</h1></div>
          <button type="button" onClick={logout}>Sign out</button>
        </header>
        <Outlet />
      </section>
    </main>
  );
};

export default AdminLayout;
