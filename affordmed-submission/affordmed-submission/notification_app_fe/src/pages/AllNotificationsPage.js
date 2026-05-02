import React, { useState, useMemo } from "react";
import {
  Box, Typography, CircularProgress, Alert, Pagination, Stack
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import TypeFilter from "../components/TypeFilter";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "logging-middleware";

const PAGE_SIZE = 8;

export default function AllNotificationsPage() {
  const [type, setType] = useState("All");
  const [page, setPage] = useState(1);

  // Fetch using server-side filter when a specific type is chosen.
  const apiParams = useMemo(() => {
    const p = {};
    if (type !== "All") p.notification_type = type;
    return p;
  }, [type]);

  const { data, loading, error } = useNotifications(apiParams);

  React.useEffect(() => { setPage(1); }, [type]);

  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const paged = data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
        All Notifications
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Tap a card to mark it as read.
      </Typography>

      <TypeFilter value={type} onChange={setType} />

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress />
        </Box>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Failed to load notifications: {error.message}
        </Alert>
      )}

      {!loading && !error && paged.length === 0 && (
        <Alert severity="info">No notifications to show.</Alert>
      )}

      {paged.map(n => (
        <NotificationCard key={n.ID} note={n} />
      ))}

      {totalPages > 1 && (
        <Stack alignItems="center" sx={{ mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, p) => {
              Log("frontend", "info", "page", `all-notifications page -> ${p}`);
              setPage(p);
            }}
            color="primary"
          />
        </Stack>
      )}
    </Box>
  );
}
