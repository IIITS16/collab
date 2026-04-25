"use client"

import { motion } from 'framer-motion'
import { Search, Bookmark, ShoppingBag, Leaf, MessageSquare, TrendingUp, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Navigation } from '@/components/navigation'
import { MagicalParticles } from '@/components/magical-particles'
import { CategoryIcon } from '@/components/category-icon'
import { buyerStats, mockListings, wasteCategories } from '@/lib/data'

const statCards = [
  {
    title: 'Categories Explored',
    value: buyerStats.categoriesExplored,
    icon: Search,
    color: '#3498DB',
    description: 'Houses discovered',
  },
  {
    title: 'Items Saved',
    value: buyerStats.itemsSaved,
    icon: Bookmark,
    color: '#F39C12',
    description: 'In your watchlist',
  },
  {
    title: 'Purchases Made',
    value: buyerStats.purchasesMade,
    icon: ShoppingBag,
    color: '#27AE60',
    description: 'Deals completed',
  },
  {
    title: 'CO₂ Saved',
    value: `${buyerStats.co2Saved} kg`,
    icon: Leaf,
    color: '#1a3c2e',
    description: 'Environmental impact',
    badge: 'Green Wizard',
  },
]

export default function BuyerDashboard() {
  return (
    <main className="min-h-screen bg-navy">
      <MagicalParticles count={15} />
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-gold mb-2">The Great Hall</h1>
            <p className="text-parchment/60">Your magical marketplace journey</p>
          </div>
          <Link href="/buyer/search">
            <Button className="bg-gold text-navy hover:bg-gold/90 gap-2">
              <Search className="w-4 h-4" />
              Accio Listings
            </Button>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card/50 border-gold/20 hover:border-gold/40 transition-all h-full hover-glow">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                    </div>
                    {stat.badge && (
                      <span className="px-2 py-1 rounded-full bg-forest/30 text-forest text-xs border border-forest/50">
                        {stat.badge}
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-parchment mb-1">{stat.value}</p>
                  <p className="text-sm text-parchment/60">{stat.title}</p>
                  <p className="text-xs text-parchment/40 mt-1">{stat.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Recent Searches */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-card/50 border-gold/20 h-full">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-gold flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Searches
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  Your magical queries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {buyerStats.recentSearches.map((search, index) => (
                    <Link key={search} href={`/buyer/search?q=${encodeURIComponent(search)}`}>
                      <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors group"
                      >
                        <Search className="w-4 h-4 text-parchment/40" />
                        <span className="text-parchment/80 group-hover:text-gold transition-colors capitalize">
                          {search}
                        </span>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Messaging Inbox Preview */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="bg-card/50 border-gold/20 h-full">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-gold flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Owl Post
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  Your active negotiations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-muted/30 border border-gold/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-parchment text-sm font-medium">Magical Metals Co.</span>
                      <span className="px-2 py-0.5 rounded-full bg-gold/20 text-gold text-xs">
                        Negotiating
                      </span>
                    </div>
                    <p className="text-xs text-parchment/60 truncate">Copper Wire Scrap - High Quality</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/30 border border-forest/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-parchment text-sm font-medium">Muggle Tech Disposals</span>
                      <span className="px-2 py-0.5 rounded-full bg-forest/30 text-forest text-xs">
                        Deal Agreed
                      </span>
                    </div>
                    <p className="text-xs text-parchment/60 truncate">Circuit Boards - Mixed Electronics</p>
                  </div>
                </div>
                <Link href="/messages">
                  <Button variant="outline" size="sm" className="w-full mt-4 border-gold/30 text-gold hover:bg-gold/10">
                    View All Messages
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          {/* Total Spent & Impact */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="bg-card/50 border-gold/20 h-full">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-gold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Your Impact
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  Contributing to circular economy
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-gold/20 to-transparent border border-gold/20">
                    <p className="text-3xl font-bold text-gold">₹{buyerStats.totalSpent.toLocaleString()}</p>
                    <p className="text-sm text-parchment/60">Total Investment</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-br from-forest/20 to-transparent border border-forest/30">
                    <p className="text-3xl font-bold text-forest">{buyerStats.co2Saved} kg</p>
                    <p className="text-sm text-parchment/60">CO₂ Prevented</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recommended Listings */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="bg-card/50 border-gold/20">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-serif text-xl text-gold">Recommended For You</CardTitle>
                <CardDescription className="text-parchment/60">
                  Based on your searches and interests
                </CardDescription>
              </div>
              <Link href="/buyer/search">
                <Button variant="outline" size="sm" className="border-gold/30 text-gold hover:bg-gold/10">
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockListings.slice(0, 3).map((listing, index) => (
                  <motion.div
                    key={listing.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <Link href={`/buyer/search?listing=${listing.id}`}>
                      <Card className="bg-muted/30 border-gold/10 hover:border-gold/40 transition-all cursor-pointer group">
                        <CardHeader className="pb-2">
                          <div className="flex items-start justify-between">
                            <CategoryIcon categoryId={listing.categoryId} size="sm" />
                            <span className="flex items-center gap-1 text-yellow-500 text-sm">
                              {listing.sellerRating}
                              <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                              </svg>
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <h4 className="font-medium text-parchment group-hover:text-gold transition-colors line-clamp-2 mb-2">
                            {listing.title}
                          </h4>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-parchment/60">
                              {listing.quantity} {listing.unit}
                            </span>
                            <span className="text-gold font-semibold">
                              ₹{listing.price}/{listing.unit}
                            </span>
                          </div>
                          <p className="text-xs text-parchment/40 mt-2">{listing.location}</p>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Browse Categories */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <Card className="bg-card/50 border-gold/20">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-gold">Browse by House</CardTitle>
              <CardDescription className="text-parchment/60">
                Explore materials by category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                {wasteCategories.map((category, index) => (
                  <Link key={category.id} href={`/buyer/search?category=${category.id}`}>
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1 + index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg bg-muted/20 hover:bg-muted/40 border border-gold/10 hover:border-gold/40 transition-all cursor-pointer group"
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <category.icon className="w-5 h-5" style={{ color: category.color }} />
                      </div>
                      <span className="text-xs text-parchment/70 text-center group-hover:text-gold transition-colors">
                        {category.name}
                      </span>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
