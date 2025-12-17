import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { usersAPI } from '../services/apiService';
import { authService } from '../services/authService';

const ProfilePage = () => {

  const user = authService.getCurrentUser()
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  const joinedDate = new Date(currentUser?.createdAt)

  useEffect(() => {
    const fetchUser = async () => {
      const data = await usersAPI.getById(user.id);
      setCurrentUser(data);
      setLoading(false);
    };
    fetchUser();
  }, [user.id]);

  if(loading) return <p>Loading...</p>

  return (
    <div className='d-flex ps-3 justify-content-center align-items-center mt-1 mb-0'>
      <div>
        <h1 className='text-center'>Profile</h1>
        <p className='fs-5 mt-3'><b>Name:</b> {currentUser?.name}</p>
        <p className='fs-5'><b>Email:</b> {currentUser?.email}</p>
        <p className='fs-5'><b>Role:</b> {currentUser?.role}</p>
        <p className='fs-5 mb-0'><b>Member Since:</b> {`${joinedDate.getDate()} ${joinedDate.toLocaleString("en-IN", {month: "short"})} ${joinedDate.getFullYear()}`}</p>
      </div>
    </div>
  )
}

export default ProfilePage