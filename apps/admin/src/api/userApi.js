import { userServiceUrl } from "../config/environment";
import { getAdminSession } from "../features/auth/adminSession";

const readErrorMessage = async response => {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const data = await response.json();
    return data.message || data.error || data.detail || "Unable to sign in.";
  }
  return await response.text() || "Unable to sign in.";
};

export const postJson = async (path, body) => {
  if (!userServiceUrl) {
    throw new Error("Admin API configuration is missing.");
  }

  const response = await fetch(`${userServiceUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }

  return response.status === 204 ? null : response.json();
};

const authenticatedRequest = async (path, options = {}) => {
  if (!userServiceUrl) {
    throw new Error("Admin API configuration is missing.");
  }

  const session = getAdminSession();
  if (!session?.token) {
    throw new Error("Your admin session has expired. Please sign in again.");
  }

  const response = await fetch(`${userServiceUrl}${path}`, {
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
  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
};

export const getJsonAuth = path => authenticatedRequest(path);

export const patchJsonAuth = path => authenticatedRequest(path, { method: "PATCH" });

export const getCustomers = (page = 0, size = 20) =>
  getJsonAuth(`/customers?page=${page}&size=${size}&sort=name,asc`);
