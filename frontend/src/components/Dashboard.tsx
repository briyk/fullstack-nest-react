import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useProfile } from '../hooks/useAuthQueries';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { data: profileData, isLoading, error } = useProfile();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
  }, [isAuthenticated, navigate]);

  React.useEffect(() => {
    if (error) {
      console.error('Failed to fetch profile:', error);
      logout();
      navigate('/signin');
    }
  }, [error, logout, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const profileUser = profileData?.user || user;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                EasyGenerator
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">
                Welcome, {profileUser?.name}!
              </span>
              <button
                onClick={handleLogout}
                className="btn-secondary"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Welcome to the application
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  You have successfully signed in to your account.
                </p>

                {/* User Information Card */}
                <div className="bg-gray-50 rounded-lg p-6 max-w-md mx-auto">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Your Profile Information
                  </h3>
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Name:</span>
                      <span className="text-gray-900">{profileUser?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Email:</span>
                      <span className="text-gray-900">{profileUser?.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">User ID:</span>
                      <span className="text-gray-900 font-mono text-sm">{profileUser?.id}</span>
                    </div>
                    {profileUser?.createdAt && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-700">Member Since:</span>
                        <span className="text-gray-900">
                          {new Date(profileUser.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
