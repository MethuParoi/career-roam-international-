import dynamic from 'next/dynamic';
const ScholarshipManagement = dynamic(()=>import('@/components/admin/scholarship/ScholarshipManagement'),{ssr:false});

export default function AdminScholarshipsPage(){ 
    return <ScholarshipManagement/>; 
}
