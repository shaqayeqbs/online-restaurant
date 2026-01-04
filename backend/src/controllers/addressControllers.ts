import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { body, validationResult } from "express-validator";

const prisma = new PrismaClient();

interface AuthRequest extends Request {
  user?: any;
}

// @desc    Get user addresses
// @route   GET /api/addresses
// @access  Private
export const getUserAddresses = async (req: AuthRequest, res: Response) => {
  try {
    const addresses = await prisma.address.findMany({
      where: { userId: req.user.id },
    });
    res.json(addresses);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get address by ID
// @route   GET /api/addresses/:id
// @access  Private
export const getAddressById = async (req: AuthRequest, res: Response) => {
  try {
    const address = await prisma.address.findFirst({
      where: { id: parseInt(req.params.id), userId: req.user.id },
    });

    if (!address) {
      return res.status(404).json({ message: "Address not found" });
    }

    res.json(address);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Create address
// @route   POST /api/addresses
// @access  Private
export const createAddress = [
  body("street").notEmpty().withMessage("Street is required"),
  body("city").notEmpty().withMessage("City is required"),
  body("state").notEmpty().withMessage("State is required"),
  body("zipCode").notEmpty().withMessage("Zip code is required"),
  body("country").notEmpty().withMessage("Country is required"),
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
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
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  },
];

// @desc    Update address
// @route   PUT /api/addresses/:id
// @access  Private
export const updateAddress = [
  body("street").optional().notEmpty().withMessage("Street cannot be empty"),
  body("city").optional().notEmpty().withMessage("City cannot be empty"),
  body("state").optional().notEmpty().withMessage("State cannot be empty"),
  body("zipCode").optional().notEmpty().withMessage("Zip code cannot be empty"),
  body("country").optional().notEmpty().withMessage("Country cannot be empty"),
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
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
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  },
];

// @desc    Delete address
// @route   DELETE /api/addresses/:id
// @access  Private
export const deleteAddress = async (req: AuthRequest, res: Response) => {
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
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
