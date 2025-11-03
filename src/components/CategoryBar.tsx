import { useNavigate, useSearchParams } from "react-router-dom";
import { categories } from "@/data/mockProducts";
import { Laptop, Shirt, Home, Smartphone, Tv, BookOpen } from "lucide-react";

const iconMap: Record<string, any> = {
  Laptop,
  Shirt,
  Home,
  Smartphone,
  Tv,
  BookOpen,
};

const CategoryBar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get("category") || "All";

  const handleCategoryClick = (categoryName: string) => {
    if (categoryName === "All") {
      navigate("/");
    } else {
      navigate(`/?category=${encodeURIComponent(categoryName)}`);
    }
  };

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 overflow-x-auto">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            const isActive = currentCategory === category.name;
            return (
              <button
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                className={`flex flex-col items-center min-w-[80px] px-3 py-2 rounded-lg transition-colors ${
                  isActive ? "bg-primary/10" : "hover:bg-muted"
                }`}
              >
                <Icon className={`h-6 w-6 mb-1 ${isActive ? "text-primary" : "text-foreground"}`} />
                <span className={`text-xs font-medium whitespace-nowrap ${
                  isActive ? "text-primary" : "text-foreground"
                }`}>
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;
