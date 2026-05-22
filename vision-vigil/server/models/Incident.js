import mongoose from "mongoose";

const incidentSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
      },

      description: {
        type: String,
        required: true,
      },

      location: {
        type: String,
        required: true,
      },

      severity: {
        type: String,
        enum: [
          "Low",
          "Medium",
          "High",
        ],
        default: "Low",
      },

      category: {
        type: String,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "Incident",
  incidentSchema
);