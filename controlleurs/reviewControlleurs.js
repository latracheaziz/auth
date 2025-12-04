const Review = require("../modeles/Review");

// ----------------------
// CREATE REVIEW
// ----------------------
exports.createReview = async (req, res) => {
  try {
    const { product, rating, comment } = req.body;

    if (!product || !rating) {
      return res.status(400).json({ message: "Product et rating obligatoires" });
    }

    const review = await Review.create({
      user: req.user.id,   
      product,
      rating,
      comment
    });

    res.status(201).json({ message: "Avis créé", review });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "username email")       
      .populate("product", "name price");       
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getReviewsByProduct = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "username email")
      .populate("product", "name price");

    res.json(reviews);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) return res.status(404).json({ message: "Avis introuvable" });
    if (review.user.toString() !== req.user.id) return res.status(403).json({ message: "Pas autorisé" });

    const { rating, comment } = req.body;

    if (rating) review.rating = rating;
    if (comment) review.comment = comment;

    await review.save();

    res.json({ message: "Avis mis à jour", review });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) return res.status(404).json({ message: "Avis introuvable" });
    if (review.user.toString() !== req.user.id) return res.status(403).json({ message: "Pas autorisé" });

    await review.remove();

    res.json({ message: "Avis supprimé" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
