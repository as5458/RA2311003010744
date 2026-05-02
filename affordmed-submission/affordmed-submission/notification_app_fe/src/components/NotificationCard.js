import React from "react";
import { Card, CardActionArea, CardContent, Typography, Chip, Box, Stack } from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import WorkIcon from "@mui/icons-material/Work";
import { useRead } from "../state/ReadContext";

const TYPE_META = {
  Placement: { color: "primary",   icon: <WorkIcon fontSize="small" /> },
  Result:    { color: "secondary", icon: <EmojiEventsIcon fontSize="small" /> },
  Event:     { color: "default",   icon: <EventIcon fontSize="small" /> }
};

function formatTimestamp(ts) {
  try {
    const d = new Date(ts);
    return d.toLocaleString();
  } catch { return ts; }
}

export default function NotificationCard({ note }) {
  const { isRead, markRead } = useRead();
  const read = isRead(note.ID);
  const meta = TYPE_META[note.Type] || TYPE_META.Event;

  return (
    <Card
      variant="outlined"
      sx={{
        mb: 1.5,
        borderLeft: read ? "4px solid transparent" : `4px solid`,
        borderLeftColor: read ? "transparent" : "primary.main",
        bgcolor: read ? "action.hover" : "background.paper",
        opacity: read ? 0.75 : 1,
        transition: "all 0.2s"
      }}
    >
      <CardActionArea onClick={() => markRead(note.ID)}>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <Chip
              icon={meta.icon}
              label={note.Type}
              color={meta.color}
              size="small"
              variant={read ? "outlined" : "filled"}
            />
            {!read && (
              <Chip label="NEW" color="error" size="small" sx={{ fontWeight: 700 }} />
            )}
            <Box sx={{ flexGrow: 1 }} />
            <Typography variant="caption" color="text.secondary">
              {formatTimestamp(note.Timestamp)}
            </Typography>
          </Stack>
          <Typography variant="body1" sx={{ fontWeight: read ? 400 : 600 }}>
            {note.Message}
          </Typography>
          <Typography variant="caption" color="text.disabled" sx={{ display: "block", mt: 0.5 }}>
            ID: {note.ID}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
