const jwt = require('jsonwebtoken')

const authenticate = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ message: "Access denied. No token provided." });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        console.log("Decoded Token:", decoded)
        req.user = decoded;
        if (!req.user.id) {
            return res.status(400).json({ message: 'Invalid token structure. User ID missing.' });
        }
        next();
    }
    catch (error) {
        return res.status(401).json({ message: 'Invalid token.' });
    }
}

const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. You are not an admin.' });
    }
    next();
}

// const isUser = (req, res, next) => {
//     if (req.user.role !== 'user') {
//         return res.status(403).json({ message: 'Access denied. You are not a User.' });
//     }
//     next();
// };


const isUser = (req, res, next) => {
    const today = new Date().getDay(); // 0 = Sunday, 6 = Saturday
    // const today = 0;


    // ⛔ Block weekend access for user role
    if ((today === 0 || today === 6) && req.user.role === 'user') {
        return res.status(403).json({
            message: "Weekend access denied. Please try on a weekday.",
            errorCode: "WEEKEND_BLOCKED"
        });
    }

    // ✅ Allow access if it's not weekend or role isn't 'user'
    if (req.user.role !== 'user') {
        return res.status(403).json({ message: 'Access denied. You are not a User.' });
    }

    next();
};

module.exports = { authenticate, isAdmin, isUser }