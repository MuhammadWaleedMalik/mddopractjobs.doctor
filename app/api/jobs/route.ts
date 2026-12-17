import { Types } from "mongoose";
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Job from '@/lib/models/Job';
import { getAuthUser } from '@/lib/auth';

// GET all public approved jobs, or all jobs related to the current recruiter
export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const recruiterOnly = searchParams.get('recruiterOnly');

    const authUser = await getAuthUser();

    if (recruiterOnly === 'true') {
      if (!authUser || authUser.role !== 'Recruiter') {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
      }
      const jobs = await Job.find({ recruiterId: new Types.ObjectId(authUser.userId) }).sort({ createdAt: -1 });
      return NextResponse.json({ jobs });
    }

    // Public jobs API
    const jobs = await Job.find({ status: 'Approved/Active' })
      .populate('recruiterId', 'companyName')
      .sort({ createdAt: -1 });
      
    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('Job GET Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST new job
export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const authUser = await getAuthUser();

    if (!authUser || authUser.role !== 'Recruiter') {
      return NextResponse.json({ message: 'Only Recruiters can post jobs' }, { status: 403 });
    }

    const body = await req.json();
    const { jobName, description, workingHours, salaryDescription, companyName, experienceRequired } = body;

    const newJob = new Job({
      jobName,
      description,
      workingHours,
      salaryDescription,
      companyName,
      experienceRequired,
      recruiterId: new Types.ObjectId(authUser.userId),
      status: 'Pending Approval', // Default
    });

    await newJob.save();

    return NextResponse.json({ message: 'Job posted successfully and is pending approval', job: newJob }, { status: 201 });
  } catch (error) {
    console.error('Job POST Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
