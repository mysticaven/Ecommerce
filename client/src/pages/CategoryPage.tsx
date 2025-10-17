import { useRoute } from "wouter";
import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/lib/mockData";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function CategoryPage() {
  const [, params] = useRoute("/category/:slug");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState<string[]>([]);

  const category = categories.find((c) => c.slug === params?.slug);
  const categoryProducts = products.filter(
    (p) => p.categoryId === category?.id
  );

  // Filter products by price range
  const filteredProducts = categoryProducts.filter((product) => {
    if (priceRange.length === 0) return true;
    
    const price = parseFloat(product.price);
    return priceRange.some((range) => {
      switch (range) {
        case "0-50":
          return price < 50;
        case "50-100":
          return price >= 50 && price < 100;
        case "100-300":
          return price >= 100 && price < 300;
        case "300+":
          return price >= 300;
        default:
          return true;
      }
    });
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return parseFloat(a.price) - parseFloat(b.price);
      case "price-high":
        return parseFloat(b.price) - parseFloat(a.price);
      case "rating":
        return parseFloat(b.rating || "0") - parseFloat(a.rating || "0");
      default:
        return 0;
    }
  });

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Price Range</h3>
        <div className="space-y-2">
          {[
            { id: "0-50", label: "Under $50" },
            { id: "50-100", label: "$50 - $100" },
            { id: "100-300", label: "$100 - $300" },
            { id: "300+", label: "$300 & Above" },
          ].map((range) => (
            <div key={range.id} className="flex items-center space-x-2">
              <Checkbox
                id={range.id}
                checked={priceRange.includes(range.id)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setPriceRange([...priceRange, range.id]);
                  } else {
                    setPriceRange(priceRange.filter((r) => r !== range.id));
                  }
                }}
                data-testid={`checkbox-price-${range.id}`}
              />
              <Label htmlFor={range.id} className="text-sm cursor-pointer">
                {range.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Availability</h3>
        <div className="flex items-center space-x-2">
          <Checkbox id="in-stock" defaultChecked data-testid="checkbox-in-stock" />
          <Label htmlFor="in-stock" className="text-sm cursor-pointer">
            In Stock Only
          </Label>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Customer Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <Checkbox id={`rating-${rating}`} data-testid={`checkbox-rating-${rating}`} />
              <Label
                htmlFor={`rating-${rating}`}
                className="text-sm cursor-pointer"
              >
                {rating}+ Stars
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Category not found</h1>
          <p className="text-muted-foreground">
            The category you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Category Banner */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={category.image || ''}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-full flex items-center">
            <div className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-md border border-white/20 dark:border-gray-700/30 rounded-lg p-6">
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-white">
                {category.name}
              </h1>
              <p className="text-white/90 mt-2">
                {sortedProducts.length} products
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Products */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            {/* Mobile Filter */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden gap-2" data-testid="button-filters">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md"
              >
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterSidebar />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48" data-testid="select-sort-trigger">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent data-testid="select-sort-content">
              <SelectItem value="featured" data-testid="select-sort-featured">Featured</SelectItem>
              <SelectItem value="price-low" data-testid="select-sort-price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high" data-testid="select-sort-price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating" data-testid="select-sort-rating">Customer Rating</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-white/20 dark:border-gray-700/30 rounded-lg p-6">
              <h2 className="font-heading font-bold text-lg mb-4">Filters</h2>
              <FilterSidebar />
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
