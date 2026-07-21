import mongoose from 'mongoose';

const petSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    species: {
      type: String,
      required: true,
      trim: true,
    },
    breed: {
      type: String,
      trim: true,
      default: '',
    },
    age: {
      type: Number,
      min: 0,
      default: 0,
    },
    status: {
      type: String,
      enum: ['available', 'adopted'],
      default: 'available',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const PetModel = mongoose.model('Pet', petSchema);
