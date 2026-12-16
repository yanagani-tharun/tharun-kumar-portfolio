"""Console-based ATM Transaction & Diagnostic Simulator in Python."""


class ATMConsoleSimulator:
    def __init__(self, pin: str = "1234", initial_balance: float = 5000.0) -> None:
        self.pin = pin
        self.balance = initial_balance
        self.transactions: list[str] = []

    def verify_pin(self, entered_pin: str) -> bool:
        return entered_pin == self.pin

    def deposit(self, amount: float) -> str:
        if amount <= 0:
            return "Deposit amount must be positive."
        self.balance += amount
        entry = f"Deposited Rs. {amount:.2f} | Balance: Rs. {self.balance:.2f}"
        self.transactions.append(entry)
        return entry

    def withdraw(self, amount: float) -> str:
        if amount <= 0:
            return "Withdrawal amount must be positive."
        if amount > self.balance:
            return "Insufficient balance."
        self.balance -= amount
        entry = f"Withdrew Rs. {amount:.2f} | Balance: Rs. {self.balance:.2f}"
        self.transactions.append(entry)
        return entry

    def run(self) -> None:
        entered = input("Enter 4-digit PIN (default 1234): ").strip()
        if not self.verify_pin(entered):
            print("Invalid PIN. Session terminated.")
            return

        while True:
            print("\n=== ATM Console Simulator (Python) ===")
            print("1. Check Balance\n2. Deposit\n3. Withdraw\n4. Mini Statement\n5. Exit")
            choice = input("Select option: ").strip()

            if choice == "1":
                print(f"Current Balance: Rs. {self.balance:.2f}")
            elif choice == "2":
                try:
                    amt = float(input("Enter deposit amount: "))
                    print(self.deposit(amt))
                except ValueError:
                    print("Please enter a valid number.")
            elif choice == "3":
                try:
                    amt = float(input("Enter withdrawal amount: "))
                    print(self.withdraw(amt))
                except ValueError:
                    print("Please enter a valid number.")
            elif choice == "4":
                if not self.transactions:
                    print("No transactions recorded yet.")
                else:
                    for item in self.transactions[-5:]:
                        print("-", item)
            elif choice == "5":
                print("Thank you for using ATM Simulator.")
                break
            else:
                print("Invalid option.")


if __name__ == "__main__":
    ATMConsoleSimulator().run()
