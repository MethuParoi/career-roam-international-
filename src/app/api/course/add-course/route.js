import { NextResponse } from 'next/server';
import { Client, Databases, Storage, ID, Permission, Role } from 'appwrite';

const DB = process.env.NEXT_PUBLIC_DATABASE_ID;
const COL = process.env.NEXT_PUBLIC_COLLECTION_ID_COURSES;     

export async function POST(request) {
  try {
    const courseData = await request.json();

    const client = new Client()
        .setEndpoint(process.env.NEXT_PUBLIC_ENDPOINT)      
        .setProject(process.env.NEXT_PUBLIC_PROJECT_ID);     
        // .setKey(process.env.APPWRITE_API_KEY); 

    const databases = new Databases(client);
// const storage   = new Storage(client);
    

    // Create course document with full server-side permissions
    const courseDoc = await databases.createDocument(
      DB,
      COL,
      ID.unique(),
      {
        title:            courseData.title,
        course_type:      courseData.course_type,
        short_description:courseData.short_description,
        instructor_name:  courseData.instructor_name,
        content_link:     courseData.content_link || '',
        key_features:     courseData.key_features,
        eligibility:      courseData.eligibility,
        learnings:        courseData.learnings,
        student_enrolled: 50,
        rating:           4.0,
        course_content:   courseData.course_content,
        instructor_info:  courseData.instructor_info || '',
        instructor_image: courseData.instructor_image || '',
        slug:             courseData.slug,
        // createdAt:        new Date().toISOString(),
        // updatedAt:        new Date().toISOString()
      },
      [
        Permission.read(Role.any()),
        Permission.update(Role.any()),
        Permission.delete(Role.any())
      ]
    );

    return NextResponse.json({ success: true, course: courseDoc });
  } catch (error) {
    console.error('API Error creating course:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
