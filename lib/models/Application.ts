import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IApplication extends Document {
  jobId: mongoose.Schema.Types.ObjectId;
  physicianId: mongoose.Schema.Types.ObjectId;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Deleted';
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema: Schema<IApplication> = new Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    physicianId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected', 'Deleted'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

const Application: Model<IApplication> = mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema);

export default Application;
