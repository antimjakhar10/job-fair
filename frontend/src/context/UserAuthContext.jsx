import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const UserAuthContext = createContext();

const API =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : window.location.origin);

export function UserAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userToken, setUserToken] = useState(
    localStorage.getItem("jobfair_user_token") || ""
  );
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadNotifications = async () => {
    if (!userToken) {
      setUnreadCount(0);
      return;
    }

    try {
      const res = await axios.get(`${API}/api/notifications/my`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      const notifications = res.data?.data || [];
      setUnreadCount(notifications.filter((item) => !item.isRead).length);
    } catch (error) {
      setUnreadCount(0);
    }
  };

  const fetchUser = async () => {
    if (!userToken) {
      setUser(null);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${API}/api/users/me`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      setUser(res.data?.data || null);
      fetchUnreadNotifications();
    } catch (error) {
      localStorage.removeItem("jobfair_user_token");
      setUserToken("");
      setUser(null);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [userToken]);

  const login = (token, userData) => {
    localStorage.setItem("jobfair_user_token", token);
    setUserToken(token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("jobfair_user_token");
    setUserToken("");
    setUser(null);
    setUnreadCount(0);
  };

  return (
    <UserAuthContext.Provider
      value={{
        user,
        userToken,
        loading,
        unreadCount,
        login,
        logout,
        fetchUser,
        fetchUnreadNotifications,
        API,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
}

export const useUserAuth = () => useContext(UserAuthContext);