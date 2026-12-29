
import jwt from "jsonwebtoken";
import { User } from "./models.js";

export async function protect(req, res, next) {
    try {
        const token = (req.headers.authorization || "")
            .replace(/^Bearer\s+/, "");

        if (!token) {
            return res.status(401).json({
                message: "Please log in first"
            });
        }

        const data = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(data.id);

        if (!req.user) {
            return res.status(401).json({
                message: "Account not found"
            });
        }

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired login"
        });
    }
}
