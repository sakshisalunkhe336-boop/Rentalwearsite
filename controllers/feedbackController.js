const Feedback = require('../models/feedback');

exports.addFeedback = async (req, res) => {
    try {
        const { name, dressName, rating, comment } = req.body;
        const newFeedback = new Feedback({ name, dressName, rating, comment });
        await newFeedback.save();
        res.status(201).json({ message: 'Feedback saved!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getFeedbacks = async (req, res) => {
    try {
        const list = await Feedback.find().sort({ createdAt: -1 });
        res.json(list);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};