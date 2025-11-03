import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import CategoryBar from "@/components/CategoryBar";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import { mockProducts, categories } from "@/data/mockProducts";
import { Button } from "@/components/ui/button";

const Home = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const searchParam = searchParams.get("search");
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "All");

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else if (!searchParam) {
      setSelectedCategory("All");
    }
  }, [categoryParam, searchParam]);

  let filteredProducts = mockProducts;

  // Filter by category
  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter((p) => p.category === selectedCategory);
  }

  // Filter by search
  if (searchParam) {
    const query = searchParam.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query)
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CategoryBar />
      <HeroBanner />

      {/* Category Filter Buttons */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-6">
          <Button
            variant={selectedCategory === "All" ? "default" : "outline"}
            onClick={() => setSelectedCategory("All")}
          >
            All Products
          </Button>
          {categories.map((category) => (
            <Button
              key={category.name}
              variant={selectedCategory === category.name ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.name)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            {searchParam 
              ? `Search results for "${searchParam}"` 
              : selectedCategory === "All" 
              ? "All Products" 
              : selectedCategory
            }
            <span className="text-muted-foreground text-lg ml-2">
              ({filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"})
            </span>
          </h2>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-4">No products found</p>
              <Button onClick={() => window.location.href = "/"}>View All Products</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
