
import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  CircularProgress,
  Button,
} from "@mui/material";

function Header() {
  // -----------------------------
  // USER STATE
  // -----------------------------
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // -----------------------------
  // FETCH USER INFO FROM BACKEND
  // This calls /api/me which is protected by OAuth2 Proxy
  // and returns user identity injected from Keycloak
  // -----------------------------
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("/api/me", {
          credentials: "include", // IMPORTANT: sends auth cookie
        });

        if (!response.ok) {
          throw new Error("Failed to fetch user profile");
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // -----------------------------
  // DISPLAY LOGIC
  // fallback chain for user display name
  // -----------------------------
  const displayName =
    user?.givenName ||
    user?.username ||
    user?.email ||
    "User";

  // first letter avatar fallback
  const avatarText =
    user?.initials ||
    displayName.charAt(0).toUpperCase();

// -----------------------------
// LOGOUT HANDLER (DIRECT METHOD)
// -----------------------------
const handleLogout = () => {
  const keycloakLogout = "http://10.41.6.245:9090/realms/practice-realm/protocol/openid-connect/logout";
  const finalAppDest = encodeURIComponent("http://10.41.6.245:8080/");
  
  // Hand off to proxy, which bounces to Keycloak, which bounces back home
  window.location.href = `/oauth2/sign_out?rd=${encodeURIComponent(`${keycloakLogout}?client_id=oauth2-proxy&post_logout_redirect_uri=${finalAppDest}`)}`;
};
  // -----------------------------
  // UI
  // -----------------------------
  return (
    <AppBar position="static" color="inherit" elevation={1}>
      <Toolbar>

        {/* App Title */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Task Manager
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

          {/* Loading state while fetching user */}
          {loading ? (
            <CircularProgress size={24} />
          ) : (
            <>
              {/* User name */}
              <Typography>
                {displayName}
              </Typography>

              {/* User avatar */}
              <Avatar>
                {avatarText}
              </Avatar>

              {/* Logout button */}
              <Button color="inherit" onClick={handleLogout}>
  Logout
</Button>

            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
