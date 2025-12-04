import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>📋 Task Manager</h1>
        </Link>
        <nav className="header-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/create-task">Create Task</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
