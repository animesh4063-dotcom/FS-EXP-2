// src/components/DashboardLayout.js
import React, { useState } from 'react';
import { 
  AppBar, Toolbar, Typography, IconButton, Drawer, List, 
  ListItem, ListItemText, Box, Container, Grid, Card, 
  CardContent, Button, useTheme, useMediaQuery 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

const drawerWidth = 240;

export default function DashboardLayout({ toggleColorMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  
  // This automatically adjusts sidebar behavior based on screen width
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap>Admin Menu</Typography>
      </Toolbar>
      <List>
        {['Overview', 'Analytics', 'Reports', 'Settings'].map((text) => (
          <ListItem button key={text}>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Responsive Top Navbar */}
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ mr: 2, display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
            Responsive Material Dashboard
          </Typography>
          <IconButton color="inherit" onClick={toggleColorMode}>
            {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Collapsible Sidebar */}
      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant={isDesktop ? "permanent" : "temporary"}
          open={isDesktop || mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }} // Better open performance on mobile
          sx={{
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content Area */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { md: `calc(100% - ${drawerWidth}px)` } }}>
        <Toolbar /> {/* Spacer for AppBar */}
        
        <Container maxWidth="lg">
          {/* Part A: Landing Page Section (Stacks on mobile, side-by-side on desktop) */}
          <Box sx={{ mb: 5, p: 3, bgcolor: 'background.paper', borderRadius: 2 }}>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="h3" gutterBottom fontWeight="bold">
                  Welcome to the Portal
                </Typography>
                <Typography variant="body1" paragraph color="text.secondary">
                  This section demonstrates Material UI Grid breakpoints. On mobile screens, this text and the button will stack on top of each other. On larger screens, they appear side-by-side.
                </Typography>
                <Button variant="contained" color="primary" size="large">
                  Get Started
                </Button>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ height: 200, bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.200', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2 }}>
                  <Typography color="text.secondary">Responsive Feature Image</Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Part B: Card Grid (Column count automatically adjusts based on screen width) */}
          <Typography variant="h5" gutterBottom>
            Dynamic Card Grid
          </Typography>
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Grid item xs={12} sm={6} md={4} lg={4} key={item}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" component="div">
                      Data Module {item}
                    </Typography>
                    <Typography sx={{ mt: 1.5 }} color="text.secondary">
                      This card automatically reflows. It spans full width on mobile, half width on tablets, and one-third width on desktops.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}