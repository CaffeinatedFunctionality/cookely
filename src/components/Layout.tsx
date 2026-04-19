import { AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemIcon, ListItemText, IconButton, CssBaseline, Box, Stack, Divider } from '@mui/material';
import { Menu, Home, Book, ShoppingCart, Person, ExitToApp } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const [open, setOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setOpen(!open);
  };

  const handleLogout = async () => {
    // We'll implement logout from auth context
    setOpen(false);
  };

  return (
    <>
      <CssBaseline />
      <AppBar position="fixed" sx={{ bgColor: 'primary.main' }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" aria-label="open drawer" onClick={handleDrawerToggle} sx={{ mr: 2 }}>
            <Menu />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Cookely
          </Typography>
          {user ? (
            <>
              <IconButton color="inherit" aria-label="account of current user">
                <Person />
              </IconButton>
              <IconButton color="inherit" aria-label="sign out" onClick={handleLogout}>
                <ExitToApp />
              </IconButton>
            </>
          ) : (
            <>
              <Link href="/login">
                <IconButton color="inherit" aria-label="sign in">
                  <Person />
                </IconButton>
              </Link>
              <Link href="/signup">
                <IconButton color="inherit" aria-label="sign up">
                  <PersonAdd />
                </IconButton>
              </Link>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Drawer variant="persistent" anchor="left" open={open} sx={{ '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240, sx: { bgColor: 'background.paper' } } }}>
        <Toolbar>
          <Typography variant="h6">Cookely</Typography>
          <Divider />
        </Toolbar>
        <Box sx={{ pt: 2, flexGrow: 1 }}>
          <List>
            <ListItem button component={Link} to="/" sx={{ bgcolor: open && user ? 'primary.main' : 'transparent', color: open && user ? 'primary.contrastText' : 'text.primary' }}>
              <ListItemIcon>
                <Home />
              </ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>
            {user && (
              <>
                <ListItem button component={Link} to="/recipes" sx={{ bgcolor: open && user ? 'primary.main' : 'transparent', color: open && user ? 'primary.contrastText' : 'text.primary' }}>
                  <ListItemIcon>
                    <Book />
                  </ListItemIcon>
                  <ListItemText primary="Recipes" />
                </ListItem>
                <ListItem button component={Link} to="/meal-plan" sx={{ bgcolor: open && user ? 'primary.main' : 'transparent', color: open && user ? 'primary.contrastText' : 'text.primary' }}>
                  <ListItemIcon>
                    <Book />
                  </ListItemIcon>
                  <ListItemText primary="Meal Plan" />
                </ListItem>
                <ListItem button component={Link} to="/grocery-list" sx={{ bgcolor: open && user ? 'primary.main' : 'transparent', color: open && user ? 'primary.contrastText' : 'text.primary' }}>
                  <ListItemIcon>
                    <ShoppingCart />
                  </ListItemIcon>
                  <ListItemText primary="Grocery List" />
                </ListItem>
              </>
            )}
          </List>
        </Box>
        {user && (
          <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <Divider />
            <ListItem button onClick={handleLogout} sx={{ bgcolor: open && 'primary.main', color: open && 'primary.contrastText' }}>
              <ListItemIcon>
                <ExitToApp />
              </ListItemIcon>
              <ListItemText primary="Sign Out" />
            </ListItem>
          </Box>
        )}
      </Drawer>
      <main
        sx={{
          marginTop: 64,
          marginLeft: open ? 240 : 0,
          transition: theme => theme.transitions.create(['margin', 'marginLeft'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          minHeight: 'calc(100vh - 64px)',
          pb: 4,
        }}
      >
        {children}
      </main>
    </>
  );
};