
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,

    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,

    },

    motPass: {
      type: String,
      required: true,
      trim: true,

    },

    role: {
      type: String,
      enum: ["client", "technicien"],
      required: true,
    },

    disponible: {
      type: Boolean,
      default: false,
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
      },
      coordinates: {
        type: [Number],
        default: undefined,
      },
    },

    positionMajLe: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
