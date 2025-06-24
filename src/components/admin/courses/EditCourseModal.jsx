'use client';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { X, Upload, Plus, Minus } from 'lucide-react';
import { updateCourse } from '@/lib/courseOperations';
import { uploadFile } from '@/lib/storage';
import RichTextEditor from '../../ui/RichTextEditor';
import { toast } from 'react-toastify';

export default function EditCourseModal({ course, onSave, onClose }) {
  const [loading, setLoading] = useState(false);
  const [instructorImageFile, setInstructorImageFile] = useState(null);
  const [instructorImagePreview, setInstructorImagePreview] = useState(null);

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
      instructor_info: '',
      student_enrolled: 0,
      rating: 0
    }
  });

  const keyFeatures = watch('key_features');
  const learnings = watch('learnings');

  useEffect(() => {
    if (course) {
      reset({
        title: course.title || '',
        course_type: course.course_type || '',
        short_description: course.short_description || '',
        instructor_name: course.instructor_name || '',
        content_link: course.content_link || '',
        key_features: course.key_features || [''],
        eligibility: course.eligibility || '',
        learnings: course.learnings || [''],
        course_content: course.course_content || '',
        instructor_info: course.instructor_info || '',
        student_enrolled: course.student_enrolled || 0,
        rating: course.rating || 0
      });
      setInstructorImagePreview(course.instructor_image || null);
    }
  }, [course, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setInstructorImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setInstructorImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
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

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      let instructorImageUrl = course.instructor_image || '';

      // Upload instructor image if new file selected
      if (instructorImageFile) {
        try {
          const uploadedFile = await uploadFile(instructorImageFile);
          const endpoint = process.env.NEXT_PUBLIC_ENDPOINT;
          const bucketId = uploadedFile.bucketId;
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

      const courseData = {
        ...data,
        key_features: data.key_features.filter(feature => feature.trim() !== ''),
        learnings: data.learnings.filter(learning => learning.trim() !== ''),
        instructor_image: instructorImageUrl
      };

      const updatedCourse = await updateCourse(course.$id, courseData);
      onSave(updatedCourse);
      toast.success('Course updated successfully!');

    } catch (error) {
      console.error('Error updating course:', error);
      toast.error('Failed to update course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-xl font-semibold text-gray-900">Edit Course</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Title and Course Type */}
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

          {/* Short Description */}
          <div>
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

          {/* Instructor Info and Ratings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content Link
              </label>
              <input
                type="url"
                {...register('content_link')}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="https://course-content-link.com"
              />
            </div>
          </div>

          {/* Student Enrollment and Rating */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Students Enrolled
              </label>
              <input
                type="number"
                min="0"
                {...register('student_enrolled', { 
                  valueAsNumber: true,
                  min: { value: 0, message: 'Students enrolled cannot be negative' }
                })}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0"
              />
              {errors.student_enrolled && (
                <p className="mt-1 text-sm text-red-600">{errors.student_enrolled.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Rating
              </label>
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                {...register('rating', { 
                  valueAsNumber: true,
                  min: { value: 0, message: 'Rating cannot be negative' },
                  max: { value: 5, message: 'Rating cannot exceed 5' }
                })}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0.0"
              />
              {errors.rating && (
                <p className="mt-1 text-sm text-red-600">{errors.rating.message}</p>
              )}
            </div>
          </div>

          {/* Instructor Image Upload */}
          <div>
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
                  onChange={handleImageChange}
                  className="hidden"
                  id="instructor-image-upload-edit"
                />
                <label
                  htmlFor="instructor-image-upload-edit"
                  className="inline-flex items-center px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {instructorImagePreview ? 'Change Image' : 'Choose Image'}
                </label>
              </div>
            </div>
          </div>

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

          {/* Course Content (Rich Text) */}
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

          {/* Instructor Info */}
          <div>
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

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-primary text-gray-900 font-medium rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Updating...' : 'Update Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
