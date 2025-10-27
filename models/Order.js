import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
    }
  ],
  total: { type: Number, required: true },
  status: { type: String, enum: ["en attente", "expédiée", "livrée", "annulée"], default: "en attente" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Order", orderSchema);
