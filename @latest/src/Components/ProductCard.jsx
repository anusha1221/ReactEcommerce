import { useNavigate } from "react-router-dom"
import StarRating from "./StarRating";
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({product}) {
  const { cart, incrementCart, decrementCart } = useContext(CartContext);
  const cartItem = cart.find(item => item.id === product.id);
  const navigate = useNavigate();
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <Card
      onClick={() => navigate(`/products/${product.id}`)}
      sx={{
        width: '100%',
        height: '100%',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        sx={{
          height: 200,
          width: '100%',
          objectFit: 'contain',
          p: 2,
          boxSizing: 'border-box'
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            minHeight: '48px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {product.title}
        </Typography>

        <Typography color="success.main">
          ${product.price.toFixed(2)}
        </Typography>

        <StarRating rating={product.rating.rate} />
      </CardContent>

      <CardActions
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2,
          padding: 2
        }}
      >
        <IconButton
          disabled={quantity === 0}
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            decrementCart(product);
          }}
          sx={{
            backgroundColor: '#eeeeee',
            width: 32,
            height: 32,
            cursor: quantity === 0 ? 'not-allowed' : 'pointer',
            '&:hover': {
              backgroundColor: '#d6d6d6'
            },
            '&.Mui-disabled': {
              backgroundColor: '#f5f5f5',
              cursor: 'not-allowed',
              pointerEvents: 'auto'
            }
          }}
        >
          <RemoveIcon fontSize="small" />
        </IconButton>

        <Typography
          sx={{
            fontWeight: 'bold',
            minWidth: 20,
            textAlign: 'center'
          }}
        >
          {quantity}
        </Typography>

        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            incrementCart(product);
          }}
          sx={{
            backgroundColor: '#e8f5e9',
            color: '#2e7d32',
            width: 32,
            height: 32,
            '&:hover': {
              backgroundColor: '#c8e6c9'
            }
          }}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </CardActions>
    </Card>
  )
}

export default ProductCard;