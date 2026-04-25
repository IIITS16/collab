"use client"

import { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  IndianRupee, 
  QrCode, 
  Smartphone, 
  Check, 
  Leaf,
  Sparkles,
  Shield,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Navigation } from '@/components/navigation'
import { MagicalParticles, GoldenSnitch } from '@/components/magical-particles'
import { CategoryIcon } from '@/components/category-icon'
import { mockListings } from '@/lib/data'
import { cn } from '@/lib/utils'

type PaymentStatus = 'pending' | 'processing' | 'success'

const upiApps = [
  { id: 'gpay', name: 'GPay', color: '#4285F4', icon: '₹' },
  { id: 'phonepe', name: 'PhonePe', color: '#5f259f', icon: '₹' },
  { id: 'paytm', name: 'Paytm', color: '#00BAF2', icon: '₹' },
  { id: 'bhim', name: 'BHIM', color: '#00796B', icon: '₹' },
]

export default function PaymentPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const listingId = searchParams.get('listing') || '1'
  
  const listing = mockListings.find(l => l.id === listingId) || mockListings[0]
  
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('pending')
  const [upiId, setUpiId] = useState('')
  const [selectedApp, setSelectedApp] = useState<string | null>(null)
  
  // Calculate totals
  const quantity = listing.quantity
  const pricePerUnit = listing.price
  const subtotal = quantity * pricePerUnit
  const platformFee = Math.round(subtotal * 0.02) // 2% platform fee
  const total = subtotal + platformFee
  
  // Estimated CO2 saved (mock calculation)
  const co2Saved = Math.round(quantity * 2.5) // kg CO2 per unit

  const handlePayment = () => {
    if (!upiId && !selectedApp) return
    
    setPaymentStatus('processing')
    
    // Simulate payment processing
    setTimeout(() => {
      setPaymentStatus('success')
    }, 2000)
  }

  const handleUpiAppClick = (appId: string) => {
    setSelectedApp(appId)
    // Simulate UPI deep link
    const upiUri = `upi://pay?pa=sortingscrap@upi&pn=The%20Sorting%20Scrap&am=${total}&cu=INR&tn=Payment%20for%20${encodeURIComponent(listing.title)}`
    
    // In production, this would redirect to the UPI app
    console.log('UPI URI:', upiUri)
    
    // For demo, just process payment
    handlePayment()
  }

  if (paymentStatus === 'success') {
    return (
      <main className="min-h-screen bg-navy flex items-center justify-center">
        <MagicalParticles count={40} />
        <GoldenSnitch />
        
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 15, delay: 0.2 }}
          className="text-center max-w-md mx-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="w-28 h-28 mx-auto mb-6 rounded-full bg-forest flex items-center justify-center animate-glow"
          >
            <Check className="w-14 h-14 text-parchment" />
          </motion.div>
          
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="font-serif text-4xl text-gold mb-4"
          >
            Mischief Managed!
          </motion.h2>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-parchment/70 text-lg mb-6"
          >
            Your payment of ₹{total.toLocaleString()} has been successfully processed.
          </motion.p>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="p-6 rounded-xl bg-forest/20 border border-forest/40 mb-8"
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              <Leaf className="w-6 h-6 text-forest" />
              <span className="text-2xl font-bold text-forest">{co2Saved} kg</span>
            </div>
            <p className="text-parchment/60 text-sm">CO₂ emissions prevented through this transaction</p>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="space-y-3"
          >
            <Link href="/buyer/dashboard">
              <Button className="w-full bg-gold text-navy hover:bg-gold/90 gap-2">
                <Sparkles className="w-4 h-4" />
                Return to Great Hall
              </Button>
            </Link>
            <Link href="/messages">
              <Button variant="outline" className="w-full border-gold/30 text-gold hover:bg-gold/10">
                Track Your Order
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-navy">
      <MagicalParticles count={15} />
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 relative z-10 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <Link href="/messages" className="inline-flex items-center gap-2 text-parchment/60 hover:text-gold mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Messages
          </Link>
          <h1 className="font-serif text-3xl md:text-4xl text-gold mb-2">Complete Your Purchase</h1>
          <p className="text-parchment/60">Like buying a wand at Ollivanders - each transaction is magical</p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          {/* Payment Methods */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-card/50 border-gold/20">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-gold flex items-center gap-2">
                  <IndianRupee className="w-5 h-5" />
                  Payment Method
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  Choose your preferred UPI payment option
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* UPI ID Input */}
                <div>
                  <label className="text-parchment text-sm block mb-2">Enter UPI ID</label>
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="yourname@upi"
                      value={upiId}
                      onChange={(e) => {
                        setUpiId(e.target.value)
                        setSelectedApp(null)
                      }}
                      className="flex-1 bg-input border-gold/30 text-parchment"
                    />
                    <Button
                      onClick={handlePayment}
                      disabled={!upiId || paymentStatus === 'processing'}
                      className="bg-gold text-navy hover:bg-gold/90"
                    >
                      {paymentStatus === 'processing' ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Sparkles className="w-4 h-4" />
                        </motion.div>
                      ) : (
                        'Pay Now'
                      )}
                    </Button>
                  </div>
                </div>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gold/20" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-parchment/40">Or pay with app</span>
                  </div>
                </div>

                {/* UPI Apps */}
                <div className="grid grid-cols-4 gap-3">
                  {upiApps.map((app) => (
                    <motion.button
                      key={app.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleUpiAppClick(app.id)}
                      disabled={paymentStatus === 'processing'}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2",
                        selectedApp === app.id
                          ? "border-gold bg-gold/10"
                          : "border-gold/20 hover:border-gold/40 bg-muted/30"
                      )}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold"
                        style={{ backgroundColor: app.color }}
                      >
                        {app.icon}
                      </div>
                      <span className="text-parchment text-sm">{app.name}</span>
                    </motion.button>
                  ))}
                </div>

                {/* QR Code Section */}
                <div className="p-6 rounded-xl bg-muted/30 border border-gold/20 text-center">
                  <div className="w-40 h-40 mx-auto mb-4 bg-parchment rounded-lg flex items-center justify-center">
                    <QrCode className="w-32 h-32 text-navy" />
                  </div>
                  <p className="text-parchment/60 text-sm">
                    Scan with any UPI app to pay
                  </p>
                </div>

                {/* Security Notice */}
                <div className="flex items-center gap-3 p-4 rounded-lg bg-forest/10 border border-forest/30">
                  <Shield className="w-5 h-5 text-forest shrink-0" />
                  <p className="text-parchment/70 text-sm">
                    Your payment is protected by magical encryption. All transactions are secure.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-card/50 border-gold/20 sticky top-24">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-gold">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Item Details */}
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-gold/10">
                  <CategoryIcon categoryId={listing.categoryId} size="sm" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-parchment font-medium line-clamp-2 mb-1">{listing.title}</h4>
                    <p className="text-parchment/60 text-sm">{listing.sellerName}</p>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-parchment/60">Quantity</span>
                    <span className="text-parchment">{quantity} {listing.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-parchment/60">Price per {listing.unit}</span>
                    <span className="text-parchment">₹{pricePerUnit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-parchment/60">Subtotal</span>
                    <span className="text-parchment">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-parchment/60">Platform Fee (2%)</span>
                    <span className="text-parchment">₹{platformFee.toLocaleString()}</span>
                  </div>
                  <hr className="border-gold/20" />
                  <div className="flex justify-between text-lg">
                    <span className="text-parchment font-medium">Total</span>
                    <span className="text-gold font-bold">₹{total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Environmental Impact */}
                <div className="p-4 rounded-lg bg-forest/10 border border-forest/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf className="w-4 h-4 text-forest" />
                    <span className="text-forest font-medium">Environmental Impact</span>
                  </div>
                  <p className="text-parchment/70 text-sm">
                    This purchase will help divert approximately{' '}
                    <span className="text-forest font-semibold">{co2Saved} kg CO₂</span>{' '}
                    from the environment.
                  </p>
                </div>

                {/* Pay Button (Mobile) */}
                <Button
                  onClick={handlePayment}
                  disabled={(!upiId && !selectedApp) || paymentStatus === 'processing'}
                  className="w-full bg-gold text-navy hover:bg-gold/90 lg:hidden"
                >
                  Pay ₹{total.toLocaleString()} via UPI
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
