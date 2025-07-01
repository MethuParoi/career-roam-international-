import { databases, storage, Query } from './appwrite';


export async function fetchServices(limit = 500) {
  try {
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_SERVICES;
    
    if (!databaseId || !collectionId) {
      console.error('Missing required environment variables');
      return [];
    }
    
    const res = await databases.listDocuments(databaseId, collectionId, [
      Query.limit(Math.min(limit, 500))
    ]);
    
    // console.log(`Fetched ${res.documents.length} projects successfully`);
    return res.documents || [];
    
  } catch (error) {
    console.error('Error fetching :', error);
    return [];
  }
}

export async function fetchServicesBySlug(slug) {
    console.log(`Fetching service with slug: ${slug}`);
if (!slug) {
  console.error('No slug provided for fetching services');
  return null;
}
  try {
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_SERVICES;
    
    const res = await databases.listDocuments(databaseId, collectionId, [
      Query.equal('slug', slug)
    ]);
    console.log(`Fetched ${res.documents.length} successfully`);
    return res.documents[0] || null;
  } catch (error) {
    console.error('Error fetching by slug:', error);
    return null;
  }
}

export async function updateService(serviceId, updatedData) {
  try {
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_SERVICES;
    
    if (!databaseId || !collectionId) {
      throw new Error('Missing required environment variables');
    }
    
    if (!serviceId) {
      throw new Error('Service ID is required for update operation');
    }

    const updatePayload = {};
    
    if (updatedData.title && updatedData.title.trim() !== '') {
      updatePayload.title = updatedData.title.trim();
    }
    
    if (updatedData.subtitle && updatedData.subtitle.trim() !== '') {
      updatePayload.subtitle = updatedData.subtitle.trim();
    }
    
    if (updatedData.content && updatedData.content.trim() !== '') {
      updatePayload.content = updatedData.content.trim();
    }
    
    if (updatedData.link && updatedData.link.trim() !== '') {
      updatePayload.link = updatedData.link.trim();
    }
    
    
    if (updatedData.tags && updatedData.tags.trim() !== '') {
      updatePayload.tags = updatedData.tags.trim();
    }
    
    if (updatedData.image !== undefined) {
      updatePayload.image = updatedData.image;
    }

    // ADD THIS: Handle slug updates
    if (updatedData.slug !== undefined) {
      updatePayload.slug = updatedData.slug;
    }
    
    // updatePayload.updatedAt = new Date().toISOString();

    if (Object.keys(updatePayload).length === 0) {
      throw new Error('No valid data provided for update');
    }
    
    const response = await databases.updateDocument(
      databaseId,
      collectionId,
      serviceId,
      updatePayload
    );
    
    console.log('✅ Project updated successfully:', {
      serviceId: response.$id,
      title: response.title,
      projectSlug: response.projectSlug // Log the updated slug
    });
    
    return {
      success: true,
      message: 'Service updated successfully',
      service: response
    };
    
  } catch (error) {
    console.error('❌ Error updating project:', error);
    throw new Error(`Failed to update project: ${error.message || 'Unknown error occurred'}`);
  }
}



export async function deleteService(serviceId) {
  const dbId = process.env.NEXT_PUBLIC_DATABASE_ID;
  const colId = process.env.NEXT_PUBLIC_COLLECTION_ID_SERVICES;
  const bucketId = process.env.NEXT_PUBLIC_BUCKET_ID;

  if (!serviceId || !dbId || !colId || !bucketId) {
    throw new Error('Missing project ID or environment variables'); 
  }

  // 1. Fetch project to obtain image file ID
  const project = await databases.getDocument(dbId, colId, serviceId)  
    .catch(() => { throw new Error('Service not found'); });

  // 2. Delete file from storage if image exists
  if (project.image) {
    // Extract fileId from full view URL query param
    const url = new URL(project.image);
    const fileId = url.pathname.split('/files/')[1].split('/view')[0];
    await storage.deleteFile(bucketId, fileId)  
      .catch(() => console.warn('Image deletion failed or already removed'));
  }

  // 3. Delete project document
  await databases.deleteDocument(dbId, colId, serviceId)  
    .catch(err => { throw new Error(`Failed to delete project: ${err.message}`); });

  return { success: true };
}


