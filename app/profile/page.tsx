'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme-toggle';

export default function ProfilePage() {
  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [showResponsibleGamingModal, setShowResponsibleGamingModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [twoFASettings, setTwoFASettings] = useState({ enabled: false, method: 'sms' });
  const [gamingLimits, setGamingLimits] = useState({ 
    dailyLimit: 5000, 
    weeklyLimit: 20000, 
    sessionTimeout: 60 
  });
  const [privacySettings, setPrivacySettings] = useState({
    showProfile: true,
    showStats: false,
    allowMessages: true,
  });

  const [userData, setUserData] = useState({
    name: 'John Player',
    email: 'player@gamehub.com',
    phone: '+91 98765 43210',
    memberId: 'GH-2024-001',
    joinDate: 'January 15, 2024',
    totalBets: 245,
    totalWins: 127,
    winRate: '51.8%',
    totalProfit: '₹2,450',
  });
  
  const [editForm, setEditForm] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
  });

  const [stats] = useState([
    { label: 'Total Bets', value: userData.totalBets, icon: '🎯' },
    { label: 'Total Wins', value: userData.totalWins, icon: '🏆' },
    { label: 'Win Rate', value: userData.winRate, icon: '📊' },
    { label: 'Total Profit', value: userData.totalProfit, icon: '💰' },
  ]);

  const handleEditClick = () => {
    setEditForm({
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
    });
    setShowEditModal(true);
  };

  const handleSaveProfile = () => {
    if (!editForm.name.trim() || !editForm.email.trim() || !editForm.phone.trim()) {
      alert('Please fill all fields');
      return;
    }
    setUserData({
      ...userData,
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
    });
    localStorage.setItem('userEmail', editForm.email);
    setShowEditModal(false);
    alert('Profile updated successfully!');
  };

  const handleChangePassword = () => {
    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
      alert('Please fill all password fields');
      return;
    }
    if (passwordForm.new !== passwordForm.confirm) {
      alert('New passwords do not match');
      return;
    }
    if (passwordForm.new.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    localStorage.setItem('userPassword', passwordForm.new);
    setShowPasswordModal(false);
    setPasswordForm({ current: '', new: '', confirm: '' });
    alert('Password changed successfully!');
  };

  const handleEnable2FA = () => {
    setTwoFASettings({ ...twoFASettings, enabled: !twoFASettings.enabled });
    alert(`Two-Factor Authentication ${!twoFASettings.enabled ? 'enabled' : 'disabled'}!`);
    setShow2FAModal(false);
  };

  const handleSaveGamingLimits = () => {
    if (gamingLimits.dailyLimit <= 0 || gamingLimits.weeklyLimit <= 0) {
      alert('Please enter valid amounts');
      return;
    }
    localStorage.setItem('gamingLimits', JSON.stringify(gamingLimits));
    alert('Responsible gaming limits updated!');
    setShowResponsibleGamingModal(false);
  };

  const handleSavePrivacySettings = () => {
    localStorage.setItem('privacySettings', JSON.stringify(privacySettings));
    alert('Privacy settings updated!');
    setShowPrivacyModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-foreground flex items-center gap-2">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border-2 border-primary">
              <Image src="/logo.jpg" alt="GameHub" fill className="object-cover" />
            </div>
            GameHub
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-4xl flex-shrink-0">
              👤
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">{userData.name}</h1>
              <div className="space-y-1 text-muted-foreground">
                <p className="text-sm">📧 {userData.email}</p>
                <p className="text-sm">📱 {userData.phone}</p>
                <p className="text-sm">🆔 Member ID: {userData.memberId}</p>
                <p className="text-sm">📅 Joined: {userData.joinDate}</p>
              </div>
            </div>

            {/* Edit Button */}
            <button 
              onClick={handleEditClick}
              className="px-6 py-2 bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg font-semibold transition-colors"
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-6 text-center">
              <p className="text-3xl mb-2">{stat.icon}</p>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Account Settings */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Account Settings</h2>

          <div className="space-y-4">
            {/* Change Password */}
            <button 
              onClick={() => setShowPasswordModal(true)}
              className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors w-full text-left"
            >
              <div>
                <p className="font-semibold text-foreground">Change Password</p>
                <p className="text-sm text-muted-foreground">Update your password</p>
              </div>
              <span className="text-2xl">→</span>
            </button>

            {/* Two-Factor Auth */}
            <button 
              onClick={() => setShow2FAModal(true)}
              className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors w-full text-left"
            >
              <div>
                <p className="font-semibold text-foreground">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Enhance your account security</p>
              </div>
              <span className={`text-2xl ${twoFASettings.enabled ? 'text-green-400' : ''}`}>
                {twoFASettings.enabled ? '✓' : '→'}
              </span>
            </button>

            {/* Responsible Gaming */}
            <button 
              onClick={() => setShowResponsibleGamingModal(true)}
              className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors w-full text-left"
            >
              <div>
                <p className="font-semibold text-foreground">Responsible Gaming</p>
                <p className="text-sm text-muted-foreground">Set betting limits and tools</p>
              </div>
              <span className="text-2xl">→</span>
            </button>

            {/* Privacy Settings */}
            <button 
              onClick={() => setShowPrivacyModal(true)}
              className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors w-full text-left"
            >
              <div>
                <p className="font-semibold text-foreground">Privacy Settings</p>
                <p className="text-sm text-muted-foreground">Control your data and visibility</p>
              </div>
              <span className="text-2xl">→</span>
            </button>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Recent Transactions</h2>

          <div className="space-y-3">
            {[
              { type: 'Deposit', amount: '+₹5,000', date: '2 hours ago', status: 'Success' },
              { type: 'Bet Won', amount: '+₹2,450', date: '5 hours ago', status: 'Success' },
              { type: 'Withdrawal', amount: '-₹1,000', date: '1 day ago', status: 'Pending' },
              { type: 'Deposit', amount: '+₹10,000', date: '3 days ago', status: 'Success' },
            ].map((txn, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <p className="font-semibold text-foreground">{txn.type}</p>
                  <p className="text-sm text-muted-foreground">{txn.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${txn.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {txn.amount}
                  </p>
                  <p className={`text-xs ${txn.status === 'Success' ? 'text-green-400' : 'text-yellow-400'}`}>
                    {txn.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            GameHub © 2024 | All rights reserved
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Link href="#" className="text-sm text-primary hover:underline">Privacy Policy</Link>
            <Link href="#" className="text-sm text-primary hover:underline">Terms of Service</Link>
            <Link href="#" className="text-sm text-primary hover:underline">Contact Support</Link>
          </div>
        </div>
      </main>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Change Password</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Current Password</label>
                <input
                  type="password"
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">New Password</label>
                <input
                  type="password"
                  value={passwordForm.new}
                  onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={passwordForm.confirm}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setPasswordForm({ current: '', new: '', confirm: '' });
                }}
                className="flex-1 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleChangePassword}
                className="flex-1 py-2 bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg font-semibold transition-colors"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Two-Factor Authentication Modal */}
      {show2FAModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Two-Factor Authentication</h2>

            <div className="bg-muted rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-foreground">Enable 2FA</p>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={twoFASettings.enabled}
                    onChange={(e) => setTwoFASettings({ ...twoFASettings, enabled: e.target.checked })}
                    className="w-5 h-5 cursor-pointer"
                  />
                </label>
              </div>

              {twoFASettings.enabled && (
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Verification Method</label>
                  <select
                    value={twoFASettings.method}
                    onChange={(e) => setTwoFASettings({ ...twoFASettings, method: e.target.value })}
                    className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                  >
                    <option value="sms">SMS</option>
                    <option value="email">Email</option>
                    <option value="app">Authenticator App</option>
                  </select>
                </div>
              )}
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-sm text-foreground">Two-Factor Authentication adds an extra layer of security to your account by requiring a second form of verification.</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShow2FAModal(false)}
                className="flex-1 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEnable2FA}
                className="flex-1 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
              >
                {twoFASettings.enabled ? 'Enable' : 'Disable'} 2FA
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Responsible Gaming Modal */}
      {showResponsibleGamingModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Responsible Gaming</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Daily Limit</label>
                <div className="flex items-center gap-2">
                  <span className="text-foreground">₹</span>
                  <input
                    type="number"
                    value={gamingLimits.dailyLimit}
                    onChange={(e) => setGamingLimits({ ...gamingLimits, dailyLimit: parseInt(e.target.value) })}
                    className="flex-1 bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Weekly Limit</label>
                <div className="flex items-center gap-2">
                  <span className="text-foreground">₹</span>
                  <input
                    type="number"
                    value={gamingLimits.weeklyLimit}
                    onChange={(e) => setGamingLimits({ ...gamingLimits, weeklyLimit: parseInt(e.target.value) })}
                    className="flex-1 bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Session Timeout (minutes)</label>
                <input
                  type="number"
                  value={gamingLimits.sessionTimeout}
                  onChange={(e) => setGamingLimits({ ...gamingLimits, sessionTimeout: parseInt(e.target.value) })}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <p className="text-sm text-foreground">Set limits to control your gaming activity and play responsibly.</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowResponsibleGamingModal(false)}
                className="flex-1 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveGamingLimits}
                className="flex-1 py-2 bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg font-semibold transition-colors"
              >
                Save Limits
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Settings Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Privacy Settings</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <p className="font-semibold text-foreground">Show My Profile</p>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings.showProfile}
                    onChange={(e) => setPrivacySettings({ ...privacySettings, showProfile: e.target.checked })}
                    className="w-5 h-5 cursor-pointer"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <p className="font-semibold text-foreground">Share Statistics</p>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings.showStats}
                    onChange={(e) => setPrivacySettings({ ...privacySettings, showStats: e.target.checked })}
                    className="w-5 h-5 cursor-pointer"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <p className="font-semibold text-foreground">Allow Messages</p>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings.allowMessages}
                    onChange={(e) => setPrivacySettings({ ...privacySettings, allowMessages: e.target.checked })}
                    className="w-5 h-5 cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
              <p className="text-sm text-foreground">Control who can see your profile and interact with you.</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="flex-1 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePrivacySettings}
                className="flex-1 py-2 bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg font-semibold transition-colors"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Edit Profile</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="w-full bg-input text-foreground rounded-lg px-4 py-2 border border-border focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="flex-1 py-2 bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg font-semibold transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-sm">
        <div className="max-w-2xl mx-auto px-4 h-20 flex items-center justify-around">
          <Link
            href="/dashboard"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">🏠</span>
            Home
          </Link>
          <Link
            href="/games/color-prediction"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">🎮</span>
            Games
          </Link>
          <Link
            href="/wallet"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">💰</span>
            Wallet
          </Link>
          <Link
            href="/history"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary font-semibold text-xs transition-colors"
          >
            <span className="text-2xl">📋</span>
            History
          </Link>
          <div className="flex flex-col items-center gap-1 text-primary font-semibold text-xs">
            <span className="text-2xl">👤</span>
            Profile
          </div>
        </div>
      </nav>
    </div>
  );
}
