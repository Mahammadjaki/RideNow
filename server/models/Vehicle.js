const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['car', 'bike'],
      required: true,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
    },
    pricePerDay: {
      type: Number,
      required: true,
    },
    fuelType: {
      type: String,
      enum: ['petrol', 'diesel', 'electric', 'hybrid'],
    },
    transmission: {
      type: String,
      enum: ['manual', 'automatic'],
    },
    availability: {
      type: Boolean,
      default: true,
    },
    images: [
      {
        type: String, // store image URLs (Cloudinary, S3, etc.)
      },
    ],
    description: {
      type: String,
      trim: true,
    },
    location: {
      city: String,
      state: String,
    },
    bookings: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking',
      },
    ],
  },
  { timestamps: true }
);

const Vehicle = mongoose.model('Vehicle', vehicleSchema);

export default Vehicle;
