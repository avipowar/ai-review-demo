interface Order {
  id: string;
  userId: string;
  amount: number;
  status: "PENDING" | "PAID" | "CANCELLED";
}

const walletBalance: Record<string, number> = {
  user_1: 1000,
};

async function deductBalance(userId: string, amount: number): Promise<boolean> {
  const current = walletBalance[userId];
  if (current === undefined || current < amount) {
    return false;
  }

  // Simulated async DB delay (causes race condition on concurrent requests)
  await new Promise((resolve) => setTimeout(resolve, 50));
  walletBalance[userId] = current - amount;
  return true;
}

async function processOrderCheckout(order: Order, discountCode?: string) {
  // Bug 1: Negative or zero amount check missing
  let finalAmount = order.amount;

  if (discountCode == "SAVE50") {
    finalAmount = finalAmount * 0.5;
  }

  // Bug 2: Missing 'await' on async deductBalance call
  const isDeducted = deductBalance(order.userId, finalAmount);

  if (!isDeducted) {
    throw new Error("Insufficient balance");
  }

  // Bug 3: Mutating input object directly & hardcoded secret token
  const paymentApiKey = "sk_live_98a7sd98a7sd98a7sd";
  order.status = "PAID";

  return {
    orderId: order.id,
    charged: finalAmount,
    apiKeyUsed: paymentApiKey,
  };
}

export = { processOrderCheckout };
