import mongoose from "mongoose";

const Schema = mongoose.Schema;

const transactionSchema = new Schema(
  {
    amount: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isSucessful: {
      type: Boolean,
      default: true,
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },
    category: {
      type: String,
      enum: [
        "food",
        "transport",
        "shopping",
        "bills",
        "entertainment",
        "salary",
        "bonus",
        "reimbursement",
        "investment",
        "gift",
        "rent",
      ],
      default: "others",
    },
    balaceAfter: {
      type: Number,
    },
    reference: {
      type: String,
      default: () => "TXN-" + Date.now(),
    },
    paymentMethod: {
      type: String,
      enum: ["card", "bank transfer", "mobile money", "cash"],
      required: true,
      default: "bank transfer",
    },
    currency: {
      type: String,
      enum: ["NGN", "$", "€", "£"],
      default: "NGN",
    },
  },
  { timestamps: true },
);

const trans = mongoose.model("Transaction", transactionSchema);

export default trans;
