interface IPaymentProcessor {
  processPayment(amount: number, recipient: string): void;
}

class LegacyPaymentSystem {
  makeTransaction(recipient: string, amountInCents: number): void {
    console.log(`Legacy: Processing ${amountInCents} cents for ${recipient}`);
  }
}

class LegacyPaymentAdapter implements IPaymentProcessor {
  private legacySystem: LegacyPaymentSystem;

  constructor(legacySystem: LegacyPaymentSystem) {
    this.legacySystem = legacySystem;
  }

  processPayment(amount: number, recipient: string): void {
    // Translate the amount (dollars to cents) and call the legacy method
    const amountInCents = amount * 100;
    this.legacySystem.makeTransaction(recipient, amountInCents);
  }
}

// Modern payment processor (for comparison)
class ModernPaymentProcessor implements IPaymentProcessor {
  processPayment(amount: number, recipient: string): void {
    console.log(`Modern: Processing $${amount} for ${recipient}`);
  }
}

// Client code
function processOrder(
  processor: IPaymentProcessor,
  amount: number,
  recipient: string
) {
  processor.processPayment(amount, recipient);
}

// Usage
const modernProcessor = new ModernPaymentProcessor();
const legacySystem = new LegacyPaymentSystem();
const legacyAdapter = new LegacyPaymentAdapter(legacySystem);

processOrder(modernProcessor, 50, "Alice");

processOrder(legacyAdapter, 50, "Bob");
