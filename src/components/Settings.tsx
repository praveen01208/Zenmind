import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  Calendar, 
  Camera,
  Save,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { FloatingBackButton } from './FloatingBackButton';
import { Animated3DBackground, PageTransition3D } from './3DGraphics';
import { FloatingSticker, SparkleEffect } from './DecorativeElements';
import { HappyCharacter } from './AnimeCharacters';
import { toast } from 'sonner';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface SettingsProps {
  onBack: () => void;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
  profileImage: string;
}

export function Settings({ onBack }: SettingsProps) {
  const [currentUser] = useLocalStorage<any>('currentUser', null);
  const [profile, setProfile] = useLocalStorage<UserProfile>('userProfile', {
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    profileImage: ''
  });

  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [tempProfile, setTempProfile] = useState(profile);
  const [profileImagePreview, setProfileImagePreview] = useState(profile.profileImage);

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    setTempProfile(profile);
    setProfileImagePreview(profile.profileImage);
  }, [profile, editMode]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setProfileImagePreview(result);
        setTempProfile({ ...tempProfile, profileImage: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    // Validation
    if (!tempProfile.name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (!tempProfile.email.trim() || !tempProfile.email.includes('@')) {
      toast.error('Valid email is required');
      return;
    }
    if (tempProfile.phone && !/^\+?[\d\s-()]+$/.test(tempProfile.phone)) {
      toast.error('Invalid phone number format');
      return;
    }

    setProfile(tempProfile);
    setEditMode(false);
    toast.success('Profile updated successfully! 💜', {
      duration: 3000,
    });
  };

  const handleChangePassword = () => {
    // Validation
    if (!passwordData.currentPassword) {
      toast.error('Current password is required');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    // In a real app, you would verify the current password and update it
    toast.success('Password updated successfully! 🔐', {
      duration: 3000,
    });
    setPasswordMode(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setProfileImagePreview(profile.profileImage);
    setEditMode(false);
  };

  const handleCancelPassword = () => {
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setPasswordMode(false);
  };

  return (
    <PageTransition3D>
      <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24 pb-8 overflow-hidden">
        <Animated3DBackground />
        <FloatingBackButton onBack={onBack} label="Back to Dashboard" onHome={onBack} />

        {/* Decorative elements */}
        <FloatingSticker emoji="⚙️" className="absolute top-20 right-20" delay={0} />
        <FloatingSticker emoji="💜" className="absolute bottom-40 left-20" delay={1} />
        <FloatingSticker emoji="✨" className="absolute top-1/2 right-10" delay={1.5} />
        <SparkleEffect className="absolute top-1/4 left-1/4 w-16 opacity-20" />

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="mb-4 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Settings & Profile
            </h1>
            <p className="text-gray-600 text-lg">
              Manage your account and preferences
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Profile Picture & Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <Card className="border-2 border-purple-100 shadow-lg">
                  <CardContent className="p-6">
                    {/* Profile Picture */}
                    <div className="text-center mb-6">
                      <div className="relative inline-block">
                        <motion.div
                          className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center border-4 border-white shadow-lg"
                          whileHover={{ scale: 1.05 }}
                        >
                          {profileImagePreview ? (
                            <img 
                              src={profileImagePreview} 
                              alt="Profile" 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <HappyCharacter />
                            </div>
                          )}
                        </motion.div>
                        
                        {editMode && (
                          <label
                            htmlFor="profile-image"
                            className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:opacity-90 transition-all shadow-lg"
                          >
                            <Camera className="w-5 h-5 text-white" />
                            <input
                              id="profile-image"
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>

                      <h2 className="mt-4 text-xl">{profile.name || 'User'}</h2>
                      <p className="text-gray-600">{profile.email}</p>
                    </div>

                    <Separator className="my-6" />

                    {/* Quick Stats */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Account Status</p>
                          <p className="text-gray-600">Active</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Member Since</p>
                          <p className="text-gray-600">
                            {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
            </motion.div>

            {/* Right Column - Profile Details & Password */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              {/* Profile Information Card */}
              <Card className="border-2 border-purple-100 shadow-lg mb-6">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5 text-purple-500" />
                        Profile Information
                      </CardTitle>
                      {!editMode && (
                        <Button
                          onClick={() => setEditMode(true)}
                          variant="outline"
                          className="border-purple-300 text-purple-700 hover:bg-purple-50"
                        >
                          Edit Profile
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Name */}
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="name"
                          value={tempProfile.name}
                          onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                          disabled={!editMode}
                          className="pl-10"
                          placeholder="Enter your full name"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          value={tempProfile.email}
                          onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
                          disabled={!editMode}
                          className="pl-10"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="phone"
                          type="tel"
                          value={tempProfile.phone}
                          onChange={(e) => setTempProfile({ ...tempProfile, phone: e.target.value })}
                          disabled={!editMode}
                          className="pl-10"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    {/* Gender */}
                    <div>
                      <Label htmlFor="gender">Gender</Label>
                      <Select 
                        value={tempProfile.gender} 
                        onValueChange={(value) => setTempProfile({ ...tempProfile, gender: value })}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="gender">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="non-binary">Non-Binary</SelectItem>
                          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <Label htmlFor="dob">Date of Birth</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          id="dob"
                          type="date"
                          value={tempProfile.dateOfBirth}
                          onChange={(e) => setTempProfile({ ...tempProfile, dateOfBirth: e.target.value })}
                          disabled={!editMode}
                          className="pl-10"
                          max={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {editMode && (
                      <div className="flex gap-3 pt-4">
                        <Button
                          onClick={handleSaveProfile}
                          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Save Changes
                        </Button>
                        <Button
                          onClick={handleCancel}
                          variant="outline"
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

              {/* Password Card */}
              <Card className="border-2 border-purple-100 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Lock className="w-5 h-5 text-purple-500" />
                        Security
                      </CardTitle>
                      {!passwordMode && (
                        <Button
                          onClick={() => setPasswordMode(true)}
                          variant="outline"
                          className="border-purple-300 text-purple-700 hover:bg-purple-50"
                        >
                          Change Password
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {!passwordMode ? (
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-green-800">Password Protected</p>
                            <p className="text-sm text-green-700 mt-1">
                              Your account is secured with a strong password. Change it regularly for better security.
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Current Password */}
                        <div>
                          <Label htmlFor="current-password">Current Password *</Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              id="current-password"
                              type={showCurrentPassword ? 'text' : 'password'}
                              value={passwordData.currentPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                              className="pl-10 pr-10"
                              placeholder="Enter current password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>

                        {/* New Password */}
                        <div>
                          <Label htmlFor="new-password">New Password *</Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              id="new-password"
                              type={showNewPassword ? 'text' : 'password'}
                              value={passwordData.newPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                              className="pl-10 pr-10"
                              placeholder="Enter new password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
                        </div>

                        {/* Confirm Password */}
                        <div>
                          <Label htmlFor="confirm-password">Confirm New Password *</Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              id="confirm-password"
                              type={showConfirmPassword ? 'text' : 'password'}
                              value={passwordData.confirmPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                              className="pl-10 pr-10"
                              placeholder="Confirm new password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>

                        {/* Warning */}
                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-yellow-800">Important</p>
                              <p className="text-sm text-yellow-700 mt-1">
                                After changing your password, you'll need to log in again with your new credentials.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                          <Button
                            onClick={handleChangePassword}
                            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90"
                          >
                            <Save className="w-4 h-4 mr-2" />
                            Update Password
                          </Button>
                          <Button
                            onClick={handleCancelPassword}
                            variant="outline"
                            className="flex-1"
                          >
                            Cancel
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition3D>
  );
}
