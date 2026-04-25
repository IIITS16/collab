"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Wand2, Recycle, Leaf, ArrowRight, Mail, Lock, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MagicalParticles, GoldenSnitch } from '@/components/magical-particles'
import { CategoryGrid } from '@/components/category-icon'
import { useAppStore } from '@/lib/store'

type AuthMode = 'landing' | 'login' | 'signup' | 'role-select'

export default function LandingPage() {
  const [mode, setMode] = useState<AuthMode>('landing')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const router = useRouter()
  const { login, setRole } = useAppStore()

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate authentication
    login({
      id: 'user1',
      name: name || email.split('@')[0],
      email,
      role: null,
    })
    setMode('role-select')
  }

  const handleGoogleAuth = () => {
    // Simulate Google OAuth
    login({
      id: 'user1',
      name: 'Wizard User',
      email: 'wizard@hogwarts.edu',
      role: null,
    })
    setMode('role-select')
  }

  const handleRoleSelect = (role: 'buyer' | 'seller') => {
    setRole(role)
    router.push(role === 'seller' ? '/seller/dashboard' : '/buyer/dashboard')
  }

  return (
    <main className="min-h-screen bg-navy relative overflow-hidden">
      <MagicalParticles count={30} />
      <GoldenSnitch />
      
      <AnimatePresence mode="wait">
        {mode === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen"
          >
            {/* Hero Section */}
            <div className="relative z-10">
              {/* Header */}
              <header className="container mx-auto px-4 py-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-forest to-gold flex items-center justify-center"
                  >
                    <Sparkles className="w-6 h-6 text-parchment" />
                  </motion.div>
                  <h1 className="font-serif text-2xl md:text-3xl text-gold">The Sorting Scrap</h1>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setMode('login')}
                    className="border-gold/50 text-gold hover:bg-gold/10 hover:text-gold"
                  >
                    Apparate In
                  </Button>
                  <Button
                    onClick={() => setMode('signup')}
                    className="bg-gold text-navy hover:bg-gold/90"
                  >
                    Enroll Now
                  </Button>
                </div>
              </header>

              {/* Hero Content */}
              <section className="container mx-auto px-4 py-16 md:py-24">
                <div className="max-w-4xl mx-auto text-center">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="inline-block px-4 py-2 rounded-full bg-forest/30 border border-gold/30 text-gold text-sm mb-6">
                      Circular Economy Marketplace
                    </span>
                  </motion.div>
                  
                  <motion.h2
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="font-serif text-4xl md:text-6xl lg:text-7xl text-parchment mb-6 leading-tight"
                  >
                    Where One Wizard&apos;s Waste is Another&apos;s{' '}
                    <span className="text-gold">Wand Material</span>
                  </motion.h2>
                  
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-xl text-parchment/70 mb-10 max-w-2xl mx-auto"
                  >
                    Transform industrial waste into valuable resources. Join the magical marketplace 
                    where sustainability meets enchantment.
                  </motion.p>
                  
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                  >
                    <Button
                      size="lg"
                      onClick={() => setMode('signup')}
                      className="bg-gold text-navy hover:bg-gold/90 text-lg px-8 gap-2"
                    >
                      <Wand2 className="w-5 h-5" />
                      Begin Your Journey
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => setMode('login')}
                      className="border-gold/50 text-gold hover:bg-gold/10 text-lg px-8"
                    >
                      Already Enrolled?
                    </Button>
                  </motion.div>
                </div>
              </section>

              {/* Features */}
              <section className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {[
                    {
                      icon: Recycle,
                      title: 'Trade Waste Magically',
                      description: 'List and discover industrial waste materials across 8 magical categories',
                    },
                    {
                      icon: Leaf,
                      title: 'Track Your Impact',
                      description: 'See your CO2 savings and environmental contribution in real-time',
                    },
                    {
                      icon: Wand2,
                      title: 'Connect & Negotiate',
                      description: 'Direct owl-post messaging with enchanted deal-making tools',
                    },
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <Card className="bg-card/50 border-gold/20 hover:border-gold/40 transition-colors h-full">
                        <CardHeader>
                          <div className="w-12 h-12 rounded-lg bg-forest/30 flex items-center justify-center mb-4">
                            <feature.icon className="w-6 h-6 text-gold" />
                          </div>
                          <CardTitle className="font-serif text-parchment">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-parchment/60">
                            {feature.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Categories Preview */}
              <section className="container mx-auto px-4 py-16">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="text-center mb-10"
                >
                  <h3 className="font-serif text-3xl text-parchment mb-4">The Sorting Categories</h3>
                  <p className="text-parchment/60">Eight houses of waste, each with its own magical potential</p>
                </motion.div>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <CategoryGrid />
                </motion.div>
              </section>

              {/* CTA Section */}
              <section className="container mx-auto px-4 py-16 pb-24">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.1 }}
                  className="max-w-2xl mx-auto text-center"
                >
                  <Card className="bg-gradient-to-br from-forest/40 to-navy border-gold/30 p-8">
                    <h3 className="font-serif text-2xl md:text-3xl text-parchment mb-4">
                      Ready to Join the Magical Economy?
                    </h3>
                    <p className="text-parchment/70 mb-6">
                      Your acceptance letter awaits. Begin transforming waste into wonder.
                    </p>
                    <Button
                      size="lg"
                      onClick={() => setMode('signup')}
                      className="bg-gold text-navy hover:bg-gold/90 gap-2"
                    >
                      Receive Your Letter
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Card>
                </motion.div>
              </section>
            </div>
          </motion.div>
        )}

        {(mode === 'login' || mode === 'signup') && (
          <motion.div
            key="auth"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <Card className="w-full max-w-md bg-card/80 backdrop-blur border-gold/30 animate-unfurl">
              <CardHeader className="text-center pb-2">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-20 h-20 mx-auto mb-4 rounded-full wax-seal flex items-center justify-center"
                >
                  <Sparkles className="w-8 h-8 text-parchment" />
                </motion.div>
                <CardTitle className="font-serif text-2xl text-gold">
                  {mode === 'login' ? 'Apparate In' : 'Hogwarts Enrollment'}
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  {mode === 'login'
                    ? 'Welcome back, fellow wizard'
                    : 'Your acceptance letter has arrived'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleAuth} className="space-y-4">
                  {mode === 'signup' && (
                    <div className="space-y-2">
                      <label className="text-sm text-parchment/80">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                        <Input
                          type="text"
                          placeholder="Harry Potter"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="pl-10 bg-input border-gold/30 text-parchment placeholder:text-parchment/30"
                        />
                      </div>
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-sm text-parchment/80">Owl Address (Email)</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                      <Input
                        type="email"
                        placeholder="wizard@hogwarts.edu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="pl-10 bg-input border-gold/30 text-parchment placeholder:text-parchment/30"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-parchment/80">Secret Spell (Password)</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                      <Input
                        type="password"
                        placeholder="Alohomora..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="pl-10 bg-input border-gold/30 text-parchment placeholder:text-parchment/30"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-gold text-navy hover:bg-gold/90">
                    {mode === 'login' ? 'Apparate' : 'Complete Enrollment'}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gold/20" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-parchment/40">Or continue with</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleGoogleAuth}
                  className="w-full border-gold/30 text-parchment hover:bg-gold/10 gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Sign in with Hogwarts Google
                </Button>

                <p className="text-center text-sm text-parchment/60">
                  {mode === 'login' ? "Don't have an account? " : 'Already enrolled? '}
                  <button
                    onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                    className="text-gold hover:underline"
                  >
                    {mode === 'login' ? 'Enroll now' : 'Apparate in'}
                  </button>
                </p>

                <button
                  onClick={() => setMode('landing')}
                  className="text-center text-sm text-parchment/40 hover:text-parchment/60 w-full"
                >
                  Back to Great Hall
                </button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {mode === 'role-select' && (
          <motion.div
            key="role"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <Card className="w-full max-w-lg bg-card/80 backdrop-blur border-gold/30">
              <CardHeader className="text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="w-24 h-24 mx-auto mb-4"
                >
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-forest via-gold to-crimson flex items-center justify-center animate-glow">
                    <Wand2 className="w-10 h-10 text-parchment" />
                  </div>
                </motion.div>
                <CardTitle className="font-serif text-2xl text-gold">
                  The Sorting Ceremony
                </CardTitle>
                <CardDescription className="text-parchment/60">
                  Choose your path in the circular economy
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleRoleSelect('seller')}
                  className="p-6 rounded-lg bg-forest/20 border-2 border-forest/50 hover:border-gold transition-all text-left group"
                >
                  <div className="w-12 h-12 rounded-lg bg-forest/30 flex items-center justify-center mb-4 group-hover:bg-gold/30 transition-colors">
                    <Recycle className="w-6 h-6 text-forest group-hover:text-gold transition-colors" />
                  </div>
                  <h4 className="font-serif text-xl text-parchment mb-2">Seller</h4>
                  <p className="text-sm text-parchment/60">
                    List your waste materials and connect with buyers seeking resources
                  </p>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleRoleSelect('buyer')}
                  className="p-6 rounded-lg bg-ravenclaw/20 border-2 border-ravenclaw/50 hover:border-gold transition-all text-left group"
                >
                  <div className="w-12 h-12 rounded-lg bg-ravenclaw/30 flex items-center justify-center mb-4 group-hover:bg-gold/30 transition-colors">
                    <Leaf className="w-6 h-6 text-ravenclaw group-hover:text-gold transition-colors" />
                  </div>
                  <h4 className="font-serif text-xl text-parchment mb-2">Buyer</h4>
                  <p className="text-sm text-parchment/60">
                    Discover and purchase valuable waste materials for your needs
                  </p>
                </motion.button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
