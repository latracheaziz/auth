const express = require("express");
const router = express.Router();
const auth = require("../middleware/verifyToken"); // middleware JWT

const {
  createReview,
  getReviews,
  getReviewsByProduct,
  updateReview,
  deleteReview
} = require("../controlleurs/reviewControlleurs");

// CRUD Reviews
router.post("/", auth, createReview);
router.get("/", getReviews);
router.get("/product/:productId", getReviewsByProduct);
router.put("/:id", auth, updateReview);
router.delete("/:id", auth, deleteReview);

module.exports = router;
