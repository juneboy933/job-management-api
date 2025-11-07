import User from '../models/user.js';
import { verifyAccessToken } from '../utils/token.js';

export const authenticateUser = async (req, res, next) => {
    const authheader = req.headers.authorization;
    if (!authheader || !authheader.startsWith('Bearer ')){
        return res.status(401).json({ message: 'Unauthorized' });
    }
    const token = authheader.split(' ')[1];
    try {
        const decoded = verifyAccessToken(token);
        const user = await User.findById(decoded.id);
        if(!user) {
            return res.status(401).json({
                message: 'User not found',
            });
        }
        req.user = user;
        next();
    } catch (error) {
        console.error('Authentication error:', error);
        return res.status(401).json({
            message: 'Invalid token',
        });
    }
}