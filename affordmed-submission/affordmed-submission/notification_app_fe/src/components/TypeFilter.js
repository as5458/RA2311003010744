import React from "react";
import { Stack, Chip } from "@mui/material";
import { Log } from "logging-middleware";

const TYPES = ["All", "Placement", "Result", "Event"];

export default function TypeFilter({ value, onChange }) {
  return (
    <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap", gap: 1 }}>
      {TYPES.map(t => (
        <Chip
          key={t}
          label={t}
          color={value === t ? "primary" : "default"}
          variant={value === t ? "filled" : "outlined"}
          onClick={() => {
            Log("frontend", "info", "component", `type filter changed to ${t}`);
            onChange(t);
          }}
        />
      ))}
    </Stack>
  );
}
