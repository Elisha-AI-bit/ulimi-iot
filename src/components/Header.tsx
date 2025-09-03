import React from 'react';
import { Wifi, Leaf } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Leaf className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Ulimi IoT Smart Management</h1>
            <p className="text-green-100 text-sm">Intelligent farm and home automation</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white/20 px-3 py-2 rounded-full">
            <Wifi className="w-4 h-4" />
            <span className="text-sm font-medium">Online</span>
          </div>
          <div className="text-right">
            <p className="text-sm text-green-100">Last updated</p>
            <p className="text-sm font-semibold">9:47:31 AM</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;