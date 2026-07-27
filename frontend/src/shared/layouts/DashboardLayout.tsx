import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import PersonIcon from "@mui/icons-material/Person";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import AssessmentIcon from "@mui/icons-material/Assessment";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";

import { removeAccessToken } from "../../features/auth/authStorage";

const drawerWidth = 240;

const navigationItems = [
  {
    label: "Visão geral",
    path: "/dashboard",
    icon: <DashboardIcon />,
    description: "Resumo geral",
  },
  {
    label: "Viagens",
    path: "/viagens",
    icon: <TravelExploreIcon />,
    description: "Roteiros e datas",
  },
  {
    label: "Clientes",
    path: "/clientes",
    icon: <PersonIcon />,
    description: "Passageiros e responsáveis",
  },
  {
    label: "Hotéis",
    path: "/hotel",
    icon: <HotelIcon />,
    description: "Hospedagens",
  },
  {
    label: "Ônibus",
    path: "/onibus",
    icon: <DirectionsBusIcon />,
    description: "Frota e lugares",
  },
  {
    label: "Relatórios",
    path: "/relatorios",
    icon: <AssessmentIcon />,
    description: "Consultas e exportação",
  },
];

function isActive(pathname: string, path: string) {
  if (path === "/dashboard") {
    return pathname === path;
  }

  return pathname === path || pathname.startsWith(`${path}/`);
}

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  function handleNavigate(path: string) {
    navigate(path);
    setMobileOpen(false);
  }

  function handleLogout() {
    removeAccessToken();
    navigate("/login", { replace: true });
  }

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ px: 2.5, py: 2.5 }}>
        <Typography
          variant="h6"
          component="div"
          sx={{ color: "#15263b", fontWeight: 700, lineHeight: 1.2, fontSize: 17 }}
        >
          Excursões
        </Typography>
        <Typography sx={{ color: "#78879a", fontSize: 12, mt: 0.5 }}>
          Gestão de passageiros
        </Typography>
      </Box>

      <Divider />

      <List sx={{ px: 1.25, py: 1.5, flex: 1 }}>
        {navigationItems.map((item) => {
          const active = isActive(location.pathname, item.path);

          return (
            <ListItemButton
              key={item.path}
              selected={active}
              onClick={() => handleNavigate(item.path)}
              sx={{
                borderRadius: 1.5,
                mb: 0.25,
                minHeight: 44,
                color: active ? "#0b4f6c" : "#34495e",
                "&.Mui-selected": {
                  bgcolor: "#eaf1f5",
                  color: "#0b4f6c",
                },
                "&.Mui-selected:hover": {
                  bgcolor: "#e3edf2",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: active ? "#0b4f6c" : "#62748e",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography sx={{ fontSize: 13, fontWeight: active ? 700 : 600 }}>
                    {item.label}
                  </Typography>
                }
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          color="inherit"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            justifyContent: "flex-start",
            borderRadius: 2,
            minHeight: 40,
            textTransform: "none",
            fontWeight: 700,
            color: "#34495e",
            borderColor: "#cbd6e2",
          }}
        >
          Sair
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f4f7fb" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: "#ffffff",
          color: "#102a43",
          borderBottom: "1px solid #d8e2ec",
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 64, md: 72 }, px: { xs: 2, md: 3 } }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1.5, display: { md: "none" } }}
            aria-label="Abrir menu"
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 700,
                fontSize: { xs: 17, md: 18 },
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Gestão de Passageiros
            </Typography>
            <Typography
              sx={{
                display: { xs: "none", sm: "block" },
                color: "#62748e",
                fontSize: 12,
              }}
            >
              Organização de viagens e passageiros
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "1px solid #d8e2ec",
            },
          }}
        >
          {drawerContent}
        </Drawer>

        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "1px solid #d8e2ec",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: "100vh",
          bgcolor: "#f4f7fb",
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />
        <Outlet />
      </Box>
    </Box>
  );
}
