const sessionKey = "littlejoys-admin-session";

export const hasAdminRole = user => {
  const roles = user?.role || [];
  return roles.some(role => {
    const roleName = typeof role === "string" ? role : role.roleName;
    return String(roleName || "").toUpperCase() === "ADMIN";
  });
};

export const getAdminSession = () => {
  try {
    const session = JSON.parse(sessionStorage.getItem(sessionKey));
    if (session?.token && session?.user && hasAdminRole(session.user)) {
      return session;
    }
  } catch {
    // Invalid session data is cleared below.
  }

  sessionStorage.removeItem(sessionKey);
  return null;
};

export const saveAdminSession = session => {
  sessionStorage.setItem(sessionKey, JSON.stringify(session));
};

export const clearAdminSession = () => {
  sessionStorage.removeItem(sessionKey);
};
