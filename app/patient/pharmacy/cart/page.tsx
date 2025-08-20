"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  MapPin, 
  Truck, 
  Shield, 
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react"
import Link from "next/link"

export default function MedicationCartPage() {
  // Sample cart items - would come from global state or localStorage
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Paracetamol 500mg",
      dosage: "500mg tablets",
      pack: "Strip of 10 tablets",
      price: 12.99,
      quantity: 2,
      prescription: false,
      manufacturer: "PharmaCorp",
      image: "/placeholder.svg?height=80&width=80&text=Para"
    },
    {
      id: 2,
      name: "Amoxicillin 250mg",
      dosage: "250mg capsules", 
      pack: "Strip of 10 capsules",
      price: 24.99,
      quantity: 1,
      prescription: true,
      manufacturer: "MediPharm",
      image: "/placeholder.svg?height=80&width=80&text=Amox"
    },
    {
      id: 3,
      name: "Vitamin D3 1000 IU",
      dosage: "1000 IU tablets",
      pack: "Bottle of 60 tablets", 
      price: 18.99,
      quantity: 1,
      prescription: false,
      manufacturer: "HealthPlus",
      image: "/placeholder.svg?height=80&width=80&text=VitD"
    }
  ])

  const [deliveryAddress, setDeliveryAddress] = useState({
    name: "John Doe",
    phone: "+1234567890",
    address: "123 Main St, Apt 4B",
    city: "New York",
    state: "NY",
    zipCode: "10001"
  })

  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [promoCode, setPromoCode] = useState("")
  const [isPromoApplied, setIsPromoApplied] = useState(false)

  // Update item quantity
  const updateQuantity = (id: number, change: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id 
        ? { ...item, quantity: Math.max(1, item.quantity + change) }
        : item
    ))
  }

  // Remove item from cart
  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const deliveryFee = subtotal > 50 ? 0 : 4.99
  const discount = isPromoApplied ? subtotal * 0.1 : 0
  const total = subtotal + deliveryFee - discount

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "health10") {
      setIsPromoApplied(true)
    }
  }

  const handleCheckout = () => {
    // Handle checkout process
    console.log("Processing checkout...", { cartItems, deliveryAddress, paymentMethod, total })
    alert("Order placed successfully! You will receive a confirmation email shortly.")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/pharmacy" className="mr-4">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Your Cart</h1>
            <Badge className="ml-3 bg-green-100 text-green-800">
              {cartItems.length} items
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {cartItems.length === 0 ? (
          // Empty cart
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <CreditCard className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some medications to get started</p>
            <Link href="/pharmacy">
              <Button className="bg-green-600 hover:bg-green-700">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Cart Items</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.dosage}</p>
                          <p className="text-xs text-gray-500">{item.pack}</p>
                          <p className="text-xs text-gray-500">by {item.manufacturer}</p>
                          
                          {item.prescription && (
                            <Badge className="mt-1 bg-red-100 text-red-800 text-xs">
                              Prescription Required
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center space-x-3">
                          {/* Quantity Controls */}
                          <div className="flex items-center border rounded-lg">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="font-semibold text-green-600">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-500">
                              ${item.price.toFixed(2)} each
                            </p>
                          </div>

                          {/* Remove Button */}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Delivery Information */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Delivery Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={deliveryAddress.name}
                        onChange={(e) => setDeliveryAddress(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={deliveryAddress.phone}
                        onChange={(e) => setDeliveryAddress(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={deliveryAddress.address}
                      onChange={(e) => setDeliveryAddress(prev => ({ ...prev, address: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={deliveryAddress.city}
                        onChange={(e) => setDeliveryAddress(prev => ({ ...prev, city: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={deliveryAddress.state}
                        onChange={(e) => setDeliveryAddress(prev => ({ ...prev, state: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input
                        id="zipCode"
                        value={deliveryAddress.zipCode}
                        onChange={(e) => setDeliveryAddress(prev => ({ ...prev, zipCode: e.target.value }))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary & Checkout */}
            <div>
              {/* Promo Code */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <Label htmlFor="promoCode" className="text-sm font-medium">Promo Code</Label>
                  <div className="flex mt-2 space-x-2">
                    <Input
                      id="promoCode"
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      disabled={isPromoApplied}
                    />
                    <Button
                      variant="outline"
                      onClick={handleApplyPromo}
                      disabled={isPromoApplied || !promoCode}
                    >
                      {isPromoApplied ? <CheckCircle className="h-4 w-4" /> : "Apply"}
                    </Button>
                  </div>
                  {isPromoApplied && (
                    <p className="text-sm text-green-600 mt-2 flex items-center">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      10% discount applied!
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className={deliveryFee === 0 ? "text-green-600" : ""}>
                      {deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>

                  {isPromoApplied && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount (HEALTH10)</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>

                  {deliveryFee > 0 && (
                    <p className="text-sm text-gray-600">
                      Add ${(50 - subtotal).toFixed(2)} more for free delivery
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="credit-card">Credit Card</SelectItem>
                      <SelectItem value="debit-card">Debit Card</SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                      <SelectItem value="apple-pay">Apple Pay</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Delivery Features */}
              <Card className="mb-6">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center text-sm">
                    <Truck className="h-4 w-4 text-green-600 mr-2" />
                    <span>Free delivery on orders over $50</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Shield className="h-4 w-4 text-blue-600 mr-2" />
                    <span>100% authentic medicines</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 text-orange-600 mr-2" />
                    <span>Same day delivery in metro cities</span>
                  </div>
                </CardContent>
              </Card>

              {/* Prescription Alert */}
              {cartItems.some(item => item.prescription) && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">Prescription Required</p>
                      <p className="text-sm text-yellow-700">
                        Please upload your prescription or contact your doctor to complete this order.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Checkout Button */}
              <Button
                className="w-full bg-green-600 hover:bg-green-700 py-3"
                onClick={handleCheckout}
              >
                <CreditCard className="h-5 w-5 mr-2" />
                Place Order - ${total.toFixed(2)}
              </Button>

              <p className="text-xs text-gray-500 text-center mt-3">
                By placing this order, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
