import React, { useState, useEffect } from 'react';

const EditProfilePage = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Load user data from localStorage on component mount
        const storedUser = JSON.parse(localStorage.getItem('user')) || {};
        setName(storedUser.name || '');
        setPhone(storedUser.phone || '');
        setDob(storedUser.dob || '');
    }, []);

    const handleSaveProfile = (e) => {
        e.preventDefault();
        setMessage('');

        // Simulate updating user data in localStorage
        const storedUser = JSON.parse(localStorage.getItem('user')) || {};
        const updatedUser = {
            ...storedUser,
            name,
            phone,
            dob,
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        setMessage('Profile updated successfully!');
    };

    const handleChangePassword = (e) => {
        e.preventDefault();
        setMessage('');

        if (newPassword !== confirmPassword) {
            setMessage('Passwords do not match.');
            return;
        }

        // Simulate changing password (you'd typically call an API here)
        // For this example, we'll just log it and show a success message
        console.log('Password changed:', newPassword);
        setMessage('Password changed successfully!');
        setNewPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="p-8 bg-secondary rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-white">Edit Profile</h2>

            {message && (
                <div className={`p-4 mb-4 rounded-md ${message.includes('successfully') ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                    {message}
                </div>
            )}

            {/* Profile Information Form */}
            <form onSubmit={handleSaveProfile} className="space-y-6">
                <div className="space-y-2">
                    <label className="block text-gray-400 font-semibold">Name</label>
                    <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-accent" 
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-gray-400 font-semibold">Phone Number</label>
                    <input 
                        type="text" 
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-accent" 
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-gray-400 font-semibold">Date of Birth</label>
                    <input 
                        type="date" 
                        value={dob} 
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800 text-white rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-accent" 
                    />
                </div>
                <button type="submit" className="w-full py-3 px-4 rounded-md bg-accent hover:bg-red-700 text-white font-semibold transition-colors duration-200">
                    Save Profile
                </button>
            </form>

            {/* Change Password Form */}
            <div className="mt-8 pt-8 border-t border-gray-700">
                <h3 className="text-2xl font-bold mb-4 text-white">Change Password</h3>
                <form onSubmit={handleChangePassword} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-gray-400 font-semibold">New Password</label>
                        <input 
                            type="password" 
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-800 text-white rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-accent" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-gray-400 font-semibold">Confirm New Password</label>
                        <input 
                            type="password" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-800 text-white rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-accent" 
                        />
                    </div>
                    <button type="submit" className="w-full py-3 px-4 rounded-md bg-accent hover:bg-red-700 text-white font-semibold transition-colors duration-200">
                        Change Password
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditProfilePage;