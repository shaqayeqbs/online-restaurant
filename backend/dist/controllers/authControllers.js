"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.updateUserProfile = exports.getUserProfile = exports.loginUser = exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = __importDefault(require("crypto"));
const client_1 = require("@prisma/client");
const express_validator_1 = require("express-validator");
const prisma = new client_1.PrismaClient();
// Configure nodemailer (for development - logs to console)
const transporter = {
    sendMail: async (mailOptions) => {
        console.log("📧 EMAIL WOULD BE SENT:");
        console.log("To:", mailOptions.to);
        console.log("Subject:", mailOptions.subject);
        console.log("Reset URL:", mailOptions.html.match(/href="([^"]*)"/)[1]);
        console.log("---");
        return { messageId: "dev-mode-" + Date.now() };
    },
};
// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.registerUser = [
    (0, express_validator_1.body)("name").notEmpty().withMessage("Name is required"),
    (0, express_validator_1.body)("email").isEmail().withMessage("Please provide a valid email"),
    (0, express_validator_1.body)("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
    async (req, res) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { name, email, password } = req.body;
        try {
            const userExists = await prisma.user.findUnique({ where: { email } });
            if (userExists) {
                return res.status(400).json({ message: "User already exists" });
            }
            const salt = await bcryptjs_1.default.genSalt(10);
            const hashedPassword = await bcryptjs_1.default.hash(password, salt);
            const user = await prisma.user.create({
                data: {
                    name,
                    email,
                    password: hashedPassword,
                },
            });
            const token = jsonwebtoken_1.default.sign({ id: user.id }, process.env.JWT_SECRET, {
                expiresIn: "30d",
            });
            res.status(201).json({
                id: user.id,
                name: user.name,
                email: user.email,
                token,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Server error" });
        }
    },
];
// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = [
    (0, express_validator_1.body)("email").isEmail().withMessage("Please provide a valid email"),
    (0, express_validator_1.body)("password").exists().withMessage("Password is required"),
    async (req, res) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { email, password } = req.body;
        try {
            const user = await prisma.user.findUnique({ where: { email } });
            if (!user) {
                return res.status(401).json({ message: "Invalid email or password" });
            }
            const isMatch = await bcryptjs_1.default.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: "Invalid email or password" });
            }
            const token = jsonwebtoken_1.default.sign({ id: user.id }, process.env.JWT_SECRET, {
                expiresIn: "30d",
            });
            res.json({
                id: user.id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                token,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Server error" });
        }
    },
];
// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                name: true,
                email: true,
                isAdmin: true,
                createdAt: true,
            },
        });
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
exports.getUserProfile = getUserProfile;
// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateUserProfile = [
    (0, express_validator_1.body)("name").optional().notEmpty().withMessage("Name cannot be empty"),
    (0, express_validator_1.body)("email")
        .optional()
        .isEmail()
        .withMessage("Please provide a valid email"),
    async (req, res) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { name, email } = req.body;
        try {
            const user = await prisma.user.update({
                where: { id: req.user.id },
                data: { name, email },
                select: { id: true, name: true, email: true, isAdmin: true },
            });
            res.json(user);
        }
        catch (error) {
            res.status(500).json({ message: "Server error" });
        }
    },
];
// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = [
    (0, express_validator_1.body)("email").isEmail().withMessage("Please provide a valid email"),
    async (req, res) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { email } = req.body;
        try {
            const user = await prisma.user.findUnique({ where: { email } });
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            // Generate reset token
            const resetToken = crypto_1.default.randomBytes(32).toString("hex");
            const resetTokenExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
            await prisma.user.update({
                where: { id: user.id },
                data: { resetToken, resetTokenExpiry },
            });
            // Send email (development mode - logs to console)
            const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;
            const mailOptions = {
                from: "noreply@restaurant.com",
                to: email,
                subject: "Password Reset",
                html: `
          <h2>Password Reset Request</h2>
          <p>You requested a password reset for your account.</p>
          <p>Click the link below to reset your password:</p>
          <a href="${resetUrl}">Reset Password</a>
          <p>This link will expire in 10 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
        `,
            };
            await transporter.sendMail(mailOptions);
            res.json({
                message: "Password reset initiated",
                resetToken: resetToken, // Include token in response for development
                resetUrl: resetUrl,
                note: "In production, this token would be sent via email",
            });
        }
        catch (error) {
            console.error("Email sending error:", error);
            res.status(500).json({
                message: "Failed to send email",
                error: process.env.NODE_ENV === "development" ? error.message : undefined,
            });
        }
    },
];
// @desc    Reset password
// @route   POST /api/auth/reset-password
// @access  Public
exports.resetPassword = [
    (0, express_validator_1.body)("token").notEmpty().withMessage("Token is required"),
    (0, express_validator_1.body)("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
    async (req, res) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { token, password } = req.body;
        try {
            const user = await prisma.user.findFirst({
                where: {
                    resetToken: token,
                    resetTokenExpiry: { gt: new Date() },
                },
            });
            if (!user) {
                return res.status(400).json({ message: "Invalid or expired token" });
            }
            const salt = await bcryptjs_1.default.genSalt(10);
            const hashedPassword = await bcryptjs_1.default.hash(password, salt);
            await prisma.user.update({
                where: { id: user.id },
                data: {
                    password: hashedPassword,
                    resetToken: null,
                    resetTokenExpiry: null,
                },
            });
            res.json({ message: "Password reset successful" });
        }
        catch (error) {
            res.status(500).json({ message: "Server error" });
        }
    },
];
