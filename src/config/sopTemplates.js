const SOP_TEMPLATE = {
  greeting: {
    description: "Agent must greet the customer and introduce themselves",
    required: true,
    keywords: [
      "hello", "hi", "namaste", "good morning", "good afternoon",
      "vanakkam", "namaskar", "welcome", "my name is", "i am calling from",
      "main bol raha", "naan pesugiren", "this is", "speaking from"
    ],
  },
  customer_verification: {
    description: "Agent must verify customer identity",
    required: true,
    keywords: [
      "verify", "confirm", "your name", "date of birth", "account number",
      "aapka naam", "ungal peyar", "DOB", "pan number", "registered mobile",
      "reference number", "loan number", "customer id"
    ],
  },
  purpose_of_call: {
    description: "Agent must clearly state the reason for calling",
    required: true,
    keywords: [
      "calling regarding", "due amount", "outstanding", "payment due",
      "baaki rakam", "payment baaki", "payment pending", "EMI", "loan",
      "unpaid", "balance", "arrears", "dues", "amount pending"
    ],
  },
  payment_discussion: {
    description: "Agent must discuss payment options",
    required: true,
    keywords: [
      "payment", "pay", "EMI", "full payment", "partial payment",
      "online payment", "UPI", "NEFT", "bank transfer", "cheque",
      "settlement", "amount", "rupees", "rs", "₹"
    ],
  },
  resolution_commitment: {
    description: "Agent must get a commitment from the customer",
    required: true,
    keywords: [
      "promise to pay", "will pay", "commit", "by when", "date",
      "callback", "follow up", "when can you pay",
      "bhugtan karunga", "kattuven", "agree", "okay", "sure"
    ],
  },
  closing: {
    description: "Agent must close the call professionally",
    required: true,
    keywords: [
      "thank you", "thanks", "have a good day", "goodbye", "bye",
      "dhanyavaad", "nandri", "take care", "have a nice day"
    ],
  },
};

const PAYMENT_TYPES = {
  emi: {
    label: "EMI",
    keywords: [
      "EMI", "equated monthly", "monthly installment", "monthly payment",
      "maasik", "monthly kist", "kist", "installment"
    ],
  },
  full_payment: {
    label: "Full Payment",
    keywords: [
      "full payment", "complete payment", "total amount", "full amount",
      "poora payment", "full settle", "one-time payment", "lump sum"
    ],
  },
  partial_payment: {
    label: "Partial Payment",
    keywords: [
      "partial payment", "part payment", "some amount", "partial amount",
      "thoda", "kuch amount", "partial settle", "half payment"
    ],
  },
  down_payment: {
    label: "Down Payment",
    keywords: [
      "down payment", "advance payment", "initial payment", "upfront",
      "advance", "advance amount", "booking amount", "first payment"
    ],
  },
};

const REJECTION_CATEGORIES = {
  financial_hardship: {
    label: "Financial Hardship",
    keywords: [
      "no money", "paisa nahi", "jobless", "unemployed", "salary nahi mili",
      "financial problem", "broke", "can't afford", "financial crisis"
    ],
  },
  dispute: {
    label: "Dispute / Disagreement",
    keywords: [
      "wrong amount", "not my loan", "already paid", "dispute",
      "incorrect", "wrong", "mistake", "error", "fraud", "galat"
    ],
  },
  promise_to_pay_later: {
    label: "Promise to Pay Later",
    keywords: [
      "will pay later", "next month", "after salary", "next week",
      "give me time", "baad mein", "wait", "sometime later"
    ],
  },
  already_resolved: {
    label: "Already Resolved",
    keywords: [
      "already paid", "settled", "cleared", "paid off", "no dues",
      "paise de diye", "payment ho gayi", "cleared already"
    ],
  },
};

module.exports = { SOP_TEMPLATE, PAYMENT_TYPES, REJECTION_CATEGORIES };