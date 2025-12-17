export const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    
    // If user is not set by authMiddleware
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // If user's role is not allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next(); // ✔ OK
  };
};
