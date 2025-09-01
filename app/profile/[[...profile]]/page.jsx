import { UserProfile } from "@clerk/nextjs";


const ProfilePage = () => {
  return (
    <div className="flex justify-center items-center min-h-screen py-8 bg-gray-200">
          
          <UserProfile/>
          
        </div>
  );
}
export default ProfilePage;