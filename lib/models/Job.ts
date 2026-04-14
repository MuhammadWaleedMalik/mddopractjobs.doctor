import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IJob extends Document {
  jobName: string;
  description: string;
  workingHours: string;
  salaryDescription: string;
  companyName: string;
  experienceRequired: string;
  recruiterId: mongoose.Schema.Types.ObjectId;
  status: 'Pending Approval' | 'Approved/Active' | 'Closed';
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema: Schema<IJob> = new Schema(
  {
    jobName: { type: String, required: true },
    description: { type: String, required: true },
    workingHours: { type: String, required: true },
    salaryDescription: { type: String, required: true },
    companyName: { type: String, required: true },
    experienceRequired: { type: String, required: true },
    recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['Pending Approval', 'Approved/Active', 'Closed'],
      default: 'Pending Approval',
    },
  },
  { timestamps: true }
);

const Job: Model<IJob> = mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);

export default Job;
