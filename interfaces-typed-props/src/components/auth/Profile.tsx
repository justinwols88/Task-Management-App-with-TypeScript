import { useAuth } from '../../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="profile-empty">
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="profile">
      <div className="profile-header">
        <div className="avatar">
          {user.name?.charAt(0).toUpperCase() || '👤'}
        </div>
        <div className="profile-info">
          <h2>{user.name || 'User'}</h2>
          <p>{user.email}</p>
        </div>
      </div>
      <div className="profile-details">
        <h3>Profile Details</h3>
        <dl>
          <dt>Email:</dt>
          <dd>{user.email}</dd>
          {user.name && (
            <>
              <dt>Name:</dt>
              <dd>{user.name}</dd>
            </>
          )}
        </dl>
      </div>
    </div>
  );
};

export default Profile;
