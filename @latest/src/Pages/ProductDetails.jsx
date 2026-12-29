
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import StarRating from "../Components/StarRating";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardMedia from "@mui/material/CardMedia";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
    const { cart, incrementCart, decrementCart } = useContext(CartContext);
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const cartItem = cart.find(item => item.id === Number(id));
    const quantity = cartItem ? cartItem.quantity : 0;

    useEffect(() => {
        setProduct(null);

        fetch(`/api/products/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error("Product not found");
                }
                return res.json();
            })
            .then(data => {
                setProduct(data);
            })
            .catch(error => {
                console.error(error);
            });
    }, [id]);

    if (!product) return <p>Loading...</p>;

    return (
        <Box sx={{ maxWidth: 1200, margin: "auto", p: 3 }}>

            <Button
                component={Link}
                to="/"
                sx={{ mb: 3 }}
            >
                ← Back to Home
            </Button>

            <Box
                sx={{
                    display: "flex",
                    gap: 5,
                    alignItems: "center",
                    flexWrap: "wrap"
                }}
            >

                <Box sx={{ flex: 1, minWidth: 250 }}>
                    <CardMedia
                        component="img"
                        image={product.image}
                        alt={product.title}
                        sx={{
                            width: "100%",
                            maxHeight: 350,
                            objectFit: "contain"
                        }}
                    />
                </Box>

                <Box sx={{ flex: 2, minWidth: 280 }}>

                    <Typography variant="h5" fontWeight="bold">
                        {product.title}
                    </Typography>

                    <Box sx={{ my: 2 }}>
                        <StarRating rating={product.rating.rate} />
                    </Box>

                    <Typography sx={{ lineHeight: 1.7, my: 2 }}>
                        {product.description}
                    </Typography>

                    <Typography
                        variant="h5"
                        color="success.main"
                        fontWeight="bold"
                    >
                        ${product.price.toFixed(2)}
                    </Typography>

                    <Typography sx={{ mt: 2, fontWeight: "bold" }}>
                        Category: {product.category}
                    </Typography>


                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            mt: 4,
                            p: 1,
                            width: "fit-content",
                            border: "1px solid #e0e0e0",
                            borderRadius: 2,
                            backgroundColor: "white"
                        }}
                    >
                        <IconButton
                            disabled={quantity === 0}
                            onClick={() => decrementCart(product)}
                            sx={{
                                width: 36,
                                height: 36,
                                color: "#d32f2f",
                                "&:hover": {
                                    backgroundColor: "#ffebee"
                                },
                                "&.Mui-disabled": {
                                    color: "#bdbdbd",
                                    cursor: "not-allowed",
                                    pointerEvents: "auto"
                                }
                            }}
                        >
                            <RemoveIcon />
                        </IconButton>

                        <Typography
                            sx={{
                                minWidth: 25,
                                textAlign: "center",
                                fontWeight: "bold",
                                fontSize: "18px"
                            }}
                        >
                            {quantity}
                        </Typography>

                        <IconButton
                            onClick={() => incrementCart(product)}
                            sx={{
                                width: 36,
                                height: 36,
                                color: "#2e7d32",
                                "&:hover": {
                                    backgroundColor: "#e8f5e9"
                                }
                            }}
                        >
                            <AddIcon />
                        </IconButton>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}

export default ProductDetails;
