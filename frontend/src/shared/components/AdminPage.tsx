import type { ReactNode } from "react";
import { Box, Paper, Typography } from "@mui/material";

type AdminPageProps = {
  children: ReactNode;
  maxWidth?: number;
};

type PageHeaderProps = {
  title: string;
  description: string;
  icon: ReactNode;
  action?: ReactNode;
};

type SectionCardProps = {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
};

export function AdminPage({ children, maxWidth = 1180 }: AdminPageProps) {
  return (
    <Box sx={{ width: "100%", px: { xs: 2, md: 4 }, py: { xs: 3, md: 4 } }}>
      <Box sx={{ width: "100%", maxWidth, mx: "auto" }}>{children}</Box>
    </Box>
  );
}

export function PageHeader({ title, description, icon, action }: PageHeaderProps) {
  return (
    <Box
      sx={{
        pb: 2.5,
        mb: 2.5,
        borderBottom: "1px solid #dce3ea",
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: { xs: "flex-start", md: "flex-end" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", minWidth: 0 }}>
          <Box sx={{ color: "#64768b", display: "flex", "& svg": { fontSize: 24 } }}>{icon}</Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography component="h1" sx={{ fontWeight: 700, fontSize: { xs: 23, md: 27 }, color: "#15263b", letterSpacing: "-.35px" }}>
              {title}
            </Typography>
            <Typography sx={{ color: "#718096", mt: 0.25, fontSize: 13 }}>
              {description}
            </Typography>
          </Box>
        </Box>

        {action && <Box sx={{ width: { xs: "100%", md: "auto" } }}>{action}</Box>}
      </Box>
    </Box>
  );
}

export function SectionCard({ title, description, action, children }: SectionCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: "8px",
        border: "1px solid #dce3ea",
        bgcolor: "#ffffff",
        mb: 2.5,
      }}
    >
      {(title || description || action) && (
        <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            mb: 2,
          }}
        >
          <Box>
            {title && (
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: 16, color: "#15263b" }}>
                {title}
              </Typography>
            )}
            {description && (
              <Typography sx={{ color: "#718096", mt: 0.25, fontSize: 12.5 }}>
                {description}
              </Typography>
            )}
          </Box>

          {action}
        </Box>
      )}

      {children}
    </Paper>
  );
}
