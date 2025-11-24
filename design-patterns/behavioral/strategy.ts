type Payment = "PIX" | "Stripe";

interface PaymentProcessor {
  pay(): void;
}

class StripePaymentProcessor implements PaymentProcessor {
  pay(): void {
    console.log("Paying with Stripe"); // simulate Stripe logic
  }
}

class PixPaymentProcessor implements PaymentProcessor {
  pay(): void {
    console.log("Paying with PIX"); // Simulate PIX logic
  }
}

let paymentProcessor: PaymentProcessor;

function clientCode(paymentType: Payment) {
  switch (paymentType) {
    case "PIX":
      paymentProcessor = new PixPaymentProcessor();
      break;

    case "Stripe":
      paymentProcessor = new StripePaymentProcessor();
      break;
  }
}
