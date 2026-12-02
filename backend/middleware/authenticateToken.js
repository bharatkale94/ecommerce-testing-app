
const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    // If a Bearer header is supplied, validate it.
    if (authHeader) {
        const [scheme, token] = authHeader.split(' ');

        if (scheme !== 'Bearer' || !token) {
            return res.status(401).json({
                message: 'Invalid Authorization header'
            });
        }

        try {
            const decoded = jwt.verify(
                token,
                process.env.SESSION_SECRET
            );

req.user = {
    customer_id: decoded.customer_id,
    email: decoded.email,
    role: decoded.role
};

            return next();
        } catch (error) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }
    }

    // Preserve existing session-based website authentication.
    if (req.session && req.session.customer) {
        req.user = {
            customer_id: req.session.customer.customer_id,
            email: req.session.customer.email
        };

        return next();
    }

    return res.status(401).json({
        message: 'Authentication required'
    });
}

module.exports = authenticateToken;
