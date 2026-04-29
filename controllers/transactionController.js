import Transaction from "../models/Transaction.js";

export const addTransaction = async (req, res) => {
    try {
        const { type, description, amount } = req.body;

        const transaction = await Transaction.create({
            userId: req.user.id,
            type,
            description,
            amount,
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTransactions = async (req, res) => {
    try {
        const {
            type,
            sort,
            minAmount,
            maxAmount,
            startDate,
            endDate,
            page = 1,
            limit = 5,
        } = req.query;

        let query = { userId: req.user.id };

        if (type && type !== "All") {
            query.type = type;
        }

        if (minAmount || maxAmount) {
            query.amount = {};
            if (minAmount) query.amount.$gte = Number(minAmount);
            if (maxAmount) query.amount.$lte = Number(maxAmount);
        }

        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate);
            if (endDate) query.createdAt.$lte = new Date(endDate);
        }

        let sortOption = {};

        if (sort === "amount") sortOption.amount = -1;
        else if (sort === "date") sortOption.createdAt = -1;
        else if (sort === "type") sortOption.type = 1;
        else sortOption.createdAt = -1;

        const total = await Transaction.countDocuments(query);

        const transactions = await Transaction.find(query)
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        res.status(200).json({
            transactions,
            totalPages: Math.ceil(total / limit),
            currentPage: Number(page),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};