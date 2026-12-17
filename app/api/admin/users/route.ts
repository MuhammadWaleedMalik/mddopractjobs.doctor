import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/lib/models/User';
import { getAuthUser } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const authUser = await getAuthUser();

    if (!authUser || authUser.role !== 'Admin') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const users = await User.find({ role: { $ne: 'Admin' } })
      .select('-password')
      .sort({ createdAt: -1 });

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Admin Users GET Error:', error);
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

    const { userId, status } = await req.json();

    if (!['Active', 'Temporarily Banned', 'Deleted'].includes(status)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
    }

    if (status === 'Deleted') {
      await User.findByIdAndDelete(userId);
      return NextResponse.json({ message: 'User deleted successfully' });
    }

    const user = await User.findByIdAndUpdate(userId, { status }, { new: true }).select('-password');
    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ message: `User status updated to ${status}`, user });
  } catch (error) {
    console.error('Admin Users PATCH Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
