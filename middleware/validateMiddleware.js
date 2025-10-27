import Joi from "joi";

// Middleware pour valider le corps de la requête
export const validateBody = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return res.status(400).json({ message: "Validation échouée", errors: messages });
    }
    next();
  };
};
