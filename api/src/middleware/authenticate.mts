import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
  const token = req.cookies?.login;
  if (!token) {
    return res.status(401).json({ message: "Ej inloggad" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "secret") as {
      id: string;
      username: string;
      email: string;
    };

    (req as any).user = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Ogiltig token" });
  }
};
