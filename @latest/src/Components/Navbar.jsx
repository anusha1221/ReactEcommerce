
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Navbar() {
  const { totalCartCount } = useContext(CartContext);
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography
                    variant="h6"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        color: 'white',
                        textDecoration: 'none'
                    }}
                >
                    Ecommerce
                </Typography>

                <Badge badgeContent={totalCartCount} color="error">
                    <ShoppingCartIcon />
                </Badge>
                <Typography sx={{ ml: 1 }}>
                    Cart
                </Typography>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;
