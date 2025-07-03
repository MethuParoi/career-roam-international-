'use client';
import { useState, useEffect } from 'react';
import { Plus, Users, Shield, UserPlus } from 'lucide-react';
import { toast } from 'react-toastify';
import Loader from '@/components/ui/Loader/Loader';
import { deleteAdminUser, deleteAdminUserByEmail, fetchAllAdmins, updateTeam } from '@/lib/teamManagement';
import DeleteAdminConfirmModal from '../manage-role/DeleteAdminConfirmModal';
import AddTeamModal from './AddTeamModal';
import TeamTable from './TeamTable';
import EditTeamModal from './EditTeamModal';

export default function TeamManagement() {
  const [reloadAdmins, setReloadAdmins] = useState(false);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModeratorModal, setShowAddModeratorModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    loadAdmins();
  }, [reloadAdmins]);

  const loadAdmins = async () => {
    try {
      setLoading(true);
      const data = await fetchAllAdmins();
      // console.log('Fetched admins:', data);
      setAdmins(data);
    } catch (error) {
      toast.error('Failed to load admin users');
      console.error('Error loading admins:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleAddModerator = (newModerator) => {
    setAdmins(prev => [newModerator, ...prev]);
    setShowAddModeratorModal(false);
    // toast.success('Moderator created successfully');
  };

  const handleUpdateTeam = async (updatedData) => {
      try {
        const updatedTeam = await updateTeam(selectedUser.$id, updatedData);
        setAdmins(admins.map(p => p.$id === selectedUser.$id ? updatedTeam : p));
        toast.success('Profile updated successfully!');
        loadAdmins();
        setShowEditModal(false);
        setSelectedUser(null);
      } catch (error) {
        console.error('Error updating service:', error);
        toast.error('Failed to update service. Please try again.');
      }
    };


const handleDeleteAdmin = async () => {
  if (selectedUser) {
    try {
      // Validate that selectedUser is an email string
      if (!selectedUser || typeof selectedUser !== 'string') {
        throw new Error('Invalid user email selected for deletion');
      }
      
      console.log('Deleting user with email:', selectedUser);
      
      // Call the new function that accepts email
      const response = await deleteAdminUserByEmail(selectedUser);
      
      // Filter out the deleted admin from the state using email
      setAdmins(admins.filter(a => a.email !== selectedUser));
      setShowDeleteModal(false);
      setSelectedUser(null);
      
      if (response.success === true) {
        toast.success('Team member deleted successfully.');
      }
    } catch (error) {
      console.error('Error deleting team member:', error);
      toast.error('Failed to delete team member. Please try again.');
    }
  } else {
    toast.error('No team member selected for deletion');
  }
};



  const teamMemberCount = admins?.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <Loader/>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Team Management</h1>
        <p className="text-gray-600">Manage team members.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
       

        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-secondary-50">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-900">{teamMemberCount}</h3>
              <p className="text-sm text-gray-600">Total Team Members</p>
            </div>
          </div>
        </div>

        
      </div>

      {/* Action Buttons and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* <div className="flex flex-col sm:flex-row gap-4">
            
          </div> */}

          {/* Add Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setShowAddModeratorModal(true)}
              className="inline-flex items-center px-4 py-2 bg-secondary text-white font-medium rounded-lg hover:bg-secondary-hover transition-colors"
            >
              <Users className="h-4 w-4 mr-2" />
              Add Team Member
            </button>
            
            
          </div>
        </div>
      </div>

      {/* Admin Table */}
      <TeamTable 
        admins={admins} 
        // onDeleteUser={handleDeleteUser}
        onRefresh={loadAdmins}
        //props passed to AdminTableRow for delete functionality
        setSelectedUser={setSelectedUser}
        setShowDeleteModal={setShowDeleteModal}
        setShowEditModal={setShowEditModal}
      />

      {/* Modals */}
  
      {showEditModal && (
        <EditTeamModal
        // Pass the selected service to the modal as project prop
          team={selectedUser}
          onSave={handleUpdateTeam}
          onClose={() => {
            setShowEditModal(false);
            setSelectedUser(null);
          }}
        />
      )}
    

      {showAddModeratorModal && (
        <AddTeamModal
          setReloadAdmins={setReloadAdmins}
          onAddModerator={handleAddModerator}
          onClose={() => setShowAddModeratorModal(false)}
        />
      )}

      {showDeleteModal && (
        <DeleteAdminConfirmModal
          setReloadAdmins={setReloadAdmins}
          onConfirm={handleDeleteAdmin}
          user={selectedUser}
          onClose={() => setShowDeleteModal(false)}
        />
      )}
    </div>
  );
}
