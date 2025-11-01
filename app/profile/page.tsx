// app/profile/page.tsx
"use client"
import React, { useState ,useEffect} from 'react';
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import {useRouter} from "next/navigation"
import {getUserInfoSync} from "@/store/userStore";

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const Router = useRouter();

  // 模拟用户数据
  const userData = {
    name: "张三",
    email: "zhangsan@example.com",
    avatar: "/avatar.jpg",
    joinDate: "2023-01-15",
    lastLogin: "2024-01-15 14:30",
    bio: "前端开发工程师，热爱技术和开源项目。",
    location: "北京",
    website: "https://zhangsan.dev"
  };

  const menuItems = [
    { id: 'profile', label: '个人信息' },
    { id: 'security', label: '安全设置' },
    { id: 'notifications', label: '通知设置' },
    { id: 'billing', label: '账单信息' }
  ];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto -mt-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">个人资料</h1>
          <p className="text-gray-400 mt-2">管理您的个人账户信息</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* 侧边菜单 */}
          <div className="lg:w-1/4">
            <Card className="bg-gray-800/50 border border-gray-700 rounded-xl backdrop-blur-lg">
              <CardBody className="p-0">
                <div className="p-6 border-b border-gray-700">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={userData.avatar}
                        alt="Avatar"
                        className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500/30"
                      />
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{userData.name}</h3>
                      <p className="text-sm text-gray-400">在线</p>
                    </div>
                  </div>
                </div>

                <nav className="py-2">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-colors ${
                        activeTab === item.id 
                          ? 'bg-cyan-900/30 text-cyan-400 border-l-4 border-cyan-400' 
                          : 'text-gray-300 hover:bg-gray-700/50'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>
              </CardBody>
            </Card>
          </div>

          {/* 主内容区域 */}
          <div className="lg:w-3/4">
            <Card className="bg-gray-800/50 border border-gray-700 rounded-xl backdrop-blur-lg">
              <CardBody className="p-6">
                <div className="border-b border-gray-700 pb-4 mb-6">
                  <h2 className="text-2xl font-bold text-white">个人信息</h2>
                  <p className="text-gray-400">更新您的个人资料信息</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 mb-2">姓名</label>
                    <div className="px-4 py-3 bg-gray-700/50 rounded-lg text-white">
                      {userData.name}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">邮箱</label>
                    <div className="px-4 py-3 bg-gray-700/50 rounded-lg text-white">
                      {userData.email}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">位置</label>
                    <div className="px-4 py-3 bg-gray-700/50 rounded-lg text-white">
                      {userData.location}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">网站</label>
                    <div className="px-4 py-3 bg-gray-700/50 rounded-lg text-cyan-400">
                      {userData.website}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-gray-300 mb-2">个人简介</label>
                    <div className="px-4 py-3 bg-gray-700/50 rounded-lg text-white min-h-[100px]">
                      {userData.bio}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-gray-700">
                  <Button
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium rounded-lg px-6 py-2 transition-all"
                  >
                    编辑资料
                  </Button>
                  <Button
                    variant="bordered"
                    className="border-gray-600 text-gray-300 hover:border-gray-500 hover:text-white font-medium rounded-lg px-6 py-2 transition-all"
                  >
                    更改头像
                  </Button>
                </div>
              </CardBody>
            </Card>

            {/* 统计卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <Card className="bg-gray-800/50 border border-gray-700 rounded-xl backdrop-blur-lg">
                <CardBody className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-400">注册时间</p>
                      <p className="text-2xl font-bold text-white mt-1">{userData.joinDate}</p>
                    </div>
                    <div className="p-3 bg-cyan-900/30 rounded-lg">
                      <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <Card className="bg-gray-800/50 border border-gray-700 rounded-xl backdrop-blur-lg">
                <CardBody className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-400">最后登录</p>
                      <p className="text-2xl font-bold text-white mt-1">{userData.lastLogin}</p>
                    </div>
                    <div className="p-3 bg-purple-900/30 rounded-lg">
                      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <Card className="bg-gray-800/50 border border-gray-700 rounded-xl backdrop-blur-lg">
                <CardBody className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-400">项目数量</p>
                      <p className="text-2xl font-bold text-white mt-1">12</p>
                    </div>
                    <div className="p-3 bg-green-900/30 rounded-lg">
                      <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
