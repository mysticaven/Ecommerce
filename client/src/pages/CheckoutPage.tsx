import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Check, CreditCard, MapPin, User } from "lucide-react";
import { useForm } from "react-hook-form";

interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>();

  const onSubmit = (data: CheckoutForm) => {
    toast({
      title: "Order placed successfully!",
      description: "Thank you for your purchase. You'll receive a confirmation email shortly.",
    });
    clearCart();
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="font-heading font-bold text-2xl mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">
            Add some products to your cart before proceeding to checkout.
          </p>
          <Link href="/">
            <Button data-testid="button-continue-shopping">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const steps = [
    { number: 1, title: "Shipping", icon: MapPin },
    { number: 2, title: "Payment", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {steps.map((step, idx) => (
              <div key={step.number} className="flex items-center">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      currentStep >= step.number
                        ? "bg-primary border-primary text-primary-foreground"
                        : "border-gray-300 text-gray-400"
                    }`}
                    data-testid={`step-indicator-${step.number}`}
                  >
                    {currentStep > step.number ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`hidden sm:inline font-medium ${
                      currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
                    }`}
                    data-testid={`text-step-${step.number}`}
                  >
                    {step.title}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div
                    className={`w-16 h-0.5 mx-4 ${
                      currentStep > step.number ? "bg-primary" : "bg-gray-300"
                    }`}
                    data-testid={`step-connector-${idx}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Shipping Information */}
              {currentStep === 1 && (
                <div className="bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-white/20 dark:border-gray-700/30 rounded-lg p-6">
                  <h2 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Shipping Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        {...register("name", { required: "Name is required" })}
                        className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                        data-testid="input-name"
                      />
                      {errors.name && (
                        <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          {...register("email", { required: "Email is required" })}
                          className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                          data-testid="input-email"
                        />
                        {errors.email && (
                          <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          {...register("phone", { required: "Phone is required" })}
                          className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                          data-testid="input-phone"
                        />
                        {errors.phone && (
                          <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address">Shipping Address</Label>
                      <Textarea
                        id="address"
                        {...register("address", { required: "Address is required" })}
                        className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                        rows={3}
                        data-testid="input-address"
                      />
                      {errors.address && (
                        <p className="text-destructive text-sm mt-1">{errors.address.message}</p>
                      )}
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="mt-6 w-full"
                    data-testid="button-next"
                  >
                    Continue to Payment
                  </Button>
                </div>
              )}

              {/* Payment Information */}
              {currentStep === 2 && (
                <div className="bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-white/20 dark:border-gray-700/30 rounded-lg p-6">
                  <h2 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        {...register("cardNumber", { required: "Card number is required" })}
                        className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                        data-testid="input-card-number"
                      />
                      {errors.cardNumber && (
                        <p className="text-destructive text-sm mt-1">{errors.cardNumber.message}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="cardExpiry">Expiry Date</Label>
                        <Input
                          id="cardExpiry"
                          placeholder="MM/YY"
                          {...register("cardExpiry", { required: "Expiry date is required" })}
                          className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                          data-testid="input-card-expiry"
                        />
                        {errors.cardExpiry && (
                          <p className="text-destructive text-sm mt-1">{errors.cardExpiry.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="cardCvc">CVC</Label>
                        <Input
                          id="cardCvc"
                          placeholder="123"
                          {...register("cardCvc", { required: "CVC is required" })}
                          className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                          data-testid="input-card-cvc"
                        />
                        {errors.cardCvc && (
                          <p className="text-destructive text-sm mt-1">{errors.cardCvc.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                      className="flex-1"
                      data-testid="button-back"
                    >
                      Back
                    </Button>
                    <Button type="submit" className="flex-1" data-testid="button-place-order">
                      Place Order
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-white/20 dark:border-gray-700/30 rounded-lg p-6 sticky top-24">
              <h2 className="font-heading font-bold text-xl mb-4">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="text-sm font-medium line-clamp-1">{item.productName}</h3>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-sm font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/20 dark:border-gray-700/30 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/20 dark:border-gray-700/30">
                  <span>Total</span>
                  <span data-testid="text-order-total">${cartTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
