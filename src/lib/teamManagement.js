import { databases, account, ID, Query, Permission, Role } from './appwrite';

const DB = process.env.NEXT_PUBLIC_DATABASE_ID;
const COL = process.env.NEXT_PUBLIC_COLLECTION_ID_ADMINS;

// Create new admin
export async function createNewTeamMember({ email, name, designation, description, link, img, role, password }) {
  const response = await fetch('/api/manage-role/add-team-member', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, name, designation, description, link, img, role, password })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create member');
  }
  
  return response.json();
}



// Fetch all admins
export async function fetchAllAdmins() {
  try {
    const res = await databases.listDocuments(DB, COL, [
      Query.equal('role', 'team_member')
    ]);
    return res.documents || [];
  } catch (error) {
    console.error('Error fetching members:', error);
    return [];
  }
}

export async function updateTeam(teamId, updatedData) {
  try {
    const databaseId = process.env.NEXT_PUBLIC_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_COLLECTION_ID_ADMINS;
    
    if (!databaseId || !collectionId) {
      throw new Error('Missing required environment variables');
    }
    
    if (!teamId) {
      throw new Error('Service ID is required for update operation');
    }

    const updatePayload = {};
    
    if (updatedData.name && updatedData.name.trim() !== '') {
      updatePayload.name = updatedData.name.trim();
    }
    
    if (updatedData.email && updatedData.email.trim() !== '') {
      updatePayload.email = updatedData.email.trim();
    }
    
    if (updatedData.designation && updatedData.designation.trim() !== '') {
      updatePayload.designation = updatedData.designation.trim();
    }
    
    if (updatedData.link && updatedData.link.trim() !== '') {
      updatePayload.link = updatedData.link.trim();
    }
    
    
    if (updatedData.description && updatedData.description.trim() !== '') {
      updatePayload.description = updatedData.description.trim();
    }
    
    if (updatedData.img !== undefined) {
      updatePayload.img = updatedData.img;
    }

 
    
    // updatePayload.updatedAt = new Date().toISOString();

    if (Object.keys(updatePayload).length === 0) {
      throw new Error('No valid data provided for update');
    }
    
    const response = await databases.updateDocument(
      databaseId,
      collectionId,
      teamId,
      updatePayload
    );
    
    console.log('✅ Project updated successfully:', {
      serviceId: response.$id,
      name: response.name,
    });
    
    return {
      success: true,
      message: 'Profile updated successfully',
      service: response
    };
    
  } catch (error) {
    console.error('❌ Error updating profile:', error);
    throw new Error(`Failed to update profile: ${error.message || 'Unknown error occurred'}`);
  }
}


// Delete admin using email
export async function deleteAdminUserByEmail(email) {
  try {
    // Validate input parameters
    if (!email) {
      throw new Error('Email is required for deletion');
    }
    
    if (typeof email !== 'string') {
      throw new Error('Email must be a string');
    }
    
    // Validate environment variables
    if (!DB || !COL) {
      throw new Error('Missing database configuration');
    }
    
    console.log('Attempting to find and delete admin with email:', email);
    
    // First, find the admin document by email
    const admins = await databases.listDocuments(
      DB,
      COL,
      [
        Query.equal('email', email),
        Query.equal('role', 'team_member')
      ]
    );
    
    if (admins.documents.length === 0) {
      throw new Error('Admin user not found with the provided email');
    }
    
    const adminDoc = admins.documents[0];
    const documentId = adminDoc.$id;
    
    console.log('Found admin document with ID:', documentId);
    
    // Delete the admin document using the document ID
    await databases.deleteDocument(DB, COL, documentId);
    
    console.log('Successfully deleted admin with email:', email);
    return { success: true, deletedAdmin: adminDoc };
    
  } catch (error) {
    console.error('Error deleting admin by email:', error);
    
    // Provide more specific error messages
    if (error.code === 404) {
      throw new Error('Admin user not found or already deleted');
    } else if (error.code === 401) {
      throw new Error('Permission denied. Unable to delete admin user');
    } else {
      throw new Error(`Failed to delete user: ${error.message}`);
    }
  }
}

// export async function fetchAdmins() {
//   try {
//     const res = await databases.listDocuments(DB, COL, [
//       Query.equal('role', ['admin', 'moderator']),
//     ]);
//     return res.documents || [];
//   } catch (error) {
//     console.error('Error fetching admins:', error);
//     return [];
//   }
// }

// Delete admin/moderator
export async function deleteAdminUser(documentId) {
  try {
    await databases.deleteDocument(DB, COL, documentId);
    return { success: true };
  } catch (error) {
    console.error('Error deleting admin:', error);
    throw new Error('Failed to delete user');
  }
}

