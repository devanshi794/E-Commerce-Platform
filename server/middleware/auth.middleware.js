import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {

    try {

        console.log("Authorization Header:", req.headers.authorization);

        const token = req.headers.authorization?.split(" ")[1];

        console.log("Token:", token);

        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Access Denied"
            });

        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("Decoded User:", decoded);

        req.user = decoded;

        next();

    }

    catch (error) {

        console.log(error);

        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });

    }

};

export default authMiddleware;