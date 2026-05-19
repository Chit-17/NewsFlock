import React, { useState, useEffect } from 'react';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [savedCount, setSavedCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    const [message, setMessage] = useState({ type: '', text: '' });

    const fetchUserDetails = async () => {
        try {
            // Fetch User info
            const userResponse = await fetch("http://localhost:5000/api/auth/getuser", {
                method: 'POST',
                headers: {
                    'auth-token': localStorage.getItem('token')
                }
            });
            const userData = await userResponse.json();
            setUser(userData);

            // Fetch Saved Articles count
            const savedResponse = await fetch("http://localhost:5000/api/articles/saved", {
                method: 'GET',
                headers: {
                    'auth-token': localStorage.getItem('token')
                }
            });
            const savedData = await savedResponse.json();
            if (Array.isArray(savedData)) {
                setSavedCount(savedData.length);
            }
            setLoading(false);
        } catch (error) {
            console.error("Error loading profile data: ", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        document.title = "User Profile - NewsFlock";
        fetchUserDetails();
    }, []);

    const handlePasswordChange = (e) => {
        setPasswords({ ...passwords, [e.target.name]: e.target.value });
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (passwords.newPassword !== passwords.confirmPassword) {
            setMessage({ type: 'danger', text: 'New passwords do not match' });
            return;
        }

        if (passwords.newPassword.length < 5) {
            setMessage({ type: 'danger', text: 'Password must be at least 5 characters long' });
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/auth/changepassword", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': localStorage.getItem('token')
                },
                body: JSON.stringify({
                    oldPassword: passwords.oldPassword,
                    newPassword: passwords.newPassword
                })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                setMessage({ type: 'success', text: 'Password updated successfully!' });
                setPasswords({ oldPassword: '', newPassword: '', confirmPassword: '' });
            } else {
                setMessage({ type: 'danger', text: data.error || 'Failed to update password' });
            }
        } catch (error) {
            setMessage({ type: 'danger', text: 'Server error, please try again later.' });
        }
    };

    // Helper to get user initials
    const getInitials = (name) => {
        if (!name) return 'U';
        const parts = name.split(' ');
        return parts.map(p => p.charAt(0).toUpperCase()).slice(0, 2).join('');
    };

    if (loading) {
        return (
            <div className="content-wrapper text-center">
                <div className="spinner-container">
                    <div className="spinner-ring"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="content-wrapper">
            <h1 className="category-title">User Profile</h1>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5 my-3">
                        <div className="auth-card" style={{ height: 'auto', minHeight: 'unset' }}>
                            <div className="text-center mb-4">
                                <div className="profile-avatar">
                                    {getInitials(user?.name)}
                                </div>
                                <h3 className="mt-3" style={{ color: 'var(--text-primary)' }}>{user?.name}</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>{user?.email}</p>
                            </div>
                            <hr style={{ borderColor: 'var(--border-color)' }} />
                            <div className="mt-3" style={{ color: 'var(--text-secondary)' }}>
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Joined Date:</span>
                                    <span style={{ color: 'var(--text-primary)' }}>
                                        {user?.date ? new Date(user.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                                    </span>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <span>Saved Articles:</span>
                                    <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>{savedCount}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 my-3">
                        <div className="auth-card" style={{ height: 'auto', minHeight: 'unset' }}>
                            <h4 className="mb-4" style={{ color: 'var(--text-primary)' }}>Change Password</h4>
                            {message.text && (
                                <div className={`alert alert-${message.type}`} role="alert">
                                    {message.text}
                                </div>
                            )}
                            <form onSubmit={handlePasswordSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="oldPassword" className="form-label">Old Password</label>
                                    <input 
                                        type="password" 
                                        className="custom-input" 
                                        id="oldPassword" 
                                        name="oldPassword" 
                                        value={passwords.oldPassword} 
                                        onChange={handlePasswordChange} 
                                        required 
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="newPassword" className="form-label">New Password</label>
                                    <input 
                                        type="password" 
                                        className="custom-input" 
                                        id="newPassword" 
                                        name="newPassword" 
                                        value={passwords.newPassword} 
                                        onChange={handlePasswordChange} 
                                        minLength={5} 
                                        required 
                                    />
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
                                    <input 
                                        type="password" 
                                        className="custom-input" 
                                        id="confirmPassword" 
                                        name="confirmPassword" 
                                        value={passwords.confirmPassword} 
                                        onChange={handlePasswordChange} 
                                        minLength={5} 
                                        required 
                                    />
                                </div>
                                <button type="submit" className="custom-btn">Update Password</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
