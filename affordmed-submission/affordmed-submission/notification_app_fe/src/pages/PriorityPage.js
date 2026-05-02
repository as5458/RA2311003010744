import React, { useState, useMemo } from "react";
import {
  Box, Typography, CircularProgress, Alert,
  TextField, MenuItem, Stack
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";
import { topN } from "../utils/priority";
import { useRead } from "../state/ReadContext";
import { Log } from "logging-middleware";

const TYPES = ["All", "Placement", "Result", "Event"];
const LIMITS = [5, 10, 15, 20];

export default function PriorityPage() {
  const [limit, setLimit] = useState(10);
  const [type, setType] = useState("All");
  const { isRead } = useRead();

  const apiParams = useMemo(() => {
    const p = {};
    if (type !== "All") p.notification_type = type;
    return p;
  }, [type]);

  const { data, loading, error } = useNotifications(apiParams);

  // Compute top-N over UNREAD only — the priority inbox
  // is meant to surface what the user has not yet seen.
  const top = useMemo(() => {
    const unread = data.filter(n => !isRead(n.ID));
    return topN(unread, limit);
  }, [data, limit, isRead]);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
        Priority Inbox
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Top {limit} most important unread notifications
        (Placement &gt; Result &gt; Event, then newest first).
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <TextField
          select label="Show top" value={limit}
          onChange={e => {
            const v = Number(e.target.value);
            Log("frontend", "info", "page", `priority limit -> ${v}`);
            setLimit(v);
          }}
          sx={{ minWidth: 140 }}
        >
          {LIMITS.map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
        </TextField>

        <TextField
          select label="Type" value={type}
          onChange={e => {
            Log("frontend", "info", "page", `priority type -> ${e.target.value}`);
            setType(e.target.value);
          }}
          sx={{ minWidth: 160 }}
        >
          {TYPES.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
        </TextField>
      </Stack>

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

      {!loading && !error && top.length === 0 && (
        <Alert severity="success">
          You're all caught up — no unread priority notifications.
        </Alert>
      )}

      {top.map(n => (
        <NotificationCard key={n.ID} note={n} />
      ))}
    </Box>
  );
}
