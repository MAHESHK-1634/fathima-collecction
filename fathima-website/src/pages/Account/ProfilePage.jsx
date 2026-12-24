import { useState } from 'react';
import { Camera } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, isValidIndianMobile } from '../../utils/validators';
import AccountLayout from '../../components/account/AccountLayout';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [mobile, setMobile] = useState(user?.mobile || '');
  const [photo, setPhoto] = useState(user?.photo || '/images/prod-cream-top.jpg');

  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result || photo));
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) return showToast('Name cannot be empty.', 'error');
    if (!isValidEmail(email)) return showToast('Enter a valid email address.', 'error');
    if (!isValidIndianMobile(mobile)) return showToast('Enter a valid 10-digit Indian mobile.', 'error');
    updateProfile({ name: name.trim(), email: email.trim(), mobile: mobile.trim(), photo });
    showToast('Profile details updated', 'success');
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!currentPass || newPass.length < 6) {
      return showToast('Enter current password and a new password (min 6 chars).', 'error');
    }
    setCurrentPass('');
    setNewPass('');
    showToast('Password updated successfully (demo)', 'success');
  };

  return (
    <AccountLayout title="My Profile">
      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-6"
      >
        <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C]">Profile Information</h1>

        <div className="flex flex-wrap items-center gap-5">
          <img
            src={photo}
            alt={name}
            className="w-20 h-20 rounded-full object-cover object-top border-2 border-[#EFE2D5]"
          />
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-xs font-semibold text-[#7A4A22] cursor-pointer hover:border-[#D2622A]">
            <Camera className="w-4 h-4 text-[#D2622A]" />
            <span>Change Photo</span>
            <input type="file" accept="image/*" onChange={handlePhotoChange} className="sr-only" />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Mobile Number</label>
            <input
              type="tel"
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-7 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[44px]"
        >
          Save Profile Changes
        </button>
      </form>

      <form
        onSubmit={handlePasswordChange}
        className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-5"
      >
        <h2 className="font-serif text-2xl text-[#1C1C1C]">Change Password</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={currentPass}
              onChange={(e) => setCurrentPass(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">New Password</label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Min 6 characters"
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-sm font-medium min-h-[44px]"
        >
          Update Password
        </button>
      </form>
    </AccountLayout>
  );
}
