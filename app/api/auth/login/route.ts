import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/mongodb';
import User from '@/lib/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@healthecareer.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '@Abc123456';

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { email, password } = await req.json();

    // Auto-create/validate Admin logic
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      let admin = await User.findOne({ email: ADMIN_EMAIL });
      if (!admin) {
        const hashedAdminPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
        admin = new User({
          role: 'Admin',
          name: process.env.ADMIN_NAME || 'Super Admin',
          email: ADMIN_EMAIL,
          password: hashedAdminPassword,
          status: 'Active',
        });
        await admin.save();
      }
      
      const token = jwt.sign({ userId: admin._id?.toString(), role: admin.role }, JWT_SECRET, { expiresIn: '1d' });
      const response = NextResponse.json({ message: 'Login successful', role: admin.role });
      response.cookies.set('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', path: '/' });
      return response;
    }

    // Normal User Login
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    if (user.status !== 'Active') {
      return NextResponse.json({ message: `Your account is ${user.status}. Please contact support.` }, { status: 403 });
    }

    const isMatch = await bcrypt.compare(password, user.password || '');
    if (!isMatch) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const token = jwt.sign({ userId: user._id?.toString(), role: user.role }, JWT_SECRET, { expiresIn: '1d' });

    const response = NextResponse.json({ message: 'Login successful', role: user.role });
    response.cookies.set('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', path: '/' });
    
    return response;
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
