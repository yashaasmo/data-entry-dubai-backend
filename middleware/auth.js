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

const isAdmin = (req,res,next)=>{
    if(req.user.role!=='admin'){
        return res.status(403).json({ message: 'Access denied. You are not an admin.' });
    }
    next();
}
module.exports = { authenticate, isAdmin }