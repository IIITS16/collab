"use client"

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  Wand2, 
  Upload, 
  MapPin, 
  IndianRupee, 
  Package, 
  Clock, 
  Truck, 
  FileText,
  Check,
  X,
  Sparkles
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Navigation } from '@/components/navigation'
import { MagicalParticles } from '@/components/magical-particles'
import { wasteCategories, frequencyOptions, unitOptions, type Listing } from '@/lib/data'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function ListingForm() {
  const router = useRouter()
  const { addListing, user } = useAppStore()
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  
  const [formData, setFormData] = useState({
    categoryId: '',
    subcategory: '',
    quantity: '',
    unit: 'kg',
    frequency: 'one-time',
    location: '',
    pincode: '',
    description: '',
    price: '',
    images: [] as File[],
    pickupAvailable: true,
    deliveryAvailable: false,
    title: '',
  })

  const selectedCategory = wasteCategories.find(c => c.id === formData.categoryId)

  const handleInputChange = (field: string, value: string | boolean | File[]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleImageDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))
    handleInputChange('images', [...formData.images, ...files].slice(0, 5))
  }, [formData.images])

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).filter(f => f.type.startsWith('image/'))
      handleInputChange('images', [...formData.images, ...files].slice(0, 5))
    }
  }

  const removeImage = (index: number) => {
    handleInputChange('images', formData.images.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const newListing: Listing = {
      id: `listing-${Date.now()}`,
      title: formData.title || `${selectedCategory?.name} - ${formData.subcategory}`,
      categoryId: formData.categoryId,
      subcategory: formData.subcategory,
      quantity: Number(formData.quantity),
      unit: formData.unit,
      frequency: formData.frequency,
      location: formData.location,
      pincode: formData.pincode,
      description: formData.description,
      price: Number(formData.price),
      images: [],
      pickupAvailable: formData.pickupAvailable,
      deliveryAvailable: formData.deliveryAvailable,
      sellerId: user?.id || 'seller1',
      sellerName: user?.name || 'Wizard Seller',
      sellerRating: 5.0,
      createdAt: new Date(),
    }
    
    addListing(newListing)
    setIsSubmitting(false)
    setSubmitted(true)
    
    setTimeout(() => {
      router.push('/seller/dashboard')
    }, 2000)
  }

  const isStepValid = (stepNum: number) => {
    switch (stepNum) {
      case 1:
        return formData.categoryId && formData.subcategory
      case 2:
        return formData.quantity && formData.price && formData.title
      case 3:
        return formData.location && formData.pincode
      default:
        return true
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-navy flex items-center justify-center">
        <MagicalParticles count={30} />
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 15 }}
          className="text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-forest flex items-center justify-center animate-glow">
            <Check className="w-12 h-12 text-parchment" />
          </div>
          <h2 className="font-serif text-3xl text-gold mb-2">Mischief Managed!</h2>
          <p className="text-parchment/70">Your listing has been enchanted into existence.</p>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-navy">
      <MagicalParticles count={10} />
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 relative z-10 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-forest to-gold flex items-center justify-center">
            <Wand2 className="w-8 h-8 text-parchment" />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-gold mb-2">Wingardium List-iosa</h1>
          <p className="text-parchment/60">Enchant your materials into the marketplace</p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: step >= s ? 1 : 0.8 }}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg transition-colors",
                    step >= s
                      ? "bg-gold text-navy"
                      : "bg-muted text-parchment/40 border border-gold/20"
                  )}
                >
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </motion.div>
                {s < 4 && (
                  <div className={cn(
                    "w-12 h-0.5 ml-4 transition-colors",
                    step > s ? "bg-gold" : "bg-muted"
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card className="bg-card/50 border-gold/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="font-serif text-xl text-gold">
              {step === 1 && "Select Category"}
              {step === 2 && "Material Details"}
              {step === 3 && "Location & Logistics"}
              {step === 4 && "Review & Submit"}
            </CardTitle>
            <CardDescription className="text-parchment/60">
              {step === 1 && "Choose the house your material belongs to"}
              {step === 2 && "Describe your magical materials"}
              {step === 3 && "Where can buyers find you?"}
              {step === 4 && "Verify your listing details"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Category Selection */}
            {step === 1 && (
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <Label className="text-parchment mb-3 block">Waste Category</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {wasteCategories.map((category) => (
                      <motion.button
                        key={category.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          handleInputChange('categoryId', category.id)
                          handleInputChange('subcategory', '')
                        }}
                        className={cn(
                          "p-4 rounded-lg border-2 transition-all text-left",
                          formData.categoryId === category.id
                            ? "border-gold bg-gold/10"
                            : "border-gold/20 hover:border-gold/40 bg-muted/30"
                        )}
                      >
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center mb-2"
                          style={{ backgroundColor: `${category.color}20` }}
                        >
                          <category.icon className="w-5 h-5" style={{ color: category.color }} />
                        </div>
                        <p className="font-medium text-parchment text-sm">{category.name}</p>
                        <p className="text-xs text-parchment/50">{category.houseName}</p>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {selectedCategory && (
                  <motion.div
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                  >
                    <Label className="text-parchment mb-3 block">Sub-category</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedCategory.subcategories.map((sub) => (
                        <button
                          key={sub}
                          onClick={() => handleInputChange('subcategory', sub)}
                          className={cn(
                            "px-4 py-2 rounded-full text-sm transition-all",
                            formData.subcategory === sub
                              ? "bg-gold text-navy"
                              : "bg-muted/50 text-parchment/80 hover:bg-muted"
                          )}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 2: Material Details */}
            {step === 2 && (
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <Label htmlFor="title" className="text-parchment mb-2 block">Listing Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., High Quality Copper Wire Scrap"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="bg-input border-gold/30 text-parchment"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="quantity" className="text-parchment mb-2 block">Quantity</Label>
                    <div className="relative">
                      <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                      <Input
                        id="quantity"
                        type="number"
                        placeholder="500"
                        value={formData.quantity}
                        onChange={(e) => handleInputChange('quantity', e.target.value)}
                        className="pl-10 bg-input border-gold/30 text-parchment"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="unit" className="text-parchment mb-2 block">Unit</Label>
                    <select
                      id="unit"
                      value={formData.unit}
                      onChange={(e) => handleInputChange('unit', e.target.value)}
                      className="w-full h-10 px-3 rounded-md bg-input border border-gold/30 text-parchment"
                    >
                      {unitOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="frequency" className="text-parchment mb-2 block">Frequency</Label>
                    <select
                      id="frequency"
                      value={formData.frequency}
                      onChange={(e) => handleInputChange('frequency', e.target.value)}
                      className="w-full h-10 px-3 rounded-md bg-input border border-gold/30 text-parchment"
                    >
                      {frequencyOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="price" className="text-parchment mb-2 block">Asking Price (₹ per {formData.unit})</Label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                    <Input
                      id="price"
                      type="number"
                      placeholder="450"
                      value={formData.price}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      className="pl-10 bg-input border-gold/30 text-parchment"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description" className="text-parchment mb-2 block">Description</Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 w-4 h-4 text-parchment/40" />
                    <Textarea
                      id="description"
                      placeholder="Describe your materials, condition, and any special attributes..."
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={4}
                      className="pl-10 bg-input border-gold/30 text-parchment resize-none"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-parchment mb-2 block">Upload Images (Max 5)</Label>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleImageDrop}
                    className="border-2 border-dashed border-gold/30 rounded-lg p-8 text-center hover:border-gold/50 transition-colors cursor-pointer"
                    onClick={() => document.getElementById('image-upload')?.click()}
                  >
                    <Upload className="w-10 h-10 mx-auto mb-3 text-parchment/40" />
                    <p className="text-parchment/60 text-sm">Drag and drop images here, or click to browse</p>
                    <input
                      id="image-upload"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />
                  </div>
                  {formData.images.length > 0 && (
                    <div className="flex gap-2 mt-3 flex-wrap">
                      {formData.images.map((file, index) => (
                        <div key={index} className="relative group">
                          <div className="w-20 h-20 rounded-lg bg-muted/50 flex items-center justify-center overflow-hidden">
                            <img
                              src={URL.createObjectURL(file)}
                              alt={`Upload ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-crimson text-parchment flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 3: Location & Logistics */}
            {step === 3 && (
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location" className="text-parchment mb-2 block">City</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                      <Input
                        id="location"
                        placeholder="Mumbai"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className="pl-10 bg-input border-gold/30 text-parchment"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="pincode" className="text-parchment mb-2 block">Pincode</Label>
                    <Input
                      id="pincode"
                      placeholder="400001"
                      value={formData.pincode}
                      onChange={(e) => handleInputChange('pincode', e.target.value)}
                      className="bg-input border-gold/30 text-parchment"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-parchment block">Logistics Options</Label>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-gold/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-forest/20 flex items-center justify-center">
                        <Package className="w-5 h-5 text-forest" />
                      </div>
                      <div>
                        <p className="text-parchment font-medium">Pickup Available</p>
                        <p className="text-xs text-parchment/60">Buyers can collect from your location</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.pickupAvailable}
                      onCheckedChange={(checked) => handleInputChange('pickupAvailable', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-gold/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-ravenclaw/20 flex items-center justify-center">
                        <Truck className="w-5 h-5 text-ravenclaw" />
                      </div>
                      <div>
                        <p className="text-parchment font-medium">Delivery Available</p>
                        <p className="text-xs text-parchment/60">You can deliver to buyer location</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.deliveryAvailable}
                      onCheckedChange={(checked) => handleInputChange('deliveryAvailable', checked)}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div className="p-6 rounded-lg bg-muted/30 border border-gold/20 space-y-4">
                  <div className="flex items-start gap-4">
                    {selectedCategory && (
                      <div
                        className="w-14 h-14 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${selectedCategory.color}20` }}
                      >
                        <selectedCategory.icon className="w-7 h-7" style={{ color: selectedCategory.color }} />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-xl text-parchment font-semibold mb-1">
                        {formData.title || `${selectedCategory?.name} - ${formData.subcategory}`}
                      </h3>
                      <p className="text-parchment/60 text-sm">{selectedCategory?.houseName}</p>
                    </div>
                  </div>

                  <hr className="border-gold/20" />

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-parchment/60">Category:</span>
                      <span className="text-parchment ml-2">{selectedCategory?.name}</span>
                    </div>
                    <div>
                      <span className="text-parchment/60">Sub-category:</span>
                      <span className="text-parchment ml-2">{formData.subcategory}</span>
                    </div>
                    <div>
                      <span className="text-parchment/60">Quantity:</span>
                      <span className="text-parchment ml-2">{formData.quantity} {formData.unit}</span>
                    </div>
                    <div>
                      <span className="text-parchment/60">Price:</span>
                      <span className="text-gold ml-2 font-semibold">₹{formData.price}/{formData.unit}</span>
                    </div>
                    <div>
                      <span className="text-parchment/60">Frequency:</span>
                      <span className="text-parchment ml-2 capitalize">{formData.frequency}</span>
                    </div>
                    <div>
                      <span className="text-parchment/60">Location:</span>
                      <span className="text-parchment ml-2">{formData.location}, {formData.pincode}</span>
                    </div>
                  </div>

                  {formData.description && (
                    <>
                      <hr className="border-gold/20" />
                      <div>
                        <span className="text-parchment/60 text-sm">Description:</span>
                        <p className="text-parchment mt-1">{formData.description}</p>
                      </div>
                    </>
                  )}

                  <hr className="border-gold/20" />

                  <div className="flex gap-4">
                    {formData.pickupAvailable && (
                      <span className="px-3 py-1 rounded-full bg-forest/20 text-forest text-sm border border-forest/30">
                        Pickup Available
                      </span>
                    )}
                    {formData.deliveryAvailable && (
                      <span className="px-3 py-1 rounded-full bg-ravenclaw/20 text-ravenclaw text-sm border border-ravenclaw/30">
                        Delivery Available
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-forest/10 border border-forest/30">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-forest" />
                    <p className="text-parchment/80 text-sm">
                      Your listing will be visible to all buyers searching for {selectedCategory?.name.toLowerCase()} materials.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gold/20">
              <Button
                variant="outline"
                onClick={() => setStep(s => s - 1)}
                disabled={step === 1}
                className="border-gold/30 text-parchment hover:bg-gold/10"
              >
                Previous
              </Button>
              
              {step < 4 ? (
                <Button
                  onClick={() => setStep(s => s + 1)}
                  disabled={!isStepValid(step)}
                  className="bg-gold text-navy hover:bg-gold/90"
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-gold text-navy hover:bg-gold/90 gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-4 h-4" />
                      </motion.div>
                      Enchanting...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4" />
                      Cast Listing Spell
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
