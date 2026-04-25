"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  IndianRupee, 
  Check, 
  CheckCheck, 
  Truck, 
  Clock,
  MessageSquare,
  ArrowLeft,
  MapPin,
  Package
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Navigation } from '@/components/navigation'
import { MagicalParticles } from '@/components/magical-particles'
import { CategoryIcon } from '@/components/category-icon'
import { mockConversations, type Conversation, type Message } from '@/lib/data'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

type TabType = 'chat' | 'logistics'

const statusColors: Record<Conversation['status'], { bg: string; text: string; label: string }> = {
  'negotiating': { bg: 'bg-gold/20', text: 'text-gold', label: 'Negotiating' },
  'offer-made': { bg: 'bg-ravenclaw/20', text: 'text-ravenclaw', label: 'Offer Made' },
  'counter-offer': { bg: 'bg-hufflepuff/20', text: 'text-hufflepuff', label: 'Counter Offer' },
  'deal-agreed': { bg: 'bg-forest/20', text: 'text-forest', label: 'Deal Agreed' },
  'logistics-pending': { bg: 'bg-crimson/20', text: 'text-crimson', label: 'Logistics Pending' },
  'completed': { bg: 'bg-forest/30', text: 'text-forest', label: 'Completed' },
}

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>('chat')
  const [messageInput, setMessageInput] = useState('')
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [offerAmount, setOfferAmount] = useState('')
  const [showOfferInput, setShowOfferInput] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useAppStore()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedConversation?.messages])

  const sendMessage = (type: Message['type'] = 'text', amount?: number) => {
    if ((!messageInput.trim() && type === 'text') || !selectedConversation) return

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: user?.id || 'buyer1',
      content: type === 'text' ? messageInput : getMessageContent(type, amount),
      timestamp: new Date(),
      type,
      offerAmount: amount,
    }

    setConversations(prevConvs =>
      prevConvs.map(conv =>
        conv.id === selectedConversation.id
          ? {
              ...conv,
              messages: [...conv.messages, newMessage],
              lastMessageAt: new Date(),
              status: getNewStatus(type, conv.status),
            }
          : conv
      )
    )

    setSelectedConversation(prev =>
      prev
        ? {
            ...prev,
            messages: [...prev.messages, newMessage],
            status: getNewStatus(type, prev.status),
          }
        : null
    )

    setMessageInput('')
    setOfferAmount('')
    setShowOfferInput(false)
  }

  const getMessageContent = (type: Message['type'], amount?: number): string => {
    switch (type) {
      case 'offer':
        return `I would like to propose ₹${amount}/unit for this listing.`
      case 'counter':
        return `I can offer ₹${amount}/unit as a counter proposal.`
      case 'deal':
        return 'I accept this deal! Let us proceed to logistics.'
      case 'logistics':
        return 'I have updated the logistics details.'
      default:
        return ''
    }
  }

  const getNewStatus = (type: Message['type'], currentStatus: Conversation['status']): Conversation['status'] => {
    switch (type) {
      case 'offer':
        return 'offer-made'
      case 'counter':
        return 'counter-offer'
      case 'deal':
        return 'deal-agreed'
      case 'logistics':
        return 'logistics-pending'
      default:
        return currentStatus
    }
  }

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <main className="min-h-screen bg-navy">
      <MagicalParticles count={10} />
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <h1 className="font-serif text-3xl md:text-4xl text-gold mb-2">Owl Post</h1>
          <p className="text-parchment/60">Your enchanted correspondence</p>
        </motion.div>

        <div className="grid lg:grid-cols-[350px_1fr] gap-6 h-[calc(100vh-220px)]">
          {/* Conversations List */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className={cn(
              "lg:block",
              selectedConversation && "hidden"
            )}
          >
            <Card className="bg-card/50 border-gold/20 h-full overflow-hidden">
              <CardHeader className="border-b border-gold/20">
                <CardTitle className="font-serif text-lg text-gold flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Conversations
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-y-auto max-h-[calc(100%-80px)]">
                {conversations.length > 0 ? (
                  <div className="divide-y divide-gold/10">
                    {conversations.map((conversation) => {
                      const statusStyle = statusColors[conversation.status]
                      return (
                        <button
                          key={conversation.id}
                          onClick={() => setSelectedConversation(conversation)}
                          className={cn(
                            "w-full p-4 text-left hover:bg-muted/30 transition-colors",
                            selectedConversation?.id === conversation.id && "bg-muted/50"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <CategoryIcon categoryId={conversation.listing.categoryId} size="sm" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-parchment font-medium text-sm truncate">
                                  {user?.role === 'buyer' 
                                    ? conversation.sellerName 
                                    : conversation.buyerName}
                                </span>
                                <span className="text-parchment/40 text-xs">
                                  {formatDate(conversation.lastMessageAt)}
                                </span>
                              </div>
                              <p className="text-parchment/60 text-xs truncate mb-2">
                                {conversation.listing.title}
                              </p>
                              <span className={cn(
                                "px-2 py-0.5 rounded-full text-xs",
                                statusStyle.bg,
                                statusStyle.text
                              )}>
                                {statusStyle.label}
                              </span>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 text-parchment/20" />
                    <p className="text-parchment/60">No conversations yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Chat Area */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={cn(
              "lg:block",
              !selectedConversation && "hidden lg:flex lg:items-center lg:justify-center"
            )}
          >
            {selectedConversation ? (
              <Card className="bg-card/50 border-gold/20 h-full flex flex-col">
                {/* Chat Header */}
                <CardHeader className="border-b border-gold/20 shrink-0">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setSelectedConversation(null)}
                      className="lg:hidden p-2 hover:bg-muted/30 rounded-lg"
                    >
                      <ArrowLeft className="w-5 h-5 text-parchment" />
                    </button>
                    <CategoryIcon categoryId={selectedConversation.listing.categoryId} size="sm" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-parchment font-medium truncate">
                        {selectedConversation.listing.title}
                      </h3>
                      <p className="text-parchment/60 text-sm">
                        {user?.role === 'buyer' 
                          ? selectedConversation.sellerName 
                          : selectedConversation.buyerName}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold font-semibold">
                        ₹{selectedConversation.listing.price}/{selectedConversation.listing.unit}
                      </p>
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-xs",
                        statusColors[selectedConversation.status].bg,
                        statusColors[selectedConversation.status].text
                      )}>
                        {statusColors[selectedConversation.status].label}
                      </span>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => setActiveTab('chat')}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm transition-colors",
                        activeTab === 'chat'
                          ? "bg-gold text-navy"
                          : "text-parchment/60 hover:bg-muted/30"
                      )}
                    >
                      Chat
                    </button>
                    <button
                      onClick={() => setActiveTab('logistics')}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm transition-colors",
                        activeTab === 'logistics'
                          ? "bg-gold text-navy"
                          : "text-parchment/60 hover:bg-muted/30"
                      )}
                    >
                      Coordinate Logistics
                    </button>
                  </div>
                </CardHeader>

                {/* Chat Content */}
                <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
                  {activeTab === 'chat' ? (
                    <>
                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {selectedConversation.messages.map((message) => {
                          const isOwn = message.senderId === (user?.id || 'buyer1')
                          return (
                            <motion.div
                              key={message.id}
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              className={cn(
                                "flex",
                                isOwn ? "justify-end" : "justify-start"
                              )}
                            >
                              <div
                                className={cn(
                                  "max-w-[70%] rounded-2xl px-4 py-2",
                                  isOwn
                                    ? "bg-gold text-navy rounded-br-md"
                                    : "bg-muted/50 text-parchment rounded-bl-md",
                                  message.type !== 'text' && "border-2",
                                  message.type === 'offer' && "border-ravenclaw",
                                  message.type === 'counter' && "border-hufflepuff",
                                  message.type === 'deal' && "border-forest"
                                )}
                              >
                                {message.type !== 'text' && (
                                  <div className={cn(
                                    "text-xs font-medium mb-1",
                                    message.type === 'offer' && "text-ravenclaw",
                                    message.type === 'counter' && "text-hufflepuff",
                                    message.type === 'deal' && (isOwn ? "text-forest" : "text-forest"),
                                    isOwn && message.type !== 'deal' && "text-navy/70"
                                  )}>
                                    {message.type === 'offer' && 'Offer Made'}
                                    {message.type === 'counter' && 'Counter Offer'}
                                    {message.type === 'deal' && 'Deal Agreed!'}
                                  </div>
                                )}
                                <p className="text-sm">{message.content}</p>
                                <div className={cn(
                                  "flex items-center justify-end gap-1 mt-1",
                                  isOwn ? "text-navy/50" : "text-parchment/40"
                                )}>
                                  <span className="text-xs">
                                    {formatTime(message.timestamp)}
                                  </span>
                                  {isOwn && <CheckCheck className="w-3 h-3" />}
                                </div>
                              </div>
                            </motion.div>
                          )
                        })}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Quick Actions */}
                      <div className="px-4 py-2 border-t border-gold/10">
                        <div className="flex gap-2 overflow-x-auto pb-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowOfferInput(!showOfferInput)}
                            className="border-ravenclaw/50 text-ravenclaw hover:bg-ravenclaw/10 shrink-0"
                          >
                            <IndianRupee className="w-3 h-3 mr-1" />
                            Propose Price
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => sendMessage('deal')}
                            className="border-forest/50 text-forest hover:bg-forest/10 shrink-0"
                          >
                            <Check className="w-3 h-3 mr-1" />
                            Confirm Deal
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setActiveTab('logistics')}
                            className="border-gold/50 text-gold hover:bg-gold/10 shrink-0"
                          >
                            <Truck className="w-3 h-3 mr-1" />
                            Arrange Pickup
                          </Button>
                        </div>

                        {/* Offer Input */}
                        <AnimatePresence>
                          {showOfferInput && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="flex gap-2 pt-2"
                            >
                              <div className="relative flex-1">
                                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment/40" />
                                <Input
                                  type="number"
                                  placeholder="Enter your offer"
                                  value={offerAmount}
                                  onChange={(e) => setOfferAmount(e.target.value)}
                                  className="pl-9 bg-input border-gold/30 text-parchment"
                                />
                              </div>
                              <Button
                                onClick={() => offerAmount && sendMessage('offer', Number(offerAmount))}
                                disabled={!offerAmount}
                                className="bg-ravenclaw hover:bg-ravenclaw/90"
                              >
                                Send Offer
                              </Button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Message Input */}
                      <div className="p-4 border-t border-gold/20">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault()
                            sendMessage()
                          }}
                          className="flex gap-2"
                        >
                          <Input
                            type="text"
                            placeholder="Write your message..."
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            className="flex-1 bg-input border-gold/30 text-parchment"
                          />
                          <Button
                            type="submit"
                            disabled={!messageInput.trim()}
                            className="bg-gold text-navy hover:bg-gold/90"
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </form>
                      </div>
                    </>
                  ) : (
                    /* Logistics Tab */
                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="space-y-6">
                        {/* Listing Summary */}
                        <div className="p-4 rounded-lg bg-muted/30 border border-gold/20">
                          <h4 className="text-parchment font-medium mb-3 flex items-center gap-2">
                            <Package className="w-4 h-4 text-gold" />
                            Order Summary
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-parchment/60">Item:</span>
                              <span className="text-parchment">{selectedConversation.listing.title}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-parchment/60">Quantity:</span>
                              <span className="text-parchment">
                                {selectedConversation.listing.quantity} {selectedConversation.listing.unit}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-parchment/60">Price:</span>
                              <span className="text-gold font-semibold">
                                ₹{selectedConversation.listing.price}/{selectedConversation.listing.unit}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Pickup Location */}
                        <div className="p-4 rounded-lg bg-muted/30 border border-gold/20">
                          <h4 className="text-parchment font-medium mb-3 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gold" />
                            Pickup Location
                          </h4>
                          <p className="text-parchment/80">
                            {selectedConversation.listing.location}, {selectedConversation.listing.pincode}
                          </p>
                          <div className="flex gap-2 mt-3">
                            {selectedConversation.listing.pickupAvailable && (
                              <span className="px-2 py-1 rounded-full bg-forest/20 text-forest text-xs">
                                Pickup Available
                              </span>
                            )}
                            {selectedConversation.listing.deliveryAvailable && (
                              <span className="px-2 py-1 rounded-full bg-ravenclaw/20 text-ravenclaw text-xs">
                                Delivery Available
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Schedule */}
                        <div className="p-4 rounded-lg bg-muted/30 border border-gold/20">
                          <h4 className="text-parchment font-medium mb-3 flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gold" />
                            Schedule Pickup/Delivery
                          </h4>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-parchment/60 text-sm block mb-1">Date</label>
                              <Input
                                type="date"
                                className="bg-input border-gold/30 text-parchment"
                              />
                            </div>
                            <div>
                              <label className="text-parchment/60 text-sm block mb-1">Time</label>
                              <Input
                                type="time"
                                className="bg-input border-gold/30 text-parchment"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Proceed to Payment */}
                        {selectedConversation.status === 'deal-agreed' && (
                          <a href={`/payment?listing=${selectedConversation.listing.id}`}>
                            <Button className="w-full bg-gold text-navy hover:bg-gold/90 gap-2">
                              <IndianRupee className="w-4 h-4" />
                              Proceed to Payment
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted/30 flex items-center justify-center">
                  <MessageSquare className="w-10 h-10 text-parchment/20" />
                </div>
                <h3 className="font-serif text-xl text-parchment mb-2">Select a Conversation</h3>
                <p className="text-parchment/60">Choose a thread to start messaging</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
