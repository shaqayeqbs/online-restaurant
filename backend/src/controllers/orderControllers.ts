import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { body, validationResult } from "express-validator";

const prisma = new PrismaClient();

interface AuthRequest extends Request {
  user?: any;
}

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
export const getUserOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: {
        address: true,
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const order = await prisma.order.findFirst({
      where: { id: parseInt(req.params.id), userId: req.user.id },
      include: {
        address: true,
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Create order
// @route   POST /api/orders
// @access  Private
export const createOrder = [
  body("addressId").isInt().withMessage("Valid address ID is required"),
  body("items")
    .isArray({ min: 1 })
    .withMessage("At least one item is required"),
  body("items.*.productId").isInt().withMessage("Valid product ID is required"),
  body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { addressId, items } = req.body;

    try {
      // Verify address belongs to user
      const address = await prisma.address.findFirst({
        where: { id: addressId, userId: req.user.id },
      });

      if (!address) {
        return res.status(400).json({ message: "Invalid address" });
      }

      // Calculate total and verify products
      let totalAmount = 0;
      const orderItems = [];

      for (const item of items) {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
          include: { variants: true },
        });

        if (!product || !product.inStock) {
          return res
            .status(400)
            .json({ message: `Product ${item.productId} not available` });
        }

        let price = product.price;
        let variant = null;

        if (item.variantId) {
          variant = await prisma.variant.findFirst({
            where: {
              id: item.variantId,
              productId: item.productId,
              available: true,
              stock: { gte: item.quantity },
            },
          });

          if (!variant) {
            return res.status(400).json({
              message: `Variant ${item.variantId} not available or insufficient stock`,
            });
          }
        } else {
          // Check product stock if no variant
          if (product.variants.length > 0) {
            return res.status(400).json({
              message: `Product ${item.productId} requires a variant selection`,
            });
          }
        }

        totalAmount += price * item.quantity;

        orderItems.push({
          productId: item.productId,
          variantId: item.variantId || null,
          quantity: item.quantity,
          price,
        });
      }

      // Create order
      const order = await prisma.order.create({
        data: {
          userId: req.user.id,
          addressId,
          totalAmount,
          items: {
            create: orderItems,
          },
        },
        include: {
          address: true,
          items: {
            include: {
              product: true,
              variant: true,
            },
          },
        },
      });

      res.status(201).json(order);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  },
];

// @desc    Update order status (admin only)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = [
  body("status")
    .isIn([
      "PENDING",
      "CONFIRMED",
      "PREPARING",
      "READY",
      "DELIVERED",
      "CANCELLED",
    ])
    .withMessage("Invalid status"),
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status } = req.body;

    try {
      const order = await prisma.order.findUnique({
        where: { id: parseInt(req.params.id) },
      });

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      const updatedOrder = await prisma.order.update({
        where: { id: parseInt(req.params.id) },
        data: { status },
        include: {
          address: true,
          items: {
            include: {
              product: true,
              variant: true,
            },
          },
        },
      });

      res.json(updatedOrder);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  },
];

// @desc    Get all orders (admin only)
// @route   GET /api/orders/admin/all
// @access  Private/Admin
export const getAllOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        address: true,
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
