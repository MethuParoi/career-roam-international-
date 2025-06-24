import { databases, storage, ID, Role, Query } from './appwrite';

const DB = process.env.NEXT_PUBLIC_DATABASE_ID;
const COL = process.env.NEXT_PUBLIC_COLLECTION_ID_COURSES;
const BUCKET = process.env.NEXT_PUBLIC_BUCKET_ID;

// Create new course
// export async function createCourse(courseData) {
//   try {
//     const courseDoc = await databases.createDocument(
//       DB,
//       COL,
//       ID.unique(),
//       {
//         title: courseData.title,
//         course_type: courseData.course_type,
//         short_description: courseData.short_description,
//         instructor_name: courseData.instructor_name,
//         content_link: courseData.content_link || '',
//         key_features: courseData.key_features,
//         eligibility: courseData.eligibility,
//         learnings: courseData.learnings,
//         student_enrolled: 0,
//         rating: 0.0,
//         course_content: courseData.course_content,
//         instructor_info: courseData.instructor_info || '',
//         instructor_image: courseData.instructor_image || '',
//         slug: generateSlug(courseData.title),
//         createdAt: new Date().toISOString(),
//         updatedAt: new Date().toISOString()
//       },
//       [
//         Permission.read(Role.any()),
//         Permission.update(Role.any())
//       ]
//     );
    
//     return { success: true, course: courseDoc };
//   } catch (error) {
//     console.error('Error creating course:', error);
//     throw new Error(`Failed to create course: ${error.message}`);
//   }
// }

// Update course
export async function updateCourse(courseId, courseData) {
  try {
    if (!courseId) {
      throw new Error('Course ID is required for update operation');
    }

    const updatePayload = {};
    
    if (courseData.title && courseData.title.trim() !== '') {
      updatePayload.title = courseData.title.trim();
      updatePayload.slug = generateSlug(courseData.title.trim());
    }
    
    if (courseData.course_type !== undefined) {
      updatePayload.course_type = courseData.course_type;
    }
    
    if (courseData.short_description !== undefined) {
      updatePayload.short_description = courseData.short_description.trim();
    }
    
    if (courseData.instructor_name !== undefined) {
      updatePayload.instructor_name = courseData.instructor_name.trim();
    }
    
    if (courseData.content_link !== undefined) {
      updatePayload.content_link = courseData.content_link.trim();
    }
    
    if (courseData.key_features !== undefined) {
      updatePayload.key_features = courseData.key_features;
    }
    
    if (courseData.eligibility !== undefined) {
      updatePayload.eligibility = courseData.eligibility;
    }
    
    if (courseData.learnings !== undefined) {
      updatePayload.learnings = courseData.learnings;
    }
    
    if (courseData.course_content !== undefined) {
      updatePayload.course_content = courseData.course_content;
    }
    
    if (courseData.instructor_info !== undefined) {
      updatePayload.instructor_info = courseData.instructor_info;
    }
    
    if (courseData.instructor_image !== undefined) {
      updatePayload.instructor_image = courseData.instructor_image;
    }
    
    if (courseData.student_enrolled !== undefined) {
      updatePayload.student_enrolled = courseData.student_enrolled;
    }
    
    if (courseData.rating !== undefined) {
      updatePayload.rating = courseData.rating;
    }
    
    updatePayload.updatedAt = new Date().toISOString();

    if (Object.keys(updatePayload).length === 0) {
      throw new Error('No valid data provided for update');
    }
    
    const response = await databases.updateDocument(
      DB,
      COL,
      courseId,
      updatePayload
    );
    
    return response;
    
  } catch (error) {
    console.error('Error updating course:', error);
    throw new Error(`Failed to update course: ${error.message || 'Unknown error occurred'}`);
  }
}

// Delete course
export async function deleteCourse(courseId) {
  try {
    if (!courseId) {
      throw new Error('Course ID is required for delete operation');
    }
    
    // Get the course to check if it has an associated instructor image
    const course = await databases.getDocument(DB, COL, courseId);
    
    // Delete associated instructor image if exists
    if (course.instructor_image && BUCKET) {
      try {
        const url = new URL(course.instructor_image);
        const fileId = url.pathname.split('/files/')[1].split('/view')[0];
        await storage.deleteFile(BUCKET, fileId);
      } catch (imageError) {
        console.warn('Instructor image deletion failed or already removed:', imageError);
      }
    }
    
    // Delete the course document
    await databases.deleteDocument(DB, COL, courseId);
    
    return { success: true, deletedCourse: course };
    
  } catch (error) {
    console.error('Error deleting course:', error);
    throw new Error(`Failed to delete course: ${error.message || 'Unknown error occurred'}`);
  }
}

// Fetch all courses
export async function fetchAllCourses() {
  try {
    const response = await databases.listDocuments(
      DB,
      COL,
      [
        Query.orderDesc('createdAt'),
        Query.limit(100)
      ]
    );
    
    return response.documents;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw new Error('Failed to fetch courses');
  }
}

// Fetch course by ID
export async function getCourseById(courseId) {
  try {
    const response = await databases.getDocument(DB, COL, courseId);
    return response;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw new Error('Course not found');
  }
}

// Generate slug from title
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
