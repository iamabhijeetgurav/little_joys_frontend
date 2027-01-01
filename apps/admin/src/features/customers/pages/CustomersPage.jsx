import { useEffect, useState } from "react";
import { getCustomers, getJsonAuth, patchJsonAuth } from "../../../api/userApi";

const CustomersPage = () => {
  const [customersPage, setCustomersPage] = useState({
    content: [],
    number: 0,
    size: 20,
    totalElements: 0,
    totalPages: 0
  });
  const [page, setPage] = useState(0);
  const [searchType, setSearchType] = useState("email");
  const [searchValue, setSearchValue] = useState("");
  const [searchedCustomer, setSearchedCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const loadCustomers = async (pageNumber = page) => {
    setLoading(true);
    setError("");
    try {
      setCustomersPage(await getCustomers(pageNumber, 20));
    } catch (requestError) {
      setError(requestError.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers(page);
  }, [page]);

  const searchCustomer = async event => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setStatusMessage("");
    setSearchedCustomer(null);

    const params = new URLSearchParams({
      email: searchType === "email" ? searchValue.trim() : "",
      mobile: searchType === "mobile" ? searchValue.trim() : ""
    });

    try {
      setSearchedCustomer(await getJsonAuth(`/findByEmailOrMobile?${params.toString()}`));
    } catch (requestError) {
      setError(requestError.message || "Unable to find the customer.");
    } finally {
      setLoading(false);
    }
  };

  const toggleCustomer = async customer => {
    if (!customer) {
      return;
    }

    setLoading(true);
    setError("");
    setStatusMessage("");

    const isActive = String(customer.status).toUpperCase() === "ACTIVE";
    const action = isActive ? "disableuser" : "enableuser";

    try {
      const result = await patchJsonAuth(`/${action}/${encodeURIComponent(customer.name)}`);
      const updatedStatus = isActive ? "INACTIVE" : "ACTIVE";
      setStatusMessage(typeof result === "string" ? result : `Customer ${isActive ? "disabled" : "enabled"} successfully.`);
      setCustomersPage(current => ({
        ...current,
        content: current.content.map(item =>
          item.name === customer.name ? { ...item, status: updatedStatus } : item
        )
      }));
      setSearchedCustomer(current =>
        current?.name === customer.name ? { ...current, status: updatedStatus } : current
      );
    } catch (requestError) {
      setError(requestError.message || "Unable to update the customer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-module">
      <div className="admin-module-heading">
        <div>
          <p>Customer management</p>
          <h2>Customers</h2>
        </div>
      </div>

      <form className="admin-search-form" onSubmit={searchCustomer}>
        <label htmlFor="customer-search-type">Search by</label>
        <select id="customer-search-type" value={searchType} onChange={event => setSearchType(event.target.value)}>
          <option value="email">Email</option>
          <option value="mobile">Mobile</option>
        </select>
        <label htmlFor="customer-search-value">{searchType === "email" ? "Email address" : "Mobile number"}</label>
        <input
          id="customer-search-value"
          value={searchValue}
          onChange={event => setSearchValue(event.target.value)}
          required
        />
        <button type="submit" disabled={loading}>{loading ? "Searching..." : "Search"}</button>
      </form>

      {error && <div className="admin-form-message error" role="alert">{error}</div>}
      {statusMessage && <div className="admin-form-message" role="status">{statusMessage}</div>}

      {searchedCustomer && (
        <article className="admin-user-card">
          <div>
            <p className="admin-user-name">{searchedCustomer.name}</p>
            <p>{searchedCustomer.email}</p>
            <p>{searchedCustomer.mobile}</p>
          </div>
          <div className="admin-user-status">
            <CustomerStatus customer={searchedCustomer} />
            <button type="button" disabled={loading} onClick={() => toggleCustomer(searchedCustomer)}>
              {String(searchedCustomer.status).toUpperCase() === "ACTIVE" ? "Disable" : "Enable"}
            </button>
          </div>
        </article>
      )}

      <div className="admin-user-table">
        <div className="admin-user-table-head">
          <strong>Name</strong>
          <strong>Email</strong>
          <strong>Mobile</strong>
          <strong>Status</strong>
          <strong>Action</strong>
        </div>
        {loading && <p className="admin-user-table-empty">Loading customers...</p>}
        {!loading && customersPage.content.map(customer => (
          <div className="admin-user-table-row" key={customer.name}>
            <span>{customer.name}</span>
            <span>{customer.email}</span>
            <span>{customer.mobile}</span>
            <CustomerStatus customer={customer} />
            <button type="button" disabled={loading} onClick={() => toggleCustomer(customer)}>
              {String(customer.status).toUpperCase() === "ACTIVE" ? "Disable" : "Enable"}
            </button>
          </div>
        ))}
        {!loading && customersPage.content.length === 0 && (
          <p className="admin-user-table-empty">No customers found.</p>
        )}
      </div>

      <div className="admin-pagination">
        <button type="button" disabled={page === 0 || loading} onClick={() => setPage(current => current - 1)}>Previous</button>
        <span>Page {customersPage.number + 1} of {Math.max(customersPage.totalPages, 1)}</span>
        <button type="button" disabled={page + 1 >= customersPage.totalPages || loading} onClick={() => setPage(current => current + 1)}>Next</button>
      </div>
    </section>
  );
};

const CustomerStatus = ({ customer }) => {
  const active = String(customer.status).toUpperCase() === "ACTIVE";
  return <span className={active ? "active" : "inactive"}>{customer.status}</span>;
};

export default CustomersPage;
