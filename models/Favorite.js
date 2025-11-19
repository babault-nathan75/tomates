import { Schema, models, model } from 'mongoose';

const FavoriteSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  movie: { type: Schema.Types.ObjectId, ref: 'Movie', required: true, index: true }
}, { timestamps: true });
FavoriteSchema.index({ user: 1, movie: 1 }, { unique: true });



export default models.Favorite || model("Favorite", FavoriteSchema);