// Under the hood at appwrite collection is named as scholarship, but in the UI it is named as opportunities
import { databases, storage, Query } from './appwrite';


export async function fetchOpportunities(limit = 500, opportunities) {
  try {
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_SCHOLARSHIP;
    
    const res = await databases.listDocuments(databaseId, collectionId, [
      Query.limit(Math.min(limit, 500)),
      Query.equal('opportunities', opportunities)
     
    ]);
    
    
    console.log(`Fetched ${res.documents.length} scholarship from database`);
    return res.documents;
    
  } catch (error) {
    console.error('Error fetching Scholarship:', error);
    return;
  }
}

//For admin dashboard
// This function fetches all opportunities of a specific type (e.g., scholarship, job)
export async function fetchAllOpportunities(limit = 500) {
  try {
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_SCHOLARSHIP;
    
    const res = await databases.listDocuments(databaseId, collectionId, [
      Query.limit(Math.min(limit, 500))     
    ]);
    
    
    console.log(`Fetched ${res.documents.length} scholarship from database`);
    return res.documents;
    
  } catch (error) {
    console.error('Error fetching Scholarship:', error);
    return;
  }
}

export async function fetchOpportunitiesBySlug(slug) {
  try {
    if (!slug || slug.trim() === '') {
      return null;
    }
    
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_SCHOLARSHIP;
    
   
    
    const res = await databases.listDocuments(databaseId, collectionId, [
      Query.equal('slug', slug.trim())
    ]);
    
    
    return res.documents[0];
  } catch (error) {
    console.error('Error fetching scholarship by slug, checking fallback:', error);
    return null;
  }
}

//TO Be Updated
export async function updateScholarship(scholarshipId, updatedData) {
  try {
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_SCHOLARSHIP;
    
    if (!databaseId || !collectionId) {
      throw new Error('Missing required environment variables');
    }
    
    if (!scholarshipId) {
      throw new Error('Blog ID is required for update operation');
    }

    const updatePayload = {};
    
    if (updatedData.title && updatedData.title.trim() !== '') {
      updatePayload.title = updatedData.title.trim();
    }
    
    if (updatedData.content && updatedData.content.trim() !== '') {
      updatePayload.content = updatedData.content.trim();
    }
    
    if (updatedData.author && updatedData.author.trim() !== '') {
      updatePayload.author = updatedData.author.trim();
    }
    
    if (updatedData.slug !== undefined) {
      updatePayload.slug = updatedData.slug;
    }
    
    if (updatedData.tags !== undefined) {
      updatePayload.tags = updatedData.tags;
    }
    
    if (updatedData.featuredImage !== undefined) {
      updatePayload.featuredImage = updatedData.featuredImage;
    }

    if (updatedData.country !== undefined) {
      updatePayload.country = updatedData.country;
    }

    if (updatedData.scholarshipType !== undefined) {
      updatePayload.scholarshipType = updatedData.scholarshipType;
    }
    

    if (Object.keys(updatePayload).length === 0) {
      throw new Error('No valid data provided for update');
    }
    
    const response = await databases.updateDocument(
      databaseId,
      collectionId,
      scholarshipId,
      updatePayload
    );
    
    console.log('✅ Document updated successfully:', {
      scholarshipId: response.$id,
      title: response.title,
      slug: response.slug
    });
    
    return {
      response,
      status: 'success',
    };
    
  } catch (error) {
    console.error('❌ Error updating blog:', error);
    
    if (error.code === 404) {
      throw new Error('Blog not found. It may have been deleted.');
    } else if (error.code === 401) {
      throw new Error('Authentication failed. Please refresh and try again.');
    } else if (error.code === 403) {
      throw new Error('Permission denied. Unable to update blog.');
    } else {
      throw new Error(`Failed to update blog: ${error.message || 'Unknown error occurred'}`);
    }
  }
}

export async function deleteScholarship(scholarshipId) {
  const dbId = process.env.NEXT_PUBLIC_DATABASE_ID;
  const colId = process.env.NEXT_PUBLIC_COLLECTION_ID_SCHOLARSHIP;
  const bucketId = process.env.NEXT_PUBLIC_BUCKET_ID;

  if (!scholarshipId || !dbId || !colId || !bucketId) {
    throw new Error('Missing scholarship ID or environment variables'); 
  }

  // 1. Fetch scholarship to obtain image file ID
  const scholarship = await databases.getDocument(dbId, colId, scholarshipId)  
    .catch(() => { throw new Error('scholarship not found'); });

  // 2. Delete file from storage if image exists
  if (scholarship.featuredImage) {
    // Extract fileId from full view URL query param
    const url = new URL(scholarship.featuredImage);
    const fileId = url.pathname.split('/files/')[1].split('/view')[0];
    await storage.deleteFile(bucketId, fileId)  
      .catch(() => console.warn('Image deletion failed or already removed'));
  }

  // 3. Delete scholarship document
  await databases.deleteDocument(dbId, colId, scholarshipId)  
    .catch(err => { throw new Error(`Failed to delete scholarship: ${err.message}`); });

  return { success: true };
}



// export async function getBlogById(scholarshipId) {
//   try {
//     const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
//     const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_BLOGS;
    
//     if (!databaseId || !collectionId) {
//       throw new Error('Missing required environment variables');
//     }
    
//     const response = await databases.getDocument(
//       databaseId,
//       collectionId,
//       scholarshipId
//     );
    
//     return response;
    
//   } catch (error) {
//     console.error('❌ Error fetching blog:', error);
    
//     if (error.code === 404) {
//       throw new Error('Blog not found.');
//     } else {
//       throw new Error(`Failed to fetch blog: ${error.message || 'Unknown error occurred'}`);
//     }
//   }
// }
