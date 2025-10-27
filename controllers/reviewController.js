import Review from "../models/Review.js";

// GET /api/reviews?productId=...
export const getReviews = async (req, res) => {
  try {
    const { productId } = req.query;
    const filter = productId ? { productId } : {};
    const reviews = await Review.find(filter).populate("clientId", "name");
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/reviews
export const createReview = async (req, res) => {
  try {
    const review = await Review.create({ ...req.body, clientId: req.user.id });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/reviews/:id
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Avis non trouvé" });

    // Vérifier si c'est l'auteur ou admin
    if (review.clientId.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Non autorisé" });
    }

    await review.remove();
    res.json({ message: "Avis supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
