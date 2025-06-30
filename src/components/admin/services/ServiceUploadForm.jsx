'use client';

import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import db from '../../../lib/databases';
import storageService from '../../../lib/storage';
import { toast } from 'react-toastify';
import RichTextEditor from '@/components/ui/RichTextEditor';
import Loader from '@/components/ui/Loader/Loader';

const ServiceUploadForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
        watch
    } = useForm({
        defaultValues: {
            title: '',
            subtitle: '',
            content: '',
            link: '',
            tags: '',
            image: null
        }
    });

    // Auto-generate slug from title
    const watchedTitle = watch('title');
    
    const generateSlug = (title) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9 -]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();
    };

    const watchedImage = watch('image');

    const validateFile = (files) => {
        if (!files || files.length === 0) {
            return 'Image is required';
        }
        
        const file = files[0];
        const maxSize = 10 * 1024 * 1024; // 10MB
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        
        if (file.size > maxSize) {
            return 'File size must be less than 10MB';
        }
        
        if (!allowedTypes.includes(file.type)) {
            return 'Only JPEG, PNG, GIF, and WebP files are allowed';
        }
        
        return true;
    };

    //updated onSubmit function to handle file upload and database creation
    const onSubmit = async (data) => {
    setIsLoading(true);
    
    try {
        let imageUrl = '';
        const slug = generateSlug(data.title);
        
        // Upload image if provided
        if (data.image && data.image[0]) {
            const file = data.image[0];
            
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
                
                // Show image upload success
                // alert(`✅ Image "${uploadedFile.name}" uploaded successfully!`);
                
            } catch (storageError) {
                console.error('❌ Storage upload error:', storageError);
                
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
        
        // Prepare project data
        const serviceData = {
            title: data.title?.trim(),
            subtitle: data.subtitle?.trim(),
            slug: slug,
            content: data.content?.trim(),
            link: data.link?.trim(),
            tags: data.tags?.trim(),
            image: imageUrl,
        };
        
        // Validate required fields
        if (!serviceData.title || !serviceData.content) {
            throw new Error('Title and content are required fields');
        }
        
        try {
            // Save to database only after successful image upload
            const createdProject = await db.services.create(serviceData);
            
            console.log('✅ New Service created successfully:', {
                serviceId: createdProject.$id,
                title: createdProject.title
            });
            
            // Success alert with project details
            toast.success(`🎉 New Service: "${serviceData.title}" uploaded successfully!`);
            
            // Reset form after successful submission
            reset();
            
        } catch (databaseError) {
            console.error('❌ Database creation error:', databaseError);
            
            // Specific database error handling
            if (databaseError.code === 400) {
                toast.error('❌ Invalid service data. Please check all fields and try again.');
            } else if (databaseError.code === 401) {
                toast.error('❌ Authentication failed. Please refresh and try again.');
            } else if (databaseError.code === 403) {
                toast.error('❌ Permission denied. Unable to save service.');
            } else if (databaseError.code === 409) {
                toast.error('❌ service with this title already exists. Please choose a different title.');
            } else if (databaseError.message.includes('network') || databaseError.message.includes('fetch')) {
                toast.error('❌ Network error. Please check your connection and try again.');
            } else {
                toast.error(`❌ Failed to save service: ${databaseError.message || 'Database error occurred'}`);
            }
            throw databaseError;
        }
        
    } catch (error) {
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
        
        // Don't reset form on error to preserve user input
        
    } finally {
        setIsLoading(false);
        console.log('📝 Upload process completed');
    }
};



    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
            {isLoading && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <Loader/>
                </div>
            )}
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Service</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Title Field */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Title *
                    </label>
                    <input
                        type="text"
                        {...register('title', { 
                            required: 'Title is required',
                            minLength: { value: 3, message: 'Title must be at least 3 characters' }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter project title"
                    />
                    {errors.title && (
                        <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                    )}
                </div>

                {/* Title Field */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Subtitle *
                    </label>
                    <input
                        type="text"
                        {...register('subtitle', { 
                            // required: 'Title is required',
                            minLength: { value: 3, message: 'Subtitle must be at least 3 characters' }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter Subtitle"
                    />
                    {errors.title && (
                        <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                    )}
                </div>

                {/* Rich Text Content */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Description *
                    </label>
                    <Controller
                        name="content"
                        control={control}
                        rules={{ 
                            required: 'Service Description is required',
                            minLength: { value: 50, message: 'Service Description must be at least 50 characters' }
                        }}
                        render={({ field }) => (
                            <RichTextEditor
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Write Service Description here..."
                            />
                        )}
                    />
                    {errors.content && (
                        <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
                    )}
                </div>

                {/* Tags Field */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tags
                    </label>
                    <input
                        type="text"
                        {...register('tags')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="technology, web development, react (comma-separated)"
                    />
                    <p className="mt-1 text-xs text-gray-500">Separate tags with commas</p>
                     {errors.tags && (
                        <p className="mt-1 text-sm text-red-600">{errors.tags.message}</p>
                    )}
                </div>

                {/* Link Field */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Redirect Link
                    </label>
                    <input
                        type="url"
                        {...register('link', {
                            pattern: {
                                value: /^https?:\/\/.+/,
                                message: 'Please enter a valid URL'
                            }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://example.com"
                    />
                    {errors.link && (
                        <p className="mt-1 text-sm text-red-600">{errors.link.message}</p>
                    )}
                </div>

                {/* Key Features Field */}
                {/* <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Key Features
                    </label>
                    <div className="space-y-2">
                        {[0, 1, 2, 3, 4].map((index) => (
                            <input
                                key={index}
                                type="text"
                                {...register(`keyFeatures.${index}`)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder={`Feature ${index + 1}`}
                            />
                        ))}
                    </div>
                </div> */}

                {/* Image Upload Field */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Featured Image *
                    </label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-gray-400 transition-colors">
                        <div className="space-y-1 text-center">
                            <svg
                                className="mx-auto h-12 w-12 text-gray-400"
                                stroke="currentColor"
                                fill="none"
                                viewBox="0 0 48 48"
                            >
                                <path
                                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <div className="flex text-sm text-gray-600">
                                <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500 mx-auto">
                                    <span>Upload a file</span>
                                    <input
                                        type="file"
                                        {...register('image', { validate: validateFile })}
                                        className="sr-only"
                                        accept="image/*"
                                    />
                                </label>
                                {/* <p className="pl-1">or drag and drop</p> */}
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        </div>
                    </div>
                    {watchedImage && watchedImage[0] && (
                        <div className="mt-2">
                            <p className="text-sm text-gray-600">
                                Selected: {watchedImage[0].name}
                            </p>
                        </div>
                    )}
                    {errors.image && (
                        <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <div className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Uploading...
                            </div>
                        ) : (
                            'Upload Service'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ServiceUploadForm;
