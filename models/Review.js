import { Schema, models, model } from 'mongoose';

const ReviewSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  movie: { type: Schema.Types.ObjectId, ref: 'Movie', required: true, index: true },
  rating: { type: Number, min: 1, max: 10, required: true },
  body: { type: String }
}, { timestamps: true });

ReviewSchema.index({ user: 1, movie: 1 }, { unique: true });

export default models.Review || model("Review", ReviewSchema);
