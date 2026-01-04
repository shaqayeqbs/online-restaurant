"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAddress = exports.updateAddress = exports.createAddress = exports.getAddressById = exports.getUserAddresses = void 0;
const client_1 = require("@prisma/client");
const express_validator_1 = require("express-validator");
const prisma = new client_1.PrismaClient();
// @desc    Get user addresses
// @route   GET /api/addresses
// @access  Private
const getUserAddresses = async (req, res) => {
    try {
        const addresses = await prisma.address.findMany({
            where: { userId: req.user.id },
        });
        res.json(addresses);
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
exports.getUserAddresses = getUserAddresses;
// @desc    Get address by ID
// @route   GET /api/addresses/:id
// @access  Private
const getAddressById = async (req, res) => {
    try {
        const address = await prisma.address.findFirst({
            where: { id: parseInt(req.params.id), userId: req.user.id },
        });
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }
        res.json(address);
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
exports.getAddressById = getAddressById;
// @desc    Create address
// @route   POST /api/addresses
// @access  Private
exports.createAddress = [
    (0, express_validator_1.body)("street").notEmpty().withMessage("Street is required"),
    (0, express_validator_1.body)("city").notEmpty().withMessage("City is required"),
    (0, express_validator_1.body)("state").notEmpty().withMessage("State is required"),
    (0, express_validator_1.body)("zipCode").notEmpty().withMessage("Zip code is required"),
    (0, express_validator_1.body)("country").notEmpty().withMessage("Country is required"),
    async (req, res) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { street, city, state, zipCode, country, isDefault } = req.body;
        try {
            // If setting as default, unset other defaults
            if (isDefault) {
                await prisma.address.updateMany({
                    where: { userId: req.user.id },
                    data: { isDefault: false },
                });
            }
            const address = await prisma.address.create({
                data: {
                    userId: req.user.id,
                    street,
                    city,
                    state,
                    zipCode,
                    country,
                    isDefault: isDefault || false,
                },
            });
            res.status(201).json(address);
        }
        catch (error) {
            res.status(500).json({ message: "Server error" });
        }
    },
];
// @desc    Update address
// @route   PUT /api/addresses/:id
// @access  Private
exports.updateAddress = [
    (0, express_validator_1.body)("street").optional().notEmpty().withMessage("Street cannot be empty"),
    (0, express_validator_1.body)("city").optional().notEmpty().withMessage("City cannot be empty"),
    (0, express_validator_1.body)("state").optional().notEmpty().withMessage("State cannot be empty"),
    (0, express_validator_1.body)("zipCode").optional().notEmpty().withMessage("Zip code cannot be empty"),
    (0, express_validator_1.body)("country").optional().notEmpty().withMessage("Country cannot be empty"),
    async (req, res) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { street, city, state, zipCode, country, isDefault } = req.body;
        try {
            const address = await prisma.address.findFirst({
                where: { id: parseInt(req.params.id), userId: req.user.id },
            });
            if (!address) {
                return res.status(404).json({ message: "Address not found" });
            }
            // If setting as default, unset other defaults
            if (isDefault) {
                await prisma.address.updateMany({
                    where: { userId: req.user.id },
                    data: { isDefault: false },
                });
            }
            const updatedAddress = await prisma.address.update({
                where: { id: parseInt(req.params.id) },
                data: { street, city, state, zipCode, country, isDefault },
            });
            res.json(updatedAddress);
        }
        catch (error) {
            res.status(500).json({ message: "Server error" });
        }
    },
];
// @desc    Delete address
// @route   DELETE /api/addresses/:id
// @access  Private
const deleteAddress = async (req, res) => {
    try {
        const address = await prisma.address.findFirst({
            where: { id: parseInt(req.params.id), userId: req.user.id },
        });
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }
        await prisma.address.delete({
            where: { id: parseInt(req.params.id) },
        });
        res.json({ message: "Address removed" });
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
exports.deleteAddress = deleteAddress;
