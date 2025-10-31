// app/help/page.tsx
"use client"
import React, { useState } from 'react';
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";

export default function HelpPage() {
  const [activeCategory, setActiveCategory] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'general', name: '常见问题', icon: '❓' },
    { id: 'account', name: '账户管理', icon: '👤' },
    { id: 'payment', name: '支付问题', icon: '💳' },
    { id: 'technical', name: '技术支持', icon: '⚙️' }
  ];

  const faqs = [
    {
      id: 1,
      category: 'general',
      question: '如何注册账户？',
      answer: '您可以通过点击页面右上角的"注册"按钮，填写必要信息完成账户注册。'
    },
    {
      id: 2,
      category: 'general',
      question: '忘记密码怎么办？',
      answer: '在登录页面点击"忘记密码"，输入您的邮箱地址，我们将发送重置链接到您的邮箱。'
    },
    {
      id: 3,
      category: 'account',
      question: '如何修改个人信息？',
      answer: '登录后进入个人资料页面，点击"编辑资料"按钮即可修改您的个人信息。'
    },
    {
      id: 4,
      category: 'payment',
      question: '支持哪些支付方式？',
      answer: '我们支持支付宝、微信支付、银行卡等多种支付方式。'
    },
    {
      id: 5,
      category: 'technical',
      question: '遇到技术问题如何解决？',
      answer: '您可以查看我们的技术文档，或联系客服获取技术支持。'
    }
  ];

  const filteredFaqs = faqs.filter(faq =>
    (activeCategory === 'all' || faq.category === activeCategory) &&
    (faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
     faq.answer.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen  py-8 px-4">
      <div className="max-w-6xl mx-auto -mt-6">
        {/* 搜索框 */}
        <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg mb-8">
          <CardBody className="p-6">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索帮助文档..."
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </CardBody>
        </Card>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* 分类导航 */}
          <div className="lg:w-1/4">
            <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg sticky top-8">
              <CardBody className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">帮助分类</h3>
                <nav className="space-y-2">
                  <button
                    onClick={() => setActiveCategory('all')}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${
                      activeCategory === 'all' 
                        ? 'bg-cyan-900/30 text-cyan-400' 
                        : 'text-gray-300 hover:bg-gray-700/50'
                    }`}
                  >
                    <span>📋</span>
                    <span>全部问题</span>
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${
                        activeCategory === category.id 
                          ? 'bg-cyan-900/30 text-cyan-400' 
                          : 'text-gray-300 hover:bg-gray-700/50'
                      }`}
                    >
                      <span>{category.icon}</span>
                      <span>{category.name}</span>
                    </button>
                  ))}
                </nav>
              </CardBody>
            </Card>
          </div>

          {/* FAQ内容 */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">
                {activeCategory === 'all' ? '全部问题' : categories.find(c => c.id === activeCategory)?.name}
                <span className="text-gray-400 text-lg ml-2">({filteredFaqs.length})</span>
              </h2>
            </div>

            {filteredFaqs.length > 0 ? (
              <div className="space-y-4">
                {filteredFaqs.map((faq) => (
                  <Card
                    key={faq.id}
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg hover:border-cyan-500/30 transition-all"
                  >
                    <CardBody className="p-6">
                      <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                      <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                    </CardBody>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg">
                <CardBody className="p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-700/50 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-white mb-2">未找到相关问题</h3>
                  <p className="text-gray-400 mb-6">没有找到与"{searchQuery}"相关的帮助内容</p>
                  <Button
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500"
                    onClick={() => setSearchQuery('')}
                  >
                    清除搜索
                  </Button>
                </CardBody>
              </Card>
            )}
          </div>
        </div>

        {/* 联系客服卡片 */}
        <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg mt-12">
          <CardBody className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">仍需要帮助？</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              如果您没有找到问题的答案，请联系我们的客服团队，我们将竭诚为您服务
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500"
              >
                在线客服
              </Button>
              <Button
                variant="bordered"
                className="border-gray-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400"
              >
                发送邮件
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
