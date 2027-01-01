import { useEffect, useState } from "react";
import { cancelOrder, getOrder, getOrders, updateOrderStatus } from "../../../api/orderApi";

const NEXT_STATUS = {
  PLACED: "CONFIRMED",
  CONFIRMED: "BAKING",
  BAKING: "OUT_FOR_DELIVERY",
  OUT_FOR_DELIVERY: "DELIVERED"
};

const statusLabel = status => String(status || "").replaceAll("_", " ");

const OrdersPage = () => {
  const [pageData, setPageData] = useState({ content: [], page: 0, size: 20, totalElements: 0, totalPages: 0 });
  const [page, setPage] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const loadOrders = async currentPage => {
    setLoading(true);
    setError("");
    try {
      setPageData(await getOrders(currentPage, 20));
    } catch (requestError) {
      setError(requestError.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders(page);
  }, [page]);

  const openOrder = async id => {
    setLoading(true);
    setError("");
    try {
      setSelectedOrder(await getOrder(id));
    } catch (requestError) {
      setError(requestError.message || "Unable to load order details.");
    } finally {
      setLoading(false);
    }
  };

  const refreshOrder = async id => {
    const [orders, details] = await Promise.all([getOrders(page, 20), getOrder(id)]);
    setPageData(orders);
    setSelectedOrder(details);
  };

  const advanceStatus = async order => {
    const nextStatus = NEXT_STATUS[order.status];
    if (!nextStatus) {
      return;
    }

    setLoading(true);
    setError("");
    setStatusMessage("");
    try {
      await updateOrderStatus(order.id, nextStatus);
      await refreshOrder(order.id);
      setStatusMessage(`Order moved to ${statusLabel(nextStatus)}.`);
    } catch (requestError) {
      setError(requestError.message || "Unable to update the order.");
    } finally {
      setLoading(false);
    }
  };

  const cancelSelectedOrder = async order => {
    if (!window.confirm(`Cancel order #${order.id}?`)) {
      return;
    }

    setLoading(true);
    setError("");
    setStatusMessage("");
    try {
      await cancelOrder(order.id);
      await refreshOrder(order.id);
      setStatusMessage("Order cancelled.");
    } catch (requestError) {
      setError(requestError.message || "Unable to cancel the order.");
    } finally {
      setLoading(false);
    }
  };

  const canCancel = order => order && !["DELIVERED", "CANCELLED"].includes(order.status);

  return (
    <section className="admin-module">
      <div className="admin-module-heading">
        <div>
          <p>Order management</p>
          <h2>Orders</h2>
        </div>
      </div>

      {error && <div className="admin-form-message error" role="alert">{error}</div>}
      {statusMessage && <div className="admin-form-message" role="status">{statusMessage}</div>}

      <div className="admin-order-layout">
        <div className="admin-order-table">
          {loading && <p>Loading orders...</p>}
          {!loading && pageData.content.map(order => (
            <button type="button" className="admin-order-row" key={order.id} onClick={() => openOrder(order.id)}>
              <strong>#{order.id}</strong>
              <span>{order.username}</span>
              <span className={`admin-order-status ${String(order.status).toLowerCase()}`}>{statusLabel(order.status)}</span>
              <strong>{order.totalCost}</strong>
            </button>
          ))}
          {!loading && pageData.content.length === 0 && <p>No orders found.</p>}
          <div className="admin-pagination">
            <button type="button" disabled={page === 0 || loading} onClick={() => setPage(current => current - 1)}>Previous</button>
            <span>Page {pageData.page + 1} of {Math.max(pageData.totalPages, 1)}</span>
            <button type="button" disabled={page + 1 >= pageData.totalPages || loading} onClick={() => setPage(current => current + 1)}>Next</button>
          </div>
        </div>

        {selectedOrder && (
          <aside className="admin-order-details">
            <div className="admin-order-details-heading">
              <div>
                <p>Order #{selectedOrder.id}</p>
                <h3>{statusLabel(selectedOrder.status)}</h3>
              </div>
              <button type="button" onClick={() => setSelectedOrder(null)}>Close</button>
            </div>
            <dl>
              <dt>Customer</dt><dd>{selectedOrder.username}</dd>
              <dt>Delivery date</dt><dd>{selectedOrder.deliveryDate || "-"}</dd>
              <dt>Contact</dt><dd>{selectedOrder.contactPhone || "-"}</dd>
              <dt>Address</dt><dd>{selectedOrder.address || "-"}</dd>
              <dt>Cake message</dt><dd>{selectedOrder.messageOnCake || "-"}</dd>
              <dt>Items total</dt><dd>{selectedOrder.itemsTotal}</dd>
              <dt>Shipping</dt><dd>{selectedOrder.shippingCost}</dd>
              <dt>Total</dt><dd>{selectedOrder.totalCost}</dd>
            </dl>
            <div className="admin-order-items">
              <h4>Items</h4>
              {(selectedOrder.items || []).map((item, index) => (
                <div key={`${item.productId}-${index}`}>
                  <span>{item.productName} ({item.type}) × {item.quantity}</span>
                  <strong>{item.lineTotal}</strong>
                </div>
              ))}
            </div>
            <div className="admin-order-actions">
              {NEXT_STATUS[selectedOrder.status] && (
                <button type="button" disabled={loading} onClick={() => advanceStatus(selectedOrder)}>
                  Move to {statusLabel(NEXT_STATUS[selectedOrder.status])}
                </button>
              )}
              {canCancel(selectedOrder) && (
                <button type="button" className="admin-danger-button" disabled={loading} onClick={() => cancelSelectedOrder(selectedOrder)}>Cancel order</button>
              )}
            </div>
          </aside>
        )}
      </div>
    </section>
  );
};

export default OrdersPage;
