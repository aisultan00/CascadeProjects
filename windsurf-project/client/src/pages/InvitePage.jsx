// client/src/pages/InvitePage.jsx

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import invitesService from '../services/invites.service';
import { FullPageLoader } from '../components/Loader';
import toast from 'react-hot-toast';

/**
 * Page for students to enroll in a course using an invite link.
 */
const InvitePage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const enroll = async () => {
      try {
        await invitesService.enroll(token);
        toast.success('Successfully enrolled!');
        navigate('/dashboard');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to enroll using invite link.');
        setLoading(false);
      }
    };
    enroll();
  }, [token, navigate]);

  if (loading) return <FullPageLoader />;
  
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-red-500 mb-4">Enrollment Failed</h1>
      <p className="text-lg text-muted-foreground">{error}</p>
    </div>
  );
};

export default InvitePage;
