import User from '../models/user.js';
import { verifyRefreshToken, generateAccessToken, generateRefreshToken } from '../utils/token.js';

export const refreshToken = async (req, res) => {
    const { refreshToken: incomingToken } = req.body;
    if(!incomingToken) {
        return res.status(400).json({
            success: false,
            message: "No refresh token provided"
        });
    }
    
    try {
        const user = await User.findOne({ refreshToken: incomingToken });
        if(!user) {
            return res.status(403).json({
                success: false,
                message: "Invalid refresh token"
            });
        }

        // verify the incoming refresh token
        verifyRefreshToken(incomingToken);

        // generate new tokens
        const newAccessToken = generateAccessToken(user);
        const newRefreshToken = generateRefreshToken(user);

        user.refreshToken = newRefreshToken;
        await user.save();

        return res.status(200).json({
            success: true,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        });
    } catch (error) {
        console.error("Error refreshing token:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}