import Styles from './Products.module.css'
import { useState, useEffect } from "react"
import ProductCard from './ProductCard'
import useProductSearch from '../hooks/useProductSearch'
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';


function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState(["all"]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [sortOrder, setSortOrder] = useState("");
    const [loading, setLoading] = useState(true);
    const { searchTerm, setSearchTerm, filteredProducts } = useProductSearch(products, selectedCategory, sortOrder);

    useEffect(() => {
        fetch("/api/products")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to fetch products");
                }
                return res.json();
            })
            .then(data => {
                setProducts(data);
                const uniqueCategories = new Set([
                    "all",
                    ...data.map(p => p.category)
                ]);
                setCategories([...uniqueCategories]);
            })
            .catch(error => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (
        <>
            <div className={Styles.filters}>
                <TextField
                    label="Search Products"
                    variant="outlined"
                    size="small"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    sx={{ width: 280, backgroundColor: "white" }}

                />
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                    <option value="">Sort by price</option>
                    <option value="asc">Low to High</option>
                    <option value="desc">High to Low</option>
                </select>
            </div>

            {filteredProducts.length === 0 ? (
                <Typography
                    variant="h6"

                    sx={{ mt: 5, color: "text.secondary", textAlign: "center" }}
                >
                    {searchTerm.trim()
                        ? `No products found for "${searchTerm}"`
                        : "No products available"}
                </Typography>
            ) : (
                <Grid container spacing={3} sx={{ p: 3 }}>
                    {filteredProducts.map((product) => (
                        <Grid
                            key={product.id}
                            size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                        >
                            <ProductCard product={product} />
                        </Grid>
                    ))}
                </Grid>
            )}

        </>
    )
}
export default Products;