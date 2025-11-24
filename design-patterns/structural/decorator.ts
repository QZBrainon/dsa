interface Notifier {
  send(message: string): string;
}

class EmailNotifier implements Notifier {
  send(message: string): string {
    return `Email: ${message}`;
  }
}

abstract class NotifierDecorator implements Notifier {
  protected notifier: Notifier;

  constructor(notifier: Notifier) {
    this.notifier = notifier;
  }

  send(message: string): string {
    return this.notifier.send(message);
  }
}

class SMSNotifier extends NotifierDecorator {
  send(message: string): string {
    return `${this.notifier.send(message)}, SMS: ${message}`;
  }
}

class HTMLFormatter extends NotifierDecorator {
  send(message: string): string {
    return `<html>${this.notifier.send(message)}</html>`;
  }
}

// Usage
let notifier: Notifier = new EmailNotifier();
let n = new SMSNotifier(notifier);
let m = new HTMLFormatter(notifier);
console.log(m.send("Hello!"));
// Output: <html>Email: Hello!, SMS: Hello!</html>
