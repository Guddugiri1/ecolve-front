"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Package, Heart, Settings, Menu, LogOut, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import useAuthStore from '@/stores/useAuthStore';
import TrackOrderPage from '@/features/orders/track-order/components/order-listing';
import ContainerProvider from '@/providers/ContainerProvider';
import { useRouter } from 'next/navigation';

interface UserProfile {
  name: string;
  email: string;
  role: string;
  user_id: string | null;
}

const ProfilePage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('profile');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const { userInfo,actions:{clearUserInfoAndToken} } = useAuthStore();
  const {push}=useRouter()

  const profile: UserProfile = {
    name: userInfo?.name ?? 'N/A',
    email: userInfo?.email ?? 'N/A',
    role: userInfo?.role ?? 'N/A',
    user_id: userInfo?.user_id ?? null,
  };

  const navItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
  ];
  const handleLogout=()=>{
    clearUserInfoAndToken()
    push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold text-gray-900">My Account</h2>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={activeSection === item.id ? 'default' : 'ghost'}
              className="w-full justify-start text-left cursor-pointer"
              onClick={() => {
                setActiveSection(item.id);
                setIsSidebarOpen(false);
              }}
            >
              <item.icon className="h-5 w-5 mr-2" />
              {item.label}
            </Button>
          ))}
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full cursor-pointer justify-start text-left text-red-600 hover:text-red-700 ouseHover:bg-red-50"
          >
            <LogOut className="h-5 w-5 mr-2" />
            Log Out
          </Button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ">
        <div className="w-full">
          {/* Mobile Sidebar Toggle */}
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden mb-4"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Profile Section */}
          {activeSection === 'profile' && (
            <ContainerProvider>
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold">Profile Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Name</p>
                      <p className="text-gray-700">{profile.name}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-gray-700">{profile.email}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Role</p>
                      <p className="text-gray-700">{profile.role}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">User ID</p>
                      <p className="text-gray-700">{profile.user_id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContainerProvider>
          )}

          {activeSection === 'orders' && (
            <TrackOrderPage />
          )}
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;