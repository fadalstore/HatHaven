import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import type { Hat } from "@shared/schema";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const { data: hats, isLoading } = useQuery<Hat[]>({
    queryKey: ['/api/hats'],
  });

  const { data: searchResults } = useQuery<Hat[]>({
    queryKey: ['/api/search'],
    queryFn: async () => {
      if (!searchQuery.trim()) return [];
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (!response.ok) throw new Error('Search failed');
      return response.json();
    },
    enabled: !!searchQuery.trim(),
  });

  const categories = [
    { id: "all", label: "All" },
    { id: "fedora", label: "Fedoras" },
    { id: "panama", label: "Panama" },
    { id: "beanie", label: "Beanies" },
    { id: "cap", label: "Caps" }
  ];

  // Filter and sort hats
  const filteredHats = (searchQuery.trim() ? searchResults : hats)?.filter(hat => 
    activeFilter === "all" || hat.category === activeFilter
  ) || [];

  const sortedHats = [...filteredHats].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return parseFloat(a.price) - parseFloat(b.price);
      case "price-high":
        return parseFloat(b.price) - parseFloat(a.price);
      case "name":
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4" data-testid="text-gallery-title">
            Our Collection
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-gallery-description">
            Discover our carefully curated selection of premium hats, each piece crafted with passion and precision.
          </p>
        </div>

        {/* Filter and Search */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 space-y-4 lg:space-y-0">
          <div className="flex flex-wrap gap-2" data-testid="filter-buttons">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeFilter === category.id ? "default" : "outline"}
                onClick={() => setActiveFilter(category.id)}
                data-testid={`button-filter-${category.id}`}
                className={activeFilter === category.id ? "filter-btn active" : "filter-btn"}
              >
                {category.label}
              </Button>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search hats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-64"
                data-testid="input-search"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48" data-testid="select-sort">
                <SelectValue placeholder="Sort by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Sort by Name</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-muted-foreground" data-testid="text-results-count">
            {isLoading ? "Loading..." : `Showing ${sortedHats.length} result${sortedHats.length !== 1 ? 's' : ''}`}
            {searchQuery && ` for "${searchQuery}"`}
            {activeFilter !== "all" && ` in ${categories.find(c => c.id === activeFilter)?.label}`}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-testid="product-grid">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-96 w-full" />
            ))
          ) : sortedHats.length === 0 ? (
            <div className="col-span-full text-center py-12" data-testid="no-results">
              <p className="text-xl text-muted-foreground">No hats found</p>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          ) : (
            sortedHats.map((hat) => (
              <ProductCard key={hat.id} hat={hat} />
            ))
          )}
        </div>

        {/* Load More (placeholder for pagination) */}
        {!isLoading && sortedHats.length >= 8 && (
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              data-testid="button-load-more"
            >
              Load More Products
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
