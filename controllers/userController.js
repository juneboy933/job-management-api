import User from "../models/user.js"

// View all users - Admin only
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        return res.status(200).json({
            success: true,
            message: 'Users retrieved successfully',
            count: users.length,
            data: users,
        });
    } catch (error) {
        console.error('Error retrieving users:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}