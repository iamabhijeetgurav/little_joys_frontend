import { cakeServiceUrl } from "../config/environment";
import { getAdminSession } from "../features/auth/adminSession";

const readErrorMessage = async response => {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const data = await response.json();
    return data.message || data.error || data.detail || "Unable to complete the request.";
  }
  return await response.text() || "Unable to complete the request.";
};

const authenticatedRequest = async (path, options = {}) => {
  if (!cakeServiceUrl) {
    throw new Error("Cake API configuration is missing.");
  }

  const session = getAdminSession();
  if (!session?.token) {
    throw new Error("Your admin session has expired. Please sign in again.");
  }

  const response = await fetch(`${cakeServiceUrl}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${session.token}`,
      ...options.headers
    }
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") || "";
  return contentType.includes("application/json") ? response.json() : response.text();
};

export const getAdminCakes = () => authenticatedRequest("/admin/allcakes");

export const createCake = cake => authenticatedRequest("", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(cake)
});

export const updateCake = (id, cake) => authenticatedRequest(`/editCake/${id}`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(cake)
});

export const deleteCake = id => authenticatedRequest(`/${id}`, { method: "DELETE" });
