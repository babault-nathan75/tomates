import { Schema, models, model } from 'mongoose';

const UserSchema = new Schema({
    //username: { type: String, required: true},
    email: {type: String, required: true, unique: true, index: true },
    password: {type: String, required: true},
    role: { type: String, enum: ['user','admin'], default: 'user', index: true }
}, { timestamps: true });

module.exports = models.User || model('User', UserSchema);