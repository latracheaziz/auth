const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    promo: { type: Number },
    quantity: { type: Number, default: 0 },
    images: { type: [String], default: [] },
    perfect: { type: [String], default: [] },
    category: { type: String },
    release: { type: Date },
    brand: { type: String },
    model: { type: String },
    support: { type: String },
    wararanty: { type: String },
    accesssibility: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
