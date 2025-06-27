import dynamic from 'next/dynamic';
const ScholarshipManagement = dynamic(()=>import('@/components/admin/opportunities/OpportunitiesManagement'),{ssr:false});

export default function AdminScholarshipsPage(){ 
    return <ScholarshipManagement/>; 
}
