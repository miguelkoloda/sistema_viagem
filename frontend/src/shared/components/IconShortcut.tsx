import type { ReactNode } from "react";
import { Paper, Tooltip } from "@mui/material";
import { Link } from "react-router-dom";

type IconShortcutProps = {
  to: string;
  icon: ReactNode;
  label?: string;
};

export function IconShortcut({ to, icon, label }: IconShortcutProps) {
  const content = (
    <Paper
      component={Link}
      to={to}
      elevation={5}
      sx={{
        width: "100%",
        aspectRatio: "1 / 1",
        minHeight: 130,
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        color: "primary.main",
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        transition: "0.2s",
        cursor: "pointer",

        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 10,
          backgroundColor: "white",
        },
      }}
    >
      {icon}
    </Paper>
  );

  if (!label) {
    return content;
  }

  return <Tooltip title={label}>{content}</Tooltip>;
}