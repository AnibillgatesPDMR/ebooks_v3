// app/api/acs_users/route.js

import { NextResponse } from 'next/server';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from '@/lib/services/userService';

/**
 * GET Method: Fetches all users using the service layer.
 */
export async function GET() {
  try {
    const users = await getUsers();
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * POST Method: Creates a new user using the service layer.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const newUser = await createUser(body);
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * PUT Method: Updates a user using the service layer.
 */
export async function PUT(request) {
  try {
    const body = await request.json();
    const { users_pid, ...updateData } = body;
    const updatedUser = await updateUser(users_pid, updateData);
    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update user', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * DELETE Method: Deletes a user using the service layer.
 */
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('id');
    await deleteUser(userId);
    return NextResponse.json({ message: `User with ID ${userId} deleted successfully` }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete user', details: error.message },
      { status: 500 }
    );
  }
}
