import { redirect } from 'next/navigation';
import { cookies } from "next/headers";
import ServicesTable from "@/components/admin/services/ServicesTable";


export default function AdminProjectsPage() {
  const role = cookies().get('role')?.value;
      if (role !== 'admin' && role !== "superadmin") {
        redirect('/admin-login');
      }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Your Services</h1>
        <p className="text-gray-600">
          Here you can manage all the services offered by your organization.
        </p>
      </div>
      
      <ServicesTable />
    </div>
  );
}
