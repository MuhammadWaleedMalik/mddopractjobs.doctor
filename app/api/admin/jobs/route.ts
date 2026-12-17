import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Job from '@/lib/models/Job';
import { getAuthUser } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const authUser = await getAuthUser();

    if (!authUser || authUser.role !== 'Admin') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    let query = {};
    if (status) {
      query = { status };
    }

    const jobs = await Job.find(query)
      .populate('recruiterId', 'name email companyName')
      .sort({ createdAt: -1 });

    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('Admin Jobs GET Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectToDatabase();
    const authUser = await getAuthUser();

    if (!authUser || authUser.role !== 'Admin') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const { jobId, status } = await req.json();

    if (!['Approved/Active', 'Closed', 'Deleted'].includes(status)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
    }

    if (status === 'Deleted') {
      await Job.findByIdAndDelete(jobId);
      return NextResponse.json({ message: 'Job deleted successfully' });
    }

    const job = await Job.findByIdAndUpdate(jobId, { status }, { new: true });
    if (!job) {
      return NextResponse.json({ message: 'Job not found' }, { status: 404 });
    }

    return NextResponse.json({ message: `Job ${status.toLowerCase()} successfully`, job });
  } catch (error) {
    console.error('Admin Jobs PATCH Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
