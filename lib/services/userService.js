// lib/services/userService.js

import prisma from '@/lib/prisma';

// A function to get all users
export async function getUsers() {
  try {
    return await prisma.acs_users.findMany();
  } catch (error) {
    console.error('Service Error: Failed to fetch users', error);
    // You can re-throw the error or handle it here
    throw new Error('Failed to fetch users');
  }
}

// A function to create a new user
export async function createUser(userData) {
  try {
    // In a real app, you would add password hashing and validation here
    return await prisma.acs_users.create({
      data: userData,
    });
  } catch (error) {
    console.error('Service Error: Failed to create user', error);
    throw new Error('Failed to create user');
  }
}

// A function to update an existing user
export async function updateUser(userId, userData) {
  try {
    return await prisma.acs_users.update({
      where: { users_pid: Number(userId) },
      data: userData,
    });
  } catch (error) {
    console.error('Service Error: Failed to update user', error);
    throw new Error('Failed to update user');
  }
}

// A function to delete a user
export async function deleteUser(userId) {
  try {
    return await prisma.acs_users.delete({
      where: { users_pid: Number(userId) },
    });
  } catch (error) {
    console.error('Service Error: Failed to delete user', error);
    throw new Error('Failed to delete user');
  }
}
