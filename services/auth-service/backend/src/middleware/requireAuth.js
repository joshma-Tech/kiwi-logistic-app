// 1. Import jsonwebtoken
const jwt = require('jsonwebtoken');

// 2. Define named middleware with 3 parameters: (req, res, next)
function requireAuth(req, res, next) {
    // 3. Read lowercase authorization header & guard against missing OR missing 'Bearer ' prefix
    const authHeader = req.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    // 4. Split on a SPACE ' ' (NOT empty '') to grab index [1]
    const token = authHeader.split(' ')[1];

    // 5. Verify inside try/catch (jwt.verify THROWS if fake or expired!)
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    next();
}

// 6. Export requireAuth as default function
module.exports = requireAuth;