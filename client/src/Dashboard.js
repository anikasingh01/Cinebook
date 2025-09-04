import React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { FaBell, FaTicketAlt, FaPlayCircle, FaCreditCard, FaQuestionCircle, FaCog, FaGift, FaUser, FaSignOutAlt, FaChevronRight } from "react-icons/fa";

const Dashboard = ({ user, onLogout }) => {
    const navigate = useNavigate();
    const location = useLocation();

    if (!user) {
        return (
            <div className="max-w-4xl mx-auto my-8 p-6 bg-secondary text-white rounded-lg shadow-lg text-center">
                <h2 className="text-3xl font-bebas tracking-widest text-accent">Access Denied</h2>
                <p className="mt-4">Please log in to view your dashboard.</p>
            </div>
        );
    }

    const handleSignOut = () => {
        onLogout();
        navigate("/auth");
    };
    
    // New handler for the Edit Profile button
    const handleEditProfile = () => {
        navigate("/dashboard/edit-profile");
    };

    const menuItems = [
        { name: "Notifications", path: "/dashboard/notifications", icon: FaBell },
        { name: "Your Orders", path: "/dashboard/orders", icon: FaTicketAlt, subtext: "View all your bookings & purchases" },
        { name: "Stream Library", path: "/dashboard/stream-library", icon: FaPlayCircle, subtext: "Rented & Purchased Movies" },
        { name: "Play Credit Card", path: "/dashboard/credit-card", icon: FaCreditCard, subtext: "View your Play Credit Card details and offers" },
        { name: "Help & Support", path: "/dashboard/help", icon: FaQuestionCircle, subtext: "View commonly asked queries and Chat" },
        { name: "Accounts & Settings", path: "/dashboard/settings", icon: FaCog, subtext: "Location, Payments, Permissions & More" },
        { name: "Rewards", path: "/dashboard/rewards", icon: FaGift, subtext: "View your rewards & unlock new ones" },
        { name: "BookAChange", path: "/dashboard/book-a-change", icon: FaTicketAlt },
    ];

    return (
        <div className="max-w-7xl mx-auto flex h-full">
            {/* Left Sidebar Menu */}
            <div className="w-80 flex-shrink-0 bg-secondary text-white rounded-lg shadow-lg p-4 mr-8 overflow-y-auto">
                <div className="flex items-center justify-between border-b border-gray-700 pb-3 mb-3">
                    <div className="flex items-center">
                        <FaUser className="text-gray-400 text-xl mr-2" />
                        <h2 className="text-lg font-semibold">{`Hi ${user.name}`}</h2>
                    </div>
                    <button onClick={handleEditProfile} className="text-accent hover:text-red-500 text-sm focus:outline-none">
                        Edit Profile &gt;
                    </button>
                </div>

                <nav className="space-y-1">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => navigate(item.path)}
                            className={`flex items-center justify-between w-full py-2 px-3 rounded-md transition-colors duration-200 focus:outline-none ${location.pathname === item.path ? 'bg-primary text-white' : 'hover:bg-primary text-gray-300'}`}
                        >
                            <div className="flex items-center">
                                <item.icon className="text-gray-400 mr-3" />
                                <div>
                                    <span>{item.name}</span>
                                    {item.subtext && <p className="text-xs text-gray-500">{item.subtext}</p>}
                                </div>
                            </div>
                            <FaChevronRight className="text-gray-500" />
                        </button>
                    ))}
                </nav>

                <div className="border-t border-gray-700 pt-3 mt-3">
                    <button onClick={handleSignOut} className="flex items-center justify-center w-full py-2 px-3 rounded-md bg-accent hover:bg-red-700 text-white font-semibold transition-colors duration-200 focus:outline-none">
                        <FaSignOutAlt className="mr-2" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>

            {/* Right Content Area */}
            <div className="flex-1 bg-secondary text-white rounded-lg shadow-lg">
                {/* This is where the nested route content will be rendered */}
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;