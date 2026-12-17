import { Types } from "mongoose";
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Application from '@/lib/models/Application';
import Job from '@/lib/models/Job';
import { getAuthUser } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const authUser = await getAuthUser();
    if (!authUser) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const mode = searchParams.get('mode');

    if (authUser.role === 'Physician') {
      const apps = await Application.find({ physicianId: new Types.ObjectId(authUser.userId) })
        .populate('jobId')
        .sort({ createdAt: -1 });
      return NextResponse.json({ applications: apps });
    }

    if (authUser.role === 'Recruiter') {
      // Find all jobs owned by recruiter
      const jobs = await Job.find({ recruiterId: new Types.ObjectId(authUser.userId) }).select('_id');
      const jobIds = jobs.map((j) => j._id);

      const apps = await Application.find({ jobId: { $in: jobIds } })
        .populate('jobId')
        .populate('physicianId', 'name email phoneNumber profession experience')
        .sort({ createdAt: -1 });
      
      return NextResponse.json({ applications: apps });
    }

    return NextResponse.json({ applications: [] });
  } catch (error) {
    console.error('Applications GET Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const authUser = await getAuthUser();

    if (!authUser || authUser.role !== 'Physician') {
      return NextResponse.json({ message: 'Only Physicians can apply for jobs' }, { status: 403 });
    }

    const { jobId } = await req.json();

    const job = await Job.findById(jobId);
    if (!job || job.status !== 'Approved/Active') {
      return NextResponse.json({ message: 'Job not found or not active' }, { status: 404 });
    }

    // Check if duplicate
    const existing = await Application.findOne({ jobId: new Types.ObjectId(jobId), physicianId: new Types.ObjectId(authUser.userId) });
    if (existing) {
      return NextResponse.json({ message: 'You have already applied' }, { status: 400 });
    }

    const application = new Application({
      jobId,
      physicianId: new Types.ObjectId(authUser.userId),
      status: 'Pending',
    });

    await application.save();

    return NextResponse.json({ message: 'Application submitted successfully', application }, { status: 201 });
  } catch (error) {
    console.error('Applications POST Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectToDatabase();
    const authUser = await getAuthUser();
    
    // Both Recruiters and Physicians can update the status depending on meaning, 
    // but Recruiters mainly accept/reject applications, and Physicians might withdraw(delete).
    if (!authUser || (authUser.role !== 'Recruiter' && authUser.role !== 'Physician')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const { applicationId, status } = await req.json();
    const app = await Application.findById(applicationId).populate('jobId');

    if (!app) {
      return NextResponse.json({ message: 'Application not found' }, { status: 404 });
    }

    // Recruiter accepts/rejects
    if (authUser.role === 'Recruiter') {
      if (!['Accepted', 'Rejected'].includes(status)) {
        return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
      }

       // @ts-ignore
      if (app.jobId.recruiterId.toString() !== authUser.userId) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
      }

      app.status = status;
      await app.save();

      // If accepted, close the job
      if (status === 'Accepted') {
        const job = await Job.findById(app.jobId._id);
        if (job) {
          job.status = 'Closed';
          await job.save();
        }
      }
      return NextResponse.json({ message: `Application ${status.toLowerCase()} successfully`, application: app });
    }

    // Physician withdrawing/deleting
    if (authUser.role === 'Physician' && status === 'Deleted') {
      if (app.physicianId.toString() !== authUser.userId) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
      }
      await Application.findByIdAndDelete(applicationId);
      return NextResponse.json({ message: 'Application withdrawn successfully' });
    }

    return NextResponse.json({ message: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Applications PATCH Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
