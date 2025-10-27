import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Vérifie si l'utilisateur est connecté
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      return res.status(401).json({ message: "Token invalide, accès refusé" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Aucun token fourni, accès refusé" });
  }
};

// Vérifie le rôle de l'utilisateur
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Rôle non autorisé" });
    }
    next();
  };
};
