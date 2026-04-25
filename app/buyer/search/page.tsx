"use client"

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Star, 
  Heart, 
  MessageSquare,
  X,
  Filter,
  ChevronDown,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Navigation } from '@/components/navigation'
import { MagicalParticles } from '@/components/magical-particles'
import { CategoryIcon } from '@/components/category-icon'
import { wasteCategories, mockListings, frequencyOptions, type Listing } from '@/lib/data'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

// Keyword to category mapping
const keywordMap: Record<string, string> = {
  'copper': 'metal',
  'steel': 'metal',
  'iron': 'metal',
  'aluminium': 'metal',
  'wire': 'metal',
  'solvent': 'chemical',
  'acid': 'chemical',
  'paint': 'chemical',
  'food': 'organic',
  'garden': 'organic',
  'compost': 'organic',
  'cotton': 'textile',
  'fabric': 'textile',
  'yarn': 'textile',
  'cardboard': 'paper',
  'newspaper': 'paper',
  'circuit': 'ewaste',
  'battery': 'ewaste',
  'electronic': 'ewaste',
  'concrete': 'construction',
  'brick': 'construction',
  'tile': 'construction',
  'oil': 'fuel',
  'biomass': 'fuel',
  'diesel': 'fuel',
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const initialCategory = searchParams.get('category') || ''
  
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  )
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([])
  const [selectedFrequencies, setSelectedFrequencies] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [quantityRange, setQuantityRange] = useState({ min: '', max: '' })
  const [locationFilter, setLocationFilter] = useState('')
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  
  const { savedListings, saveListing, unsaveListing } = useAppStore()

  // Filter listings
  const filteredListings = useMemo(() => {
    let results = [...mockListings]

    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      
      // Check keyword mapping
      const mappedCategory = Object.entries(keywordMap).find(([keyword]) => 
        query.includes(keyword)
      )?.[1]

      if (mappedCategory && !selectedCategories.includes(mappedCategory)) {
        results = results.filter(l => 
          l.categoryId === mappedCategory ||
          l.title.toLowerCase().includes(query) ||
          l.description.toLowerCase().includes(query) ||
          l.subcategory.toLowerCase().includes(query)
        )
      } else {
        results = results.filter(l =>
          l.title.toLowerCase().includes(query) ||
          l.description.toLowerCase().includes(query) ||
          l.subcategory.toLowerCase().includes(query) ||
          l.location.toLowerCase().includes(query)
        )
      }
    }

    // Category filter
    if (selectedCategories.length > 0) {
      results = results.filter(l => selectedCategories.includes(l.categoryId))
    }

    // Subcategory filter
    if (selectedSubcategories.length > 0) {
      results = results.filter(l => selectedSubcategories.includes(l.subcategory))
    }

    // Frequency filter
    if (selectedFrequencies.length > 0) {
      results = results.filter(l => selectedFrequencies.includes(l.frequency))
    }

    // Price filter
    if (priceRange.min) {
      results = results.filter(l => l.price >= Number(priceRange.min))
    }
    if (priceRange.max) {
      results = results.filter(l => l.price <= Number(priceRange.max))
    }

    // Quantity filter
    if (quantityRange.min) {
      results = results.filter(l => l.quantity >= Number(quantityRange.min))
    }
    if (quantityRange.max) {
      results = results.filter(l => l.quantity <= Number(quantityRange.max))
    }

    // Location filter
    if (locationFilter) {
      results = results.filter(l => 
        l.location.toLowerCase().includes(locationFilter.toLowerCase()) ||
        l.pincode.includes(locationFilter)
      )
    }

    return results
  }, [searchQuery, selectedCategories, selectedSubcategories, selectedFrequencies, priceRange, quantityRange, locationFilter])

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    )
  }

  const toggleSubcategory = (subcategory: string) => {
    setSelectedSubcategories(prev =>
      prev.includes(subcategory)
        ? prev.filter(s => s !== subcategory)
        : [...prev, subcategory]
    )
  }

  const toggleFrequency = (frequency: string) => {
    setSelectedFrequencies(prev =>
      prev.includes(frequency)
        ? prev.filter(f => f !== frequency)
        : [...prev, frequency]
    )
  }

  const toggleSaved = (listingId: string) => {
    if (savedListings.includes(listingId)) {
      unsaveListing(listingId)
    } else {
      saveListing(listingId)
    }
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedSubcategories([])
    setSelectedFrequencies([])
    setPriceRange({ min: '', max: '' })
    setQuantityRange({ min: '', max: '' })
    setLocationFilter('')
  }

  const hasActiveFilters = selectedCategories.length > 0 || 
    selectedSubcategories.length > 0 || 
    selectedFrequencies.length > 0 || 
    priceRange.min || 
    priceRange.max ||
    quantityRange.min ||
    quantityRange.max ||
    locationFilter

  return (
    <main className="min-h-screen bg-navy">
      <MagicalParticles count={10} />
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="font-serif text-3xl md:text-4xl text-gold mb-2">Accio Listings</h1>
          <p className="text-parchment/60">Summon the materials you seek</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="max-w-3xl mx-auto mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-parchment/40" />
            <Input
              type="text"
              placeholder="Search for materials, waste types, locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-4 text-lg bg-card border-gold/30 text-parchment placeholder:text-parchment/40 rounded-xl"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "absolute right-2 top-1/2 -translate-y-1/2",
                showFilters && "bg-gold/20 text-gold"
              )}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Active Filters Tags */}
          {hasActiveFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="flex flex-wrap gap-2 mt-3"
            >
              {selectedCategories.map(cat => {
                const category = wasteCategories.find(c => c.id === cat)
                return (
                  <span
                    key={cat}
                    className="px-3 py-1 rounded-full bg-gold/20 text-gold text-sm flex items-center gap-2"
                  >
                    {category?.name}
                    <button onClick={() => toggleCategory(cat)}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )
              })}
              {selectedSubcategories.map(sub => (
                <span
                  key={sub}
                  className="px-3 py-1 rounded-full bg-forest/20 text-forest text-sm flex items-center gap-2"
                >
                  {sub}
                  <button onClick={() => toggleSubcategory(sub)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="px-3 py-1 rounded-full bg-crimson/20 text-crimson text-sm hover:bg-crimson/30 transition-colors"
                >
                  Clear All
                </button>
              )}
            </motion.div>
          )}
        </motion.div>

        <div className="flex gap-6">
          {/* Filter Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 280, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="hidden md:block shrink-0 overflow-hidden"
              >
                <Card className="bg-card/50 border-gold/20 sticky top-24">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <h3 className="font-serif text-lg text-gold flex items-center gap-2">
                      <Filter className="w-4 h-4" />
                      Filters
                    </h3>
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="text-xs text-crimson hover:underline"
                      >
                        Clear all
                      </button>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Categories */}
                    <div>
                      <h4 className="text-parchment text-sm font-medium mb-3">Categories</h4>
                      <div className="space-y-2">
                        {wasteCategories.map(category => (
                          <div key={category.id}>
                            <button
                              onClick={() => setExpandedCategory(
                                expandedCategory === category.id ? null : category.id
                              )}
                              className="flex items-center justify-between w-full text-left py-1"
                            >
                              <div className="flex items-center gap-2">
                                <Checkbox
                                  checked={selectedCategories.includes(category.id)}
                                  onCheckedChange={() => toggleCategory(category.id)}
                                  onClick={(e) => e.stopPropagation()}
                                />
                                <span className="text-parchment/80 text-sm">{category.name}</span>
                              </div>
                              <ChevronDown
                                className={cn(
                                  "w-4 h-4 text-parchment/40 transition-transform",
                                  expandedCategory === category.id && "rotate-180"
                                )}
                              />
                            </button>
                            <AnimatePresence>
                              {expandedCategory === category.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="pl-6 space-y-1 overflow-hidden"
                                >
                                  {category.subcategories.map(sub => (
                                    <label
                                      key={sub}
                                      className="flex items-center gap-2 py-1 cursor-pointer"
                                    >
                                      <Checkbox
                                        checked={selectedSubcategories.includes(sub)}
                                        onCheckedChange={() => toggleSubcategory(sub)}
                                      />
                                      <span className="text-parchment/60 text-xs">{sub}</span>
                                    </label>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Frequency */}
                    <div>
                      <h4 className="text-parchment text-sm font-medium mb-3">Frequency</h4>
                      <div className="space-y-2">
                        {frequencyOptions.map(freq => (
                          <label
                            key={freq.value}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <Checkbox
                              checked={selectedFrequencies.includes(freq.value)}
                              onCheckedChange={() => toggleFrequency(freq.value)}
                            />
                            <span className="text-parchment/80 text-sm">{freq.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Price Range */}
                    <div>
                      <h4 className="text-parchment text-sm font-medium mb-3">Price Range (₹)</h4>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder="Min"
                          value={priceRange.min}
                          onChange={(e) => setPriceRange(p => ({ ...p, min: e.target.value }))}
                          className="h-9 bg-input border-gold/20 text-parchment text-sm"
                        />
                        <Input
                          type="number"
                          placeholder="Max"
                          value={priceRange.max}
                          onChange={(e) => setPriceRange(p => ({ ...p, max: e.target.value }))}
                          className="h-9 bg-input border-gold/20 text-parchment text-sm"
                        />
                      </div>
                    </div>

                    {/* Quantity Range */}
                    <div>
                      <h4 className="text-parchment text-sm font-medium mb-3">Quantity</h4>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder="Min"
                          value={quantityRange.min}
                          onChange={(e) => setQuantityRange(q => ({ ...q, min: e.target.value }))}
                          className="h-9 bg-input border-gold/20 text-parchment text-sm"
                        />
                        <Input
                          type="number"
                          placeholder="Max"
                          value={quantityRange.max}
                          onChange={(e) => setQuantityRange(q => ({ ...q, max: e.target.value }))}
                          className="h-9 bg-input border-gold/20 text-parchment text-sm"
                        />
                      </div>
                    </div>

                    {/* Location */}
                    <div>
                      <h4 className="text-parchment text-sm font-medium mb-3">Location</h4>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                        <Input
                          type="text"
                          placeholder="City or pincode"
                          value={locationFilter}
                          onChange={(e) => setLocationFilter(e.target.value)}
                          className="pl-9 h-9 bg-input border-gold/20 text-parchment text-sm"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex-1">
            {/* Results Count */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-parchment/60 text-sm">
                {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'} found
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden text-gold"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Listings Grid */}
            {filteredListings.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredListings.map((listing, index) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    index={index}
                    isSaved={savedListings.includes(listing.id)}
                    onToggleSave={() => toggleSaved(listing.id)}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted/30 flex items-center justify-center">
                  <Search className="w-8 h-8 text-parchment/30" />
                </div>
                <h3 className="font-serif text-xl text-parchment mb-2">No Listings Found</h3>
                <p className="text-parchment/60 mb-4">Try adjusting your search or filters</p>
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="border-gold/30 text-gold hover:bg-gold/10"
                >
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

function ListingCard({ 
  listing, 
  index, 
  isSaved, 
  onToggleSave 
}: { 
  listing: Listing
  index: number
  isSaved: boolean
  onToggleSave: () => void
}) {
  const category = wasteCategories.find(c => c.id === listing.categoryId)

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="bg-card/50 border-gold/20 hover:border-gold/40 transition-all group h-full">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <CategoryIcon categoryId={listing.categoryId} size="sm" />
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault()
                  onToggleSave()
                }}
                className={cn(
                  "p-2 rounded-full transition-colors",
                  isSaved 
                    ? "bg-crimson/20 text-crimson" 
                    : "hover:bg-parchment/10 text-parchment/40"
                )}
              >
                <Heart className={cn("w-4 h-4", isSaved && "fill-current")} />
              </button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h4 className="font-medium text-parchment group-hover:text-gold transition-colors line-clamp-2 mb-1">
              {listing.title}
            </h4>
            <p className="text-xs text-parchment/50">{category?.houseName}</p>
          </div>

          <p className="text-sm text-parchment/60 line-clamp-2">{listing.description}</p>

          <div className="flex items-center justify-between text-sm">
            <span className="text-parchment/60">
              {listing.quantity} {listing.unit}
            </span>
            <span className="text-gold font-semibold">
              ₹{listing.price}/{listing.unit}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-parchment/50">
              <MapPin className="w-3 h-3" />
              {listing.location}
            </span>
            <span className="flex items-center gap-1 text-yellow-500">
              <Star className="w-3 h-3 fill-current" />
              {listing.sellerRating}
            </span>
          </div>

          <div className="flex gap-2 pt-2">
            <span className={cn(
              "px-2 py-1 rounded-full text-xs capitalize",
              listing.frequency === 'ongoing' 
                ? "bg-forest/20 text-forest" 
                : "bg-muted text-parchment/60"
            )}>
              {listing.frequency}
            </span>
            {listing.pickupAvailable && (
              <span className="px-2 py-1 rounded-full bg-ravenclaw/20 text-ravenclaw text-xs">
                Pickup
              </span>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Link href={`/messages?listing=${listing.id}`} className="flex-1">
              <Button
                variant="outline"
                size="sm"
                className="w-full border-gold/30 text-gold hover:bg-gold/10 gap-1"
              >
                <MessageSquare className="w-3 h-3" />
                Contact Seller
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
