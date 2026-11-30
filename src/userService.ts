// Sample service for AI Code Review testing

const API_SECRET_KEY = "sk_live_987654321_dummy_secret";

interface User {
  id: string;
  email: string;
  balance: number;
}

async function transferFunds(
  senderId: string,
  receiverId: string,
  amount: number,
) {
  // 1. Missing validation for negative or zero amount
  const response = await fetch(`https://api.example.com/users/${senderId}`);
  const sender: User = await response.json();

  // 2. Missing check if response.ok is false or sender is null
  if (sender.balance < amount) {
    return { success: false, message: "Insufficient funds" };
  }

  // 3. No try/catch around network call & floating point arithmetic issue
  const updatedBalance = sender.balance - amount;

  await fetch(`https://api.example.com/transfer`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: senderId,
      to: receiverId,
      amount,
      newBalance: updatedBalance,
    }),
  });

  // 4. Unused variable
  const debugTimestamp = Date.now();

  return { success: true, newBalance: updatedBalance };
}
