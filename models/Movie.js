
import mongoose from "mongoose";
import { Schema, models, model } from "mongoose";




const MoviesSchema = new Schema({
  tmdbId: { type: Number, unique: true, sparse: true },
  title: { type: String, required: true, index: true },
  overview: String,
  posterPath: String,
  releaseDate: String,
  genre: [String],
  directors: [String],

}, { timestamps: true });

export default models.Movie || model("Movie", MoviesSchema);