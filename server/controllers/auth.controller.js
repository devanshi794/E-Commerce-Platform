import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// ================= Register =================

export const register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });

        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: "User already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({

            name,
            email,
            password: hashedPassword

        });

        res.status(201).json({

            success: true,
            message: "Registration Successful",
            user

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Login =================

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success: false,
                message: "Email and Password are required"

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        if (user.isBlocked) {

            return res.status(403).json({

                success: false,
                message: "Your account has been blocked"

            });

        }

        const checkPassword = await bcrypt.compare(password, user.password);

        if (!checkPassword) {

            return res.status(400).json({

                success: false,
                message: "Invalid Password"

            });

        }

        const token = jwt.sign(

            {

                id: user._id,
                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );

        res.status(200).json({

            success: true,
            message: "Login Successful",
            token,
            user

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get Profile =================

export const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        res.status(200).json({

            success: true,
            user

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Update Profile =================

export const updateProfile = async (req, res) => {

    try {

        const { name } = req.body;

        const user = await User.findByIdAndUpdate(

            req.user.id,

            {

                name

            },

            {

                new: true

            }

        ).select("-password");

        res.status(200).json({

            success: true,
            message: "Profile Updated Successfully",
            user

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Change Password =================

export const changePassword = async (req, res) => {

    try {

        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {

            return res.status(400).json({

                success: false,
                message: "All fields are required"

            });

        }

        const user = await User.findById(req.user.id);

        const checkPassword = await bcrypt.compare(oldPassword, user.password);

        if (!checkPassword) {

            return res.status(400).json({

                success: false,
                message: "Old Password is Incorrect"

            });

        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({

            success: true,
            message: "Password Changed Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};// ================= Logout =================

export const logout = async (req, res) => {

    try {

        res.status(200).json({

            success: true,
            message: "Logout Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Forgot Password =================

export const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        if (!email) {

            return res.status(400).json({

                success: false,
                message: "Email is required"

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        res.status(200).json({

            success: true,
            message: "Forgot Password API Working"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Reset Password =================

export const resetPassword = async (req, res) => {

    try {

        const { email, newPassword } = req.body;

        if (!email || !newPassword) {

            return res.status(400).json({

                success: false,
                message: "All fields are required"

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({

            success: true,
            message: "Password Reset Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Refresh Token =================

export const refreshToken = async (req, res) => {

    try {

        res.status(200).json({

            success: true,
            message: "Refresh Token API"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};