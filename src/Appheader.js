import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Appheader = () => {
    const [displayusername, setDisplayusername] = useState('');
    const [role, setRole] = useState('');
    const [showmenu, setShowmenu] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [profilePic, setProfilePic] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (location.pathname === '/login' || location.pathname === '/register') {
            setShowmenu(false);
        } else {
            let user = JSON.parse(sessionStorage.getItem("user"));
            if (!user) {
                navigate('/login');
            } else {
                setShowmenu(true);
                setDisplayusername(user.username);
                setRole(user.role);
                setProfilePic(user.profilePic || null); // optional profile pic
            }
        }
    }, [location, navigate]);

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/login');
    };

    const toggleProfileMenu = () => {
        setShowProfileMenu(!showProfileMenu);
    };

    const handleProfilePicChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setProfilePic(reader.result);
            reader.readAsDataURL(file);
        }
    };

    return (
        <>
            {showmenu &&
                <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
                    <div className="container-fluid">
                        <Link className="navbar-brand" to="/">Railway Reservation</Link>

                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav me-auto">

                                <li className="nav-item">
                                    <Link className="nav-link" to="/">Home</Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/about">About</Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/contact">Contact Us</Link>
                                </li>

                                {/* Services Dropdown */}
                                <li className="nav-item dropdown">
                                    <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                                        Services
                                    </span>
                                    <ul className="dropdown-menu">
                                        {role === "user" && (
                                            <>
                                                <li><Link className="dropdown-item" to="/book-ticket">Book Ticket</Link></li>
                                                <li><Link className="dropdown-item" to="/cancel-ticket">Cancel Ticket</Link></li>
                                                <li><Link className="dropdown-item" to="/search-trains">Search Trains</Link></li>
                                                <li><Link className="dropdown-item" to="/ticket-status">Ticket Status</Link></li>
                                            </>
                                        )}
                                        {role === "admin" && (
                                            <>
                                                <li><Link className="dropdown-item" to="/add-train">Add Train</Link></li>
                                                <li><Link className="dropdown-item" to="/approve-tickets">Approve Tickets</Link></li>
                                               <li><Link className="dropdown-item" to="/manage-trains">Manage Trains</Link></li>

                                            </>
                                        )}
                                    </ul>
                                </li>
                            </ul>

                            {/* Right side */}
                            <div className="d-flex align-items-center">
                                <span className="navbar-text me-3">
                                    Welcome <b>{displayusername} ({role})</b>
                                </span>

                                {/* Profile Circle */}
                                <div className="position-relative">
                                    <img
                                        src={profilePic || "/person-icon.png"} // use person icon if no profile picture
                                        alt="Profile"
                                        className="rounded-circle"
                                        style={{ width: '40px', height: '40px', cursor: 'pointer', objectFit: 'cover' }}
                                        onClick={toggleProfileMenu}
                                    />
                                    {showProfileMenu && (
                                        <div className="position-absolute bg-light shadow p-2" style={{ right: 0, top: '50px', minWidth: '150px', zIndex: 1000 }}>
                                            <label className="d-block mb-2" style={{ cursor: 'pointer' }}>
                                                Edit Picture
                                                <input type="file" accept="image/*" onChange={handleProfilePicChange} style={{ display: 'none' }} />
                                            </label>
                                            <Link className="d-block mb-2" to="/edit-profile">Edit Profile</Link>
                                        </div>
                                    )}
                                </div>



                                <button onClick={handleLogout} className="btn btn-sm btn-danger ms-3">Logout</button>
                            </div>
                        </div>
                    </div>
                </nav>
            }
        </>
    );
};

export default Appheader;
