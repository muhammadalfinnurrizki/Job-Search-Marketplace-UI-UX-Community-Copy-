import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { CheckCircle, Shield, CreditCard, Download, ArrowRight, Lock, Calendar, DollarSign, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

export function PaymentPage() {
  const [paymentStep, setPaymentStep] = useState<'details' | 'payment' | 'success'>('details');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [paymentType, setPaymentType] = useState<'full' | 'dp'>('dp');

  const projectDetails = {
    title: "E-commerce Website Redesign",
    freelancer: "Sarah Anderson",
    freelancerAvatar: "https://images.unsplash.com/photo-1602465750834-d43bfa8bbb6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmcmVlbGFuY2VyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU4NDczOTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amount: 15000000,
    serviceFee: 750000,
    total: 15750000,
    deadline: "December 15, 2024",
    milestones: [
      { name: "Initial Design", amount: 6000000, status: "completed" },
      { name: "Revision Round", amount: 4500000, status: "completed" },
      { name: "Final Delivery", amount: 4500000, status: "pending" }
    ]
  };

  const handlePayment = () => {
    setPaymentStep('payment');
    setTimeout(() => {
      setPaymentStep('success');
    }, 2000);
  };

  const renderPaymentDetails = () => (
    <div className="space-y-6">
      {/* Project Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Secure Escrow Payment
          </CardTitle>
          <CardDescription>
            Your payment is protected until the project is completed
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={projectDetails.freelancerAvatar} />
              <AvatarFallback>SA</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-medium">{projectDetails.title}</h3>
              <p className="text-sm text-muted-foreground">
                Freelancer: {projectDetails.freelancer}
              </p>
            </div>
            <Badge variant="outline" className="text-green-600 border-green-200">
              <CheckCircle className="w-3 h-3 mr-1" />
              Verified
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Milestone Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Milestones</CardTitle>
          <CardDescription>
            Track progress and milestone payments
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {projectDetails.milestones.map((milestone, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  milestone.status === 'completed' 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-orange-100 text-orange-600'
                }`}>
                  {milestone.status === 'completed' ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <Calendar className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <p className="font-medium">{milestone.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Rp {milestone.amount.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
              <Badge variant={milestone.status === 'completed' ? 'default' : 'secondary'}>
                {milestone.status === 'completed' ? 'Paid' : 'Pending'}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Payment Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Payment Type Selection */}
          <div className="space-y-3">
            <Label>Tipe Pembayaran</Label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={paymentType === 'dp' ? 'default' : 'outline'}
                onClick={() => setPaymentType('dp')}
                className="h-auto p-4 flex-col"
              >
                <DollarSign className="w-5 h-5 mb-2" />
                <span className="font-medium">DP 50%</span>
                <span className="text-xs text-muted-foreground">Bayar Rp {(projectDetails.amount * 0.5).toLocaleString('id-ID')}</span>
              </Button>
              <Button
                variant={paymentType === 'full' ? 'default' : 'outline'}
                onClick={() => setPaymentType('full')}
                className="h-auto p-4 flex-col"
              >
                <CheckCircle className="w-5 h-5 mb-2" />
                <span className="font-medium">Full Payment</span>
                <span className="text-xs text-muted-foreground">Bayar Rp {projectDetails.total.toLocaleString('id-ID')}</span>
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Project Amount</span>
              <span>Rp {projectDetails.amount.toLocaleString('id-ID')}</span>
            </div>
            {paymentType === 'dp' && (
              <div className="flex justify-between text-blue-600">
                <span>DP Payment (50%)</span>
                <span>Rp {(projectDetails.amount * 0.5).toLocaleString('id-ID')}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Service Fee (5%)</span>
              <span>Rp {projectDetails.serviceFee.toLocaleString('id-ID')}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-medium">
              <span>Total Bayar Sekarang</span>
              <span>Rp {paymentType === 'dp' ? (projectDetails.amount * 0.5 + projectDetails.serviceFee).toLocaleString('id-ID') : projectDetails.total.toLocaleString('id-ID')}</span>
            </div>
            {paymentType === 'dp' && (
              <div className="flex justify-between text-sm text-orange-600">
                <span>Sisa Pembayaran</span>
                <span>Rp {(projectDetails.amount * 0.5).toLocaleString('id-ID')}</span>
              </div>
            )}
          </div>
          
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-blue-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900">Escrow Protection</p>
                <p className="text-blue-700">
                  Your payment is held securely until project completion
                </p>
              </div>
            </div>
          </div>

          <Button 
            onClick={() => setPaymentStep('payment')} 
            className="w-full bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            Proceed to Payment
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderPaymentForm = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Payment Method
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label>Select Payment Method</Label>
            <Select value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
              <SelectTrigger>
                <SelectValue placeholder="Choose payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="credit-card">Credit Card</SelectItem>
                <SelectItem value="debit-card">Debit Card</SelectItem>
                <SelectItem value="paypal">PayPal</SelectItem>
                <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedPaymentMethod === 'credit-card' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="card-number">Card Number</Label>
                  <Input
                    id="card-number"
                    placeholder="1234 5678 9012 3456"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="card-name">Cardholder Name</Label>
                  <Input
                    id="card-name"
                    placeholder="John Doe"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    className="font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <Lock className="w-4 h-4 text-green-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-green-900">Secure Payment</p>
                <p className="text-green-700">
                  Your payment information is encrypted and secure
                </p>
              </div>
            </div>
          </div>

          <Button 
            onClick={handlePayment}
            className="w-full bg-green-600 hover:bg-green-700"
            size="lg"
            disabled={!selectedPaymentMethod}
          >
            <Lock className="w-4 h-4 mr-2" />
            Pay Rp {projectDetails.total.toLocaleString('id-ID')} Securely
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderSuccessPage = () => (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="space-y-6"
    >
      <Card className="text-center border-green-200">
        <CardContent className="p-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-6"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-green-900 mb-2">
              Payment Successful! 🎉
            </h2>
            <p className="text-green-700 mb-6">
              Your payment of Rp {projectDetails.total.toLocaleString('id-ID')} has been processed successfully
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-green-50 p-4 rounded-lg mb-6"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Funds in Escrow</span>
            </div>
            <p className="text-sm text-green-700">
              Your payment is safely held until project completion
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-3"
          >
            <Button className="w-full bg-green-600 hover:bg-green-700">
              <Download className="w-4 h-4 mr-2" />
              Download Invoice
            </Button>
            <Button variant="outline" className="w-full">
              View Project Details
            </Button>
          </motion.div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-blue-600">1</span>
            </div>
            <div>
              <p className="font-medium">Project Kickoff</p>
              <p className="text-sm text-muted-foreground">
                Sarah will contact you within 24 hours to start the project
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-orange-600">2</span>
            </div>
            <div>
              <p className="font-medium">Track Progress</p>
              <p className="text-sm text-muted-foreground">
                Monitor project milestones in your dashboard
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-green-600">3</span>
            </div>
            <div>
              <p className="font-medium">Final Delivery</p>
              <p className="text-sm text-muted-foreground">
                Review and approve the completed work
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {paymentStep === 'success' ? 'Payment Complete' : 'Secure Payment'}
          </h1>
          <p className="text-muted-foreground">
            {paymentStep === 'success' 
              ? 'Your project payment has been processed successfully'
              : 'Complete your payment to start the project'
            }
          </p>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {paymentStep === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {renderPaymentDetails()}
            </motion.div>
          )}
          
          {paymentStep === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {renderPaymentForm()}
            </motion.div>
          )}
          
          {paymentStep === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {renderSuccessPage()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}