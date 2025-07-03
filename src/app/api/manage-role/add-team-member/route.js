import { NextResponse } from 'next/server';
import { Client, Databases, Account, ID, Permission, Role } from 'appwrite';

const DB = process.env.NEXT_PUBLIC_DATABASE_ID;
const COL = process.env.NEXT_PUBLIC_COLLECTION_ID_ADMINS;

export async function POST(request) {
  try {
    const { email, name, designation, description, link, img, role, password } = await request.json();
    
    // Initialize Appwrite client
    const client = new Client()
      .setEndpoint(process.env.NEXT_PUBLIC_ENDPOINT)
      .setProject(process.env.NEXT_PUBLIC_PROJECT_ID);
    
    const databases = new Databases(client);
    // const account = new Account(client);

    
    // Create Appwrite user account
    // const userAccount = await account.create(
      //   ID.unique(), 
      //   email,         // email
      //   password,      // **password**
      //   name     // name
      // );
      
      function generateUniqueUserId() {
      const timestamp = Date.now().toString(16); // Convert current timestamp to hexadecimal
      const random = Math.random().toString(16).substring(2, 10); // Generate random hexadecimal string
      return `${timestamp}${random}`.substring(0, 20); // Ensure the ID is 20 characters long
    }
    
    // Create admin document with server-side permissions
    await databases.createDocument(
      DB,
      COL,
      ID.unique(),
      {
        userId: generateUniqueUserId(),
        email,
        name,
        designation, 
        description, 
        link,
        img,
        role, 
        password,
        createdAt: new Date().toISOString()
      },
      [
        // Use Role.any() for client-side permissions
        Permission.read(Role.any()),
        Permission.update(Role.any())
      ]
    );
    
    return NextResponse.json({ success: true });
    
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
