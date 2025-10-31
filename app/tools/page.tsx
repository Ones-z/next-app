// app/tools/page.tsx
"use client"
import React, { useState } from 'react';
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: '全部工具' },
    { id: 'coding', name: '编程助手' },
    { id: 'writing', name: '写作工具' },
    { id: 'design', name: '设计工具' },
    { id: 'productivity', name: '效率工具' }
  ];

  const tools = [
    {
      id: 1,
      name: '代码生成器',
      description: '根据自然语言描述自动生成高质量代码',
      category: 'coding',
      icon: '💻',
      status: 'active'
    },
    {
      id: 2,
      name: '智能调试器',
      description: '自动分析代码错误并提供修复建议',
      category: 'coding',
      icon: '🐛',
      status: 'active'
    },
    {
      id: 3,
      name: '文档编写助手',
      description: '快速生成技术文档和说明文本',
      category: 'writing',
      icon: '📝',
      status: 'beta'
    },
    {
      id: 4,
      name: 'UI设计灵感',
      description: '提供现代化UI设计模板和组件',
      category: 'design',
      icon: '🎨',
      status: 'active'
    },
    {
      id: 5,
      name: '任务管理器',
      description: '智能规划和跟踪项目进度',
      category: 'productivity',
      icon: '📋',
      status: 'new'
    },
    {
      id: 6,
      name: '数据分析器',
      description: '自动化数据处理和可视化报告',
      category: 'productivity',
      icon: '📊',
      status: 'active'
    }
  ];

  const filteredTools = tools.filter(tool =>
    activeCategory === 'all' || tool.category === activeCategory
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'new': return 'bg-green-900/30 text-green-400';
      case 'beta': return 'bg-yellow-900/30 text-yellow-400';
      case 'active': return 'bg-cyan-900/30 text-cyan-400';
      default: return 'bg-gray-700/50 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br py-8 px-4">
      <div className="max-w-7xl mx-auto -mt-6">

        {/* 分类筛选 */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* 工具网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredTools.map((tool) => (
            <Card
              key={tool.id}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg hover:border-cyan-500/30 transition-all group"
            >
              <CardBody className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl">{tool.icon}</div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(tool.status)}`}>
                    {tool.status === 'new' && 'NEW'}
                    {tool.status === 'beta' && 'BETA'}
                    {tool.status === 'active' && 'ACTIVE'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {tool.name}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {tool.description}
                </p>

                <Button
                  className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-cyan-600 hover:to-purple-600 text-white"
                >
                  立即使用
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* 特色功能卡片 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg">
            <CardBody className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-900/30 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">实时协作</h3>
                  <p className="text-gray-400">
                    多人实时协作编辑，共享AI生成结果，提升团队效率
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg">
            <CardBody className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">安全保障</h3>
                  <p className="text-gray-400">
                    企业级安全防护，确保您的数据和代码安全无忧
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* CTA区域 */}
        <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg">
          <CardBody className="p-10 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">开始您的AI之旅</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              立即体验我们的AI工具集，释放无限创造力和生产力
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white px-8 py-3"
              >
                免费试用
              </Button>
              <Button
                variant="bordered"
                className="border-gray-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400 px-8 py-3"
              >
                查看文档
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
