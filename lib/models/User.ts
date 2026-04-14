import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  role: 'Admin' | 'Recruiter' | 'Physician';
  name: string;
  email: string;
  password?: string;
  phoneNumber?: string;
  description?: string;
  experience?: string;
  profession?: string;
  status: 'Active' | 'Temporarily Banned' | 'Deleted';
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema<IUser> = new Schema(
  {
    role: {
      type: String,
      enum: ['Admin', 'Recruiter', 'Physician'],
      required: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false },
    phoneNumber: { type: String },
    description: { type: String },
    experience: { type: String },
    profession: { type: String },
    status: {
      type: String,
      enum: ['Active', 'Temporarily Banned', 'Deleted'],
      default: 'Active',
    },
  },
  { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
