
import { useState, useMemo } from "react";

function useProductSearch(products, selectedCategory, sortOrder) {

    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = useMemo(() => {

        let result = [...products];

        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();

            result = result.filter(product =>
                product.title.toLowerCase().includes(term) ||
                product.category.toLowerCase().includes(term)
            );
        }

        if (selectedCategory !== "all") {
            result = result.filter(
                product => product.category === selectedCategory
            );
        }

        if (sortOrder === "asc") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === "desc") {
            result.sort((a, b) => b.price - a.price);
        }

        return result;

    }, [products, searchTerm, selectedCategory, sortOrder]);

    return { searchTerm, setSearchTerm, filteredProducts };
}

export default useProductSearch;
