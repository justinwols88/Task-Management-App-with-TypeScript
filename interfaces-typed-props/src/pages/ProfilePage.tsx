import Profile from '../components/auth/Profile';

const ProfilePage = () => {
  return (
    <div className="page profile-page">
      <div className="page-header">
        <h1>👤 Profile</h1>
        <p>Your account information</p>
      </div>
      <Profile />
    </div>
  );
};

export default ProfilePage;
