import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import {
  AppBar, Toolbar, Typography, Button, Box, Container
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import StarIcon from "@mui/icons-material/Star";
import AllNotificationsPage from "./pages/AllNotificationsPage";
import PriorityPage from "./pages/PriorityPage";
import { Log } from "logging-middleware";
import { ReadProvider } from "./state/ReadContext";

export default function App() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    Log("frontend", "info", "page", `route changed to ${pathname}`);
  }, [pathname]);

  return (
    <ReadProvider>
      <AppBar position="sticky" elevation={1}>
        <Toolbar>
          <NotificationsIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Campus Notifications
          </Typography>
          <Button
            color="inherit"
            component={Link}
            to="/"
            startIcon={<NotificationsIcon />}
            sx={{ fontWeight: pathname === "/" ? 700 : 400 }}
          >
            All
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/priority"
            startIcon={<StarIcon />}
            sx={{ fontWeight: pathname === "/priority" ? 700 : 400 }}
          >
            Priority
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Box>
          <Routes>
            <Route path="/" element={<AllNotificationsPage />} />
            <Route path="/priority" element={<PriorityPage />} />
          </Routes>
        </Box>
      </Container>
    </ReadProvider>
  );
}
