// app/upload/page.js
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import ServiceUploadForm from '../../../components/admin/services/ServiceUploadForm';

export default function AddService() {
    const role = cookies().get('role')?.value;
      if (role !== 'admin' && role !== "superadmin") {
        redirect('/admin-login');
      }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <ServiceUploadForm />
            </div>
        </div>
    );
}
