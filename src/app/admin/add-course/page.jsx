'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { ArrowLeft, Upload, Plus, Minus, Save, X, Image as ImageIcon } from 'lucide-react';
import { createCourse } from '@/lib/courseOperations';
import { uploadFile } from '@/lib/storage';
import RichTextEditor from '../../../components/ui/RichTextEditor';
import { toast } from 'react-toastify';
import Loader from '@/components/ui/Loader/Loader';

export default function AddCoursePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [instructorImageFile, setInstructorImageFile] = useState(null);
  const [instructorImagePreview, setInstructorImagePreview] = useState(null);

  useEffect(() => {
    // Retrieve the email from the cookie
    const role = document.cookie.split('; ').find(row => row.startsWith('role=')).split('=')[1];
    if (role !== 'admin' && role !== "superadmin") {
      // console.log("role", role);
      router.push("/admin-login")
    } 
    }, []);
  
  // New state for content link image
  const [contentImageFile, setContentImageFile] = useState(null);
  const [contentImagePreview, setContentImagePreview] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      title: '',
      course_type: '',
      short_description: '',
      instructor_name: '',
      content_link: '',
      key_features: [''],
      eligibility: '',
      learnings: [''],
      course_content: '',
      instructor_info: ''
    }
  });

  const keyFeatures = watch('key_features');
  const learnings = watch('learnings');

  // Existing instructor image handler
  const handleInstructorImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setInstructorImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setInstructorImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  // New content image handler
  const handleContentImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image file');
        return;
      }
      
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }

      setContentImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setContentImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  // Remove content image
  const removeContentImage = () => {
    setContentImageFile(null);
    setContentImagePreview(null);
    setValue('content_link', '');
  };

  const addKeyFeature = () => {
    setValue('key_features', [...keyFeatures, '']);
  };

  const removeKeyFeature = (index) => {
    setValue('key_features', keyFeatures.filter((_, i) => i !== index));
  };

  const updateKeyFeature = (index, value) => {
    const updated = [...keyFeatures];
    updated[index] = value;
    setValue('key_features', updated);
  };

  const addLearning = () => {
    setValue('learnings', [...learnings, '']);
  };

  const removeLearning = (index) => {
    setValue('learnings', learnings.filter((_, i) => i !== index));
  };

  const updateLearning = (index, value) => {
    const updated = [...learnings];
    updated[index] = value;
    setValue('learnings', updated);
  };

  const generateSlug = (title) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9 -]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();
    };

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const slug = data.slug || generateSlug(data.title);
      let instructorImageUrl = '';
      let contentImageUrl = '';

      // Upload instructor image if selected
      if (instructorImageFile) {
        try {
          const uploadedFile = await uploadFile(instructorImageFile);
          const endpoint = process.env.NEXT_PUBLIC_ENDPOINT;
          const bucketId = process.env.NEXT_PUBLIC_BUCKET_ID;
          const fileId = uploadedFile.$id;
          const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;
          
          instructorImageUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${projectId}&mode=admin`;
        } catch (uploadError) {
          console.error('Error uploading instructor image:', uploadError);
          toast.error('Failed to upload instructor image');
          setLoading(false);
          return;
        }
      }

      // Upload content image if selected
      if (contentImageFile) {
        try {
          const uploadedFile = await uploadFile(contentImageFile);
          const endpoint = process.env.NEXT_PUBLIC_ENDPOINT;
          const bucketId = process.env.NEXT_PUBLIC_BUCKET_ID;
          const fileId = uploadedFile.$id;
          const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;
          
          contentImageUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${projectId}&mode=admin`;
        } catch (uploadError) {
          console.error('Error uploading content image:', uploadError);
          toast.error('Failed to upload content image');
          setLoading(false);
          return;
        }
      }

      const courseData = {
        ...data,
        key_features: data.key_features.filter(feature => feature.trim() !== ''),
        learnings: data.learnings.filter(learning => learning.trim() !== ''),
        instructor_image: instructorImageUrl,
        content_link: contentImageUrl,
        slug: slug,
      };

      const result = await fetch('/api/course/add-course', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courseData)
    });
    console.log('API Response:', result);
    if(result.status === 200) {
      toast.success('Course created successfully!');
    //   router.push('/admin/courses');
    }
      

    } catch (error) {
      setLoading(false);
      console.error('Error creating course:', error);
      toast.error('Failed to create course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/admin/all-courses');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
        {loading && (
            <div className="fixed inset-0 flex items-center justify-center  bg-opacity-50 z-50">
                <Loader/>
            </div>
        )}
      {/* Header - Same as before */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => router.push('/admin/courses')}
                className="mr-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-xl font-semibold text-gray-900">Add New Course</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit(onSubmit)}
                disabled={loading}
                className="px-4 py-2 bg-primary text-gray-900 font-medium rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Create Course
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Information Card - Same as before */}
          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Title *
                </label>
                <input
                  type="text"
                  {...register('title', { 
                    required: 'Title is required',
                    minLength: { value: 5, message: 'Title must be at least 5 characters' }
                  })}
                  className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter course title"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Type *
                </label>
                <select
                  {...register('course_type', { required: 'Course type is required' })}
                  className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select course type</option>
                  <option value="Self-paced">Self-paced</option>
                  <option value="Live">Live</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Workshop">Workshop</option>
                </select>
                {errors.course_type && (
                  <p className="mt-1 text-sm text-red-600">{errors.course_type.message}</p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Short Description *
              </label>
              <textarea
                {...register('short_description', { 
                  required: 'Short description is required',
                  maxLength: { value: 200, message: 'Description must be less than 200 characters' }
                })}
                rows={3}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Brief description of the course"
              />
              {errors.short_description && (
                <p className="mt-1 text-sm text-red-600">{errors.short_description.message}</p>
              )}
            </div>

            {/*Content Link Section - Now Image Upload */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Banner Image
                </label>
                <div className="space-y-4">
                  {/* Image Preview */}
                  {contentImagePreview && (
                    <div className="relative">
                      <div className="w-full h-32 rounded-lg overflow-hidden border border-neutral-200 bg-gray-50">
                        <img
                          src={contentImagePreview}
                          alt="Course content preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={removeContentImage}
                        className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  )}

                  {/* Upload Button */}
                  <div className="flex items-center space-x-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleContentImageChange}
                      className="hidden"
                      id="content-image-upload"
                    />
                    <label
                      htmlFor="content-image-upload"
                      className="inline-flex items-center px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors"
                    >
                      <ImageIcon className="h-4 w-4 mr-2" />
                      {contentImagePreview ? 'Change Image' : 'Upload Banner Image'}
                    </label>
                  </div>

                  {/* Helper Text */}
                  <p className="text-xs text-gray-500">
                    Upload an image related to your course content. Recommended size: 800x600px. Max size: 5MB.
                  </p>
                </div>
              </div>
          </div>

          {/* Instructor Information Card */}
          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Instructor Information</h2>
            
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instructor Name *
                </label>
                <input
                  type="text"
                  {...register('instructor_name', { required: 'Instructor name is required' })}
                  className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter instructor name"
                />
                {errors.instructor_name && (
                  <p className="mt-1 text-sm text-red-600">{errors.instructor_name.message}</p>
                )}
              </div>

              
            </div>

            {/* Instructor Image Upload - Same as before */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instructor Image
              </label>
              <div className="space-y-4">
                {instructorImagePreview && (
                  <div className="w-24 h-24 rounded-lg overflow-hidden border border-neutral-200">
                    <img
                      src={instructorImagePreview}
                      alt="Instructor preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex items-center space-x-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleInstructorImageChange}
                    className="hidden"
                    id="instructor-image-upload"
                  />
                  <label
                    htmlFor="instructor-image-upload"
                    className="inline-flex items-center px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Image
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instructor Information
              </label>
              <textarea
                {...register('instructor_info')}
                rows={3}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Brief information about the instructor"
              />
            </div>
          </div>

          {/* Course Features Card */}
           <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
             <h2 className="text-lg font-semibold text-gray-900 mb-6">Course Features</h2>
            
             <div className="space-y-6">
               {/* Key Features */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   Key Features
                 </label>
                 <div className="space-y-2">
                   {keyFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => updateKeyFeature(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Enter key feature"
                      />
                      {keyFeatures.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeKeyFeature(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addKeyFeature}
                    className="inline-flex items-center px-3 py-2 text-sm text-primary hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Feature
                  </button>
                </div>
              </div>

              {/* Eligibility */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Eligibility
                </label>
                <textarea
                  {...register('eligibility')}
                  rows={2}
                  className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Who can take this course?"
                />
              </div>

              {/* Learning Outcomes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Learning Outcomes
                </label>
                <div className="space-y-2">
                  {learnings.map((learning, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={learning}
                        onChange={(e) => updateLearning(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="What will students learn?"
                      />
                      {learnings.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeLearning(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addLearning}
                    className="inline-flex items-center px-3 py-2 text-sm text-primary hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Learning Outcome
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Course Content Card */}
          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Course Content</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Content *
              </label>
              <Controller
                name="course_content"
                control={control}
                rules={{ 
                  required: 'Course content is required',
                  minLength: { value: 50, message: 'Content must be at least 50 characters' }
                }}
                render={({ field }) => (
                  <RichTextEditor
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Write detailed course content here..."
                  />
                )}
              />
              {errors.course_content && (
                <p className="mt-1 text-sm text-red-600">{errors.course_content.message}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-primary text-gray-900 font-medium rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Create Course
                </>
              )}
            </button>
          </div>

          {/* Rest of the form remains the same - Course Features Card, Course Content Card, Submit Button */}
          {/* ... (keeping the existing code for other sections) ... */}
        </form>
      </div>
    </div>
  );
}
