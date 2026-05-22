import Alert from "../models/Alert.js";


// CREATE ALERT

export const createAlert = async (req, res) => {
  try {
    const { message, location, severity } = req.body;

    const alert = await Alert.create({
      message,
      location,
      severity,
    });

    res.status(201).json(alert);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL ALERTS

export const getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find().sort({ createdAt: -1 });

    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE ALERT

export const deleteAlert = async (req, res) => {
  try {

    await Alert.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Alert deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};