import { useState } from "react";
import { Card } from "@/components/ui/display/Card";
import { Button } from "@/components/ui/form/Button";
import { Input } from "@/components/ui/form/Input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/form/Select";
import { EmptyState } from "@/components/ui/feedback/EmptyState";
import { Toast } from "@/components/ui/feedback/Toast";
import { Checkers, CheckCircle } from "lucide-react";

const plans = [
  {
    id: "basic",
    name: "Basic",
    price: "$29/month",
    features: [
      "Access to 100+ beginner courses",
      "Certificate of completion",
      "Email support",
      "Self-paced learning",
    ],
    isPopular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$49/month",
    features: [
      "Access to all courses (500+)",
      "Professional certificates",
      "Priority email support",
      "Downloadable resources",
      "Practice exams",
    ],
    isPopular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$99/month",
    features: [
      "Everything in Pro",
      "Team management dashboard",
      "Custom learning paths",
      "Dedicated account manager",
      "Advanced analytics & reporting",
    ],
    isPopular: false,
  },
];

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [paymentDetails, setPaymentDetails] = useState({
    cardholderName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    paymentMethod: "credit-card",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    setStep(2);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCompletePayment = () => {
    // Simple validation
    if (
      !paymentDetails.cardholderName.trim() ||
      !paymentDetails.cardNumber.trim() ||
      !paymentDetails.expiry.trim() ||
      !paymentDetails.cvv.trim()
    ) {
      Toast.error("Validation Error", "Please fill in all payment details");
      return;
    }

    // Simulate payment processing
    setIsProcessing(true);
    Toast.info(
      "Processing Payment",
      "Please wait while we process your payment",
    );

    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      Toast.success(
        "Payment Successful",
        "Your transaction was completed successfully",
      );
      setStep(3);
    }, 1500);
  };

  const handleGoToDashboard = () => {
    // In a real app, we would redirect to dashboard
    // For now, we'll just reset the checkout
    setStep(1);
    setSelectedPlan(null);
    setPaymentDetails({
      cardholderName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      paymentMethod: "credit-card",
    });
  };

  const planDetails = plans.find((p) => p.id === selectedPlan);

  return (
    <div className="min-h-screen bg-surface-subtle p-6">
      {/* Step Progress Indicator */}
      <div className="flex w-full items-center justify-between mb-8">
        <div className="flex items-center space-x-4 text-sm font-medium text-slate-600">
          <div className="flex items-center">
            <div
              className={`w-3 h-3 rounded-full ${step >= 1 ? "bg-primary" : "bg-surface-subtle"}`}
            ></div>
            <span>Plan</span>
          </div>
          <div className="w-px h-3 bg-surface-subtle mx-4"></div>
          <div className="flex items-center">
            <div
              className={`w-3 h-3 rounded-full ${step >= 2 ? "bg-primary" : "bg-surface-subtle"}`}
            ></div>
            <span>Payment</span>
          </div>
          <div className="w-px h-3 bg-surface-subtle mx-4"></div>
          <div className="flex items-center">
            <div
              className={`w-3 h-3 rounded-full ${step === 3 ? "bg-primary" : "bg-surface-subtle"}`}
            ></div>
            <span>Success</span>
          </div>
        </div>
      </div>

      {/* Step Content */}
      {step === 1 && (
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Choose Your Plan
          </h2>
          <p className="text-slate-600 max-w-2xl">
            Select the certification plan that best fits your learning goals and
            budget.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`cursor-pointer border-${plan.isPopular ? "primary" : "surface-subtle"} hover:border-primary transition-border ${
                  selectedPlan === plan.id
                    ? "border-primary ring-2 ring-primary"
                    : ""
                }`}
                onClick={() => handleSelectPlan(plan.id)}
              >
                <div className="flex flex-col items-start space-y-4">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-xl font-bold text-slate-900">
                      {plan.name}
                    </h3>
                    {plan.isPopular && (
                      <span className="px-2 py-0.5 bg-primary text-white text-xs rounded">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {plan.price}
                  </p>
                  <ul className="space-y-2 text-slate-600">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Checkers className="w-4 h-4 mt-0.5 text-status-success mr-2" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="primary" className="w-full mt-4">
                    Select Plan
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-8 md:grid-cols-[1fr_300px]">
          {/* Payment Form */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Payment Details
            </h2>
            <p className="text-slate-600">
              Securely enter your payment information to complete your purchase.
            </p>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Cardholder Name
                </label>
                <Input
                  type="text"
                  placeholder="Name as it appears on card"
                  value={paymentDetails.cardholderName}
                  onChange={(e) =>
                    setPaymentDetails({
                      ...paymentDetails,
                      cardholderName: e.target.value,
                    })
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Card Number
                </label>
                <Input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={paymentDetails.cardNumber}
                  onChange={(e) =>
                    setPaymentDetails({
                      ...paymentDetails,
                      cardNumber:
                        e.target.value
                          .replace(/\s/g, "")
                          .match(/.{1,4}/g)
                          ?.join(" ") || "",
                    })
                  }
                  className="w-full"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Expiry Date
                  </label>
                  <Input
                    type="text"
                    placeholder="MM/YY"
                    value={paymentDetails.expiry}
                    onChange={(e) =>
                      setPaymentDetails({
                        ...paymentDetails,
                        expiry: e.target.value,
                      })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    CVV
                  </label>
                  <Input
                    type="text"
                    placeholder="123"
                    value={paymentDetails.cvv}
                    onChange={(e) =>
                      setPaymentDetails({
                        ...paymentDetails,
                        cvv: e.target.value,
                      })
                    }
                    className="w-full"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Payment Method
                </label>
                <Select
                  value={paymentDetails.paymentMethod}
                  onValueChange={(value) =>
                    setPaymentDetails({
                      ...paymentDetails,
                      paymentMethod: value as string,
                    })
                  }
                  className="w-full"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit-card">Credit Card</SelectItem>
                    <SelectItem value="debit-card">Debit Card</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                variant="primary"
                onClick={handleCompletePayment}
                className="w-full"
                disabled={isProcessing}
                loading={isProcessing}
              >
                {isProcessing ? "Processing..." : "Complete Payment"}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-surface-elevated p-6 rounded-xl border border-surface-subtle">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Order Summary
            </h3>
            {planDetails && (
              <div className="space-y-4">
                <div className="flex justify-between text-slate-600">
                  <span>Selected Plan:</span>
                  <span>{planDetails.name}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Price:</span>
                  <span>{planDetails.price}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Total:</span>
                  <span className="font-bold text-primary">
                    {planDetails.price}
                  </span>
                </div>
              </div>
            )}
            <Button
              variant="ghost"
              onClick={handleBack}
              className="w-full mt-4"
            >
              Go Back to Plan Selection
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          <EmptyState
            icon={CheckCircle}
            className="w-20 h-20 text-status-success"
          >
            Payment Successful!
          </EmptyState>
          <h2 className="text-2xl font-bold text-slate-900">
            Payment Successful
          </h2>
          <p className="text-slate-600 max-w-md">
            Your journey begins now. Access your courses and start learning
            today.
          </p>
          <Button
            variant="primary"
            onClick={handleGoToDashboard}
            className="w-full max-w-xs"
          >
            Go to Dashboard
          </Button>
        </div>
      )}
    </div>
  );
}
