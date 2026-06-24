import {
  Drawer,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import TaskIcon from "@mui/icons-material/Task";
import AddIcon from "@mui/icons-material/Add";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import { Link } from "react-router-dom";

const drawerWidth = 260;

function Sidebar() {
  return (
<Drawer
  variant="permanent"
  sx={{
    width: drawerWidth,
    flexShrink: 0,

    "& .MuiDrawer-paper": {
      width: drawerWidth,
      boxSizing: "border-box",

      borderRight: "1px solid #e0e0e0",

      background:
        "linear-gradient(180deg, #fafafa 0%, #f5f5f5 100%)",
    },
  }}
>

      <Toolbar />

      <List>
        <ListItemButton component={Link} to="/">
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>

          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={Link} to="/tasks">
          <ListItemIcon>
            <TaskIcon />
          </ListItemIcon>

          <ListItemText primary="Tasks" />
        </ListItemButton>

        <ListItemButton component={Link} to="/create-task">
          <ListItemIcon>
            <AddIcon />
          </ListItemIcon>

          <ListItemText primary="Create Task" />
        </ListItemButton>

        <ListItemButton component={Link} to="/admin">
          <ListItemIcon>
            <AdminPanelSettingsIcon />
          </ListItemIcon>

          <ListItemText primary="Admin Panel" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}

export default Sidebar;
