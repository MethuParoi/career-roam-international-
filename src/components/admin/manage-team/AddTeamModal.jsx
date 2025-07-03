'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, Users, Upload } from 'lucide-react';
import { toast } from 'react-toastify';
import { createNewTeamMember } from '@/lib/teamManagement';
import storageService from '../../../lib/storage';
import Loader from '@/components/ui/Loader/Loader';

export default function AddTeamModal({ onAddModerator, onClose, setReloadAdmins }) {
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      designation: '',
      description: '',
      img: null,
      link: '',
    },
    mode: 'onBlur', // Validate on blur for better UX
  });

  // Watch the image field for preview functionality
  const watchedImage = watch('img');

  // Handle image preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      return () => URL.revokeObjectURL(previewUrl); // Cleanup
    }
  };

  // Form submission handler
  const onSubmit = async (formData) => {
    setIsLoading(true);
    
    try {
      let imageUrl = '';
      
      // Upload image if provided
      if (formData.img && formData.img[0]) {
        const file = formData.img[0];
        
        try {
          // Upload file to Appwrite storage bucket
          const uploadedFile = await storageService.uploadFile(file);
          
          // Verify upload response
          if (!uploadedFile || !uploadedFile.$id || !uploadedFile.bucketId) {
            throw new Error('Invalid upload response from storage service');
          }
          
          // Construct the image URL dynamically from the response
          const bucketId = uploadedFile.bucketId;
          const fileId = uploadedFile.$id;
          const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;
          const endpoint = process.env.NEXT_PUBLIC_ENDPOINT;
          
          // Validate environment variables
          if (!projectId || !endpoint) {
            throw new Error('Missing required environment configuration');
          }
          
          // Build the complete image URL
          imageUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${projectId}&mode=admin`;
          
          console.log('✅ Image uploaded successfully:', {
            fileId: uploadedFile.$id,
            fileName: uploadedFile.name,
            fileSize: uploadedFile.sizeOriginal,
            imageUrl: imageUrl
          });
          
        } catch (storageError) {
          console.error('❌ Storage upload error:', storageError);
          setIsLoading(false);
          
          // Specific storage error handling
          if (storageError.code === 400) {
            toast.error('❌ Invalid file format. Please check your image file.');
          } else if (storageError.code === 413) {
            toast.error('❌ File too large. Please choose a smaller image (max 10MB).');
          } else if (storageError.code === 401) {
            toast.error('❌ Authentication failed. Please refresh and try again.');
          } else if (storageError.code === 403) {
            toast.error('❌ Permission denied. Unable to upload image.');
          } else if (storageError.message.includes('network') || storageError.message.includes('fetch')) {
            toast.error('❌ Network error. Please check your connection and try again.');
          } else {
            toast.error(`❌ Image upload failed: ${storageError.message || 'Unknown storage error'}`);
          }
          throw storageError; // Re-throw to prevent database creation
        }
      }
      
      // Prepare team data
      const teamData = {
        name: formData.name?.trim(),
        email: formData.email?.trim(),
        designation: formData.designation?.trim(),
        description: formData.description?.trim(),
        link: formData.link?.trim(),
        img: imageUrl,
        role: 'team_member', 
        password: "WeBtAl@2025xCareerRoam", // Placeholder password
      };
      
      try {
        // Save to database only after successful image upload
        const result = await createNewTeamMember(teamData);
        
        if (result.success === true) {
          setIsLoading(false);
          onAddModerator(result.admin);
          toast.success('Team member added successfully');
          setReloadAdmins((prev) => !prev);
          reset(); // Reset form using React Hook Form
          setImagePreview(null); // Clear image preview
          onClose();
        }
        
      } catch (databaseError) {
        setIsLoading(false);
        console.error('❌ Database creation error:', databaseError);
        
        // Specific database error handling
        if (databaseError.code === 400) {
          toast.error('❌ Invalid team member data. Please check all fields and try again.');
        } else if (databaseError.code === 401) {
          toast.error('❌ Authentication failed. Please refresh and try again.');
        } else if (databaseError.code === 403) {
          toast.error('❌ Permission denied. Unable to save team member.');
        } else if (databaseError.code === 409) {
          toast.error('❌ Team member with this email already exists. Please choose a different email.');
        } else if (databaseError.message.includes('network') || databaseError.message.includes('fetch')) {
          toast.error('❌ Network error. Please check your connection and try again.');
        } else {
          toast.error(`❌ Failed to save team member: ${databaseError.message || 'Database error occurred'}`);
        }
        throw databaseError;
      }
      
    } catch (error) {
      setIsLoading(false);
      console.error('❌ General upload error:', error);
      
      // Fallback error handling for uncaught errors
      if (!error.message.includes('upload') && !error.message.includes('save')) {
        if (error.name === 'TypeError') {
          toast.error('❌ Invalid data format. Please check your inputs and try again.');
        } else if (error.name === 'ReferenceError') {
          toast.error('❌ Configuration error. Please contact support.');
        } else {
          toast.error(`❌ Unexpected error occurred: ${error.message || 'Please try again'}`);
        }
      }
      
    } finally {
      setIsLoading(false);
      console.log('📝 Upload process completed');
    }
  };

  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-40 p-4">
      {
        isLoading && (
          <div className="fixed inset-0 bg-opacity-75 flex items-center justify-center z-50">
            <Loader/>
          </div>)
      }
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-secondary-50 mr-3">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Add New Team Member</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters'
                },
                pattern: {
                  value: /^[A-Za-z\s]+$/,
                  message: 'Name can only contain letters and spaces'
                }
              })}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${
                errors.name ? 'border-red-300' : 'border-neutral-200'
              }`}
              placeholder="Enter full name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${
                errors.email ? 'border-red-300' : 'border-neutral-200'
              }`}
              placeholder="member@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          {/* Designation Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Designation *
            </label>
            <input
              type="text"
              {...register('designation', {
                required: 'Designation is required',
                minLength: {
                  value: 2,
                  message: 'Designation must be at least 2 characters'
                }
              })}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${
                errors.designation ? 'border-red-300' : 'border-neutral-200'
              }`}
              placeholder="Enter designation"
            />
            {errors.designation && (
              <p className="mt-1 text-sm text-red-600">{errors.designation.message}</p>
            )}
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              {...register('description', {
                required: 'Description is required',
                minLength: {
                  value: 10,
                  message: 'Description must be at least 10 characters'
                },
                maxLength: {
                  value: 500,
                  message: 'Description cannot exceed 500 characters'
                }
              })}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${
                errors.description ? 'border-red-300' : 'border-neutral-200'
              }`}
              placeholder="Enter a brief description"
              rows="3"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          {/* Link Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profile Link (Optional)
            </label>
            <input
              type="url"
              {...register('link', {
                pattern: {
                  value: /^https?:\/\/.+/,
                  message: 'Please enter a valid URL (starting with http:// or https://)'
                }
              })}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${
                errors.link ? 'border-red-300' : 'border-neutral-200'
              }`}
              placeholder="https://example.com/profile"
            />
            {errors.link && (
              <p className="mt-1 text-sm text-red-600">{errors.link.message}</p>
            )}
          </div>

          {/* Image Upload Field */}
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Image *
            </label>
            <div className="space-y-4">
                {imagePreview && (
                <div className="w-24 h-24 rounded-lg overflow-hidden border border-neutral-200">
                    <img
                    src={imagePreview}
                    alt="Profile Preview"
                    className="w-full h-full object-cover"
                    />
                </div>
                )}
                <div className="flex items-center space-x-4">
                <input
                    type="file"
                    accept="image/*"
                    id="image-upload"
                    {...register('img', {
                    required: 'Profile image is required',
                    onChange: (e) => {
                        handleImageChange(e); // Your custom handler
                    },
                    validate: {
                        fileType: (files) => {
                        if (!files || files.length === 0) return true;
                        const file = files[0];
                        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
                        return allowedTypes.includes(file.type) || 'Only JPEG, PNG, GIF, and WebP images are allowed';
                        },
                        fileSize: (files) => {
                        if (!files || files.length === 0) return true;
                        const file = files[0];
                        const maxSize = 10 * 1024 * 1024; // 10MB
                        return file.size <= maxSize || 'Image size must be less than 10MB';
                        }
                    }
                    })}
                    className="hidden"
                />
                <label
                    htmlFor="image-upload"
                    className="inline-flex items-center px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer"
                >
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Image
                </label>
                </div>
            </div>
            {errors.img && (
                <p className="mt-1 text-sm text-red-600">{errors.img.message}</p>
            )}
            </div>


          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-secondary text-white font-medium rounded-lg hover:bg-secondary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Adding...' : 'Add Team Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


