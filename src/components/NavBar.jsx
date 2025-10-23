import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button,
  IconButton,
  Avatar,
  Box
} from '@mui/material';
import { 
  Inventory as InventoryIcon,
  Map as MapIcon,
  AccountCircle as AccountIcon
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <AppBar position="static" sx={{ 
      bgcolor: '#3e2723',
      boxShadow: 'none',
      borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
    }}>
      <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          mr: 3,
          textDecoration: 'none',
          color: 'inherit'
        }} component={Link} to="/">
          <InventoryIcon sx={{ mr: 1, fontSize: '2rem' }} />
          <Typography variant="h6" component="div" sx={{ 
            fontWeight: 'bold',
            display: { xs: 'none', sm: 'block' }
          }}>
            Инвентаризация ВУЗа
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button 
            color="inherit" 
            component={Link} 
            to="/"
            startIcon={<InventoryIcon />}
            sx={{ 
              borderRadius: '8px',
              px: 2,
              display: { xs: 'none', sm: 'flex' }
            }}
          >
            Оборудование
          </Button>
          
          <Button 
            color="inherit" 
            component={Link} 
            to="/floor-plan"
            startIcon={<MapIcon />}
            sx={{ 
              borderRadius: '8px',
              px: 2,
              display: { xs: 'none', sm: 'flex' }
            }}
          >
            План помещений
          </Button>
        </Box>
        
        <Box sx={{ flexGrow: 1 }} />
        
        <IconButton
          size="large"
          color="inherit"
          sx={{ 
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.2)' }
          }}
        >
          <AccountIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;