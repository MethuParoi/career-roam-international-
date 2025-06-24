import { cookies } from 'next/headers';
import CourseManagement from '../../../components/admin/courses/CourseManagement';

export default function AdminCoursesPage() {
const role = cookies().get('role')?.value;
        if (role !== 'admin' && role !== "superadmin") {
        redirect('/admin-login');
        }

  return <CourseManagement />;
}
