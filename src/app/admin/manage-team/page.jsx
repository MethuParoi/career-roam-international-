import TeamManagement from '@/components/admin/manage-team/TeamManagement';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import React from 'react'

const page = () => {
  const role = cookies().get('role')?.value;
      if (role !== 'admin' && role !== "superadmin") {
        redirect('/admin-login');
      }

  return (
    <div>
      <TeamManagement/>
    </div>
  )
}

export default page