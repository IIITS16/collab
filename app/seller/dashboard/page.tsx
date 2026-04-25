"use client"

import { motion } from 'framer-motion'
import { Package, TrendingUp, Leaf, IndianRupee, Plus, ArrowUpRight, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Navigation } from '@/components/navigation'
import { MagicalParticles } from '@/components/magical-particles'
import { CategoryIcon } from '@/components/category-icon'
import { sellerStats, mockListings } from '@/lib/data'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const statCards = [
  {
    title: 'Total Waste Listed',
    value: `${sellerStats.totalWasteListed} ${sellerStats.wasteListedUnit}`,
    icon: Package,
    color: '#c9a84c',
    description: 'Across all categories',
  },
  {
    title: 'Waste Successfully Sold',
    value: `${sellerStats.wasteSold} ${sellerStats.wasteSoldUnit}`,
    icon: TrendingUp,
    color: '#27AE60',
    description: 'Matched with buyers',
  },
  {
    title: 'Total Revenue Earned',
    value: `₹${sellerStats.totalRevenue.toLocaleString()}`,
    icon: IndianRupee,
    color: '#eeb939',
    description: 'Lifetime earnings',
  },
  {
    title: 'CO₂ Equivalent Diverted',
    value: `${sellerStats.co2Diverted} kg`,
    icon: Leaf,
    color: '#1a3c2e',
    description: 'Environmental impact',
    badge: 'Eco Hero',
  },
]

export default function SellerDashboard() {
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
            <p className="text-parchment/60">Your magical marketplace overview</p>
          </div>
          <Link href="/seller/list">
            <Button className="bg-gold text-navy hover:bg-gold/90 gap-2">
              <Plus className="w-4 h-4" />
              Wingardium List-iosa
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

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Category Breakdown */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-card/50 border-gold/20">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-gold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Category Breakdown
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  Your waste distribution by house
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sellerStats.categoryBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {sellerStats.categoryBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a2f3d',
                          border: '1px solid #c9a84c',
                          borderRadius: '8px',
                          color: '#f5f0e8',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {sellerStats.categoryBreakdown.map((cat) => (
                    <div key={cat.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-sm text-parchment/80">{cat.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Monthly Revenue */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="bg-card/50 border-gold/20">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-gold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Monthly Revenue
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  Galleons earned over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sellerStats.monthlyRevenue}>
                      <XAxis
                        dataKey="month"
                        stroke="#f5f0e8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#f5f0e8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `₹${value / 1000}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a2f3d',
                          border: '1px solid #c9a84c',
                          borderRadius: '8px',
                          color: '#f5f0e8',
                        }}
                        formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
                      />
                      <Bar
                        dataKey="revenue"
                        fill="#c9a84c"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Listings */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-card/50 border-gold/20">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-serif text-xl text-gold">Recent Listings</CardTitle>
                <CardDescription className="text-parchment/60">
                  Your latest magical materials
                </CardDescription>
              </div>
              <Link href="/seller/list">
                <Button variant="outline" size="sm" className="border-gold/30 text-gold hover:bg-gold/10">
                  View All
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockListings.slice(0, 4).map((listing, index) => (
                  <motion.div
                    key={listing.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-gold/10 hover:border-gold/30 transition-all"
                  >
                    <CategoryIcon categoryId={listing.categoryId} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-parchment font-medium truncate">{listing.title}</p>
                      <p className="text-sm text-parchment/60">
                        {listing.quantity} {listing.unit} · {listing.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold font-semibold">₹{listing.price}/{listing.unit}</p>
                      <p className="text-xs text-parchment/40 capitalize">{listing.frequency}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
