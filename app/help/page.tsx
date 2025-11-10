// app/help/page.tsx
"use client"
import React, {useState} from 'react';
import {Card, CardBody} from "@heroui/card";
import {Button} from "@heroui/button";

export default function HelpPage() {
    const [activeCategory, setActiveCategory] = useState('general');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        {id: 'account', name: '登录说明', icon: '👤'},
        {id: 'payment', name: '支付说明', icon: '💳'},
        {id: 'technical', name: '联系客服', icon: '⚙️'}
    ];

    const faqs = [
        {
            id: 1,
            category: 'account',
            question: '🔐 如何登录青云选岗？',
            answer: '青云选岗目前仅支持通过 支付宝扫码登录，无需注册账号，快速安全。\n' +
                '✅ 登录步骤：\n' +
                '1. 点击页面右上角【登录】按钮\n' +
                '2. 使用支付宝扫描弹出的二维码\n' +
                '3. 登录成功后将自动跳转回首页\n' +
                '💡 温馨提示：请确保您的支付宝已登录，且扫码权限已开启。'
        },
        {
            id: 2,
            category: 'payment',
            question: '💳 如何开通会员服务？',
            answer: '青云选岗会员服务仅支持 支付宝在线扫码支付，支付过程安全便捷。\n' +
                '✅ 支付流程：\n' +
                '1. 在会员页面选择所需套餐\n' +
                '2. 点击【立即开通】按钮\n' +
                '3. 使用支付宝扫描二维码完成支付\n' +
                '4. 支付成功后会员权益将自动生效\n' +
                '💡 注意事项：暂不支持微信、银行卡或其他支付方式。'
        },
        {
            id: 3,
            category: 'technical',
            question: '📞 遇到问题怎么办？',
            answer: '如您在使用过程中遇到任何问题（如无法登录、支付失败、功能异常等），欢迎通过以下方式联系我们：\n' +
                '✅ 添加客服微信：青云客服助手   请备注“选岗问题 + 手机号”，我们将在工作时间内尽快回复您。\n' +
                '🕒 客服时间：工作日 9:00–18:00 📬 也可发送邮件至：support@gongkao.me'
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
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">
                        <span>🛠 </span>
                        <span
                            className="bg-gradient-to-r from-yellow-200 via-orange-200 to-pink-300 bg-clip-text text-transparent">
                        使用指南 | 青云选岗帮助中心
                    </span>
                    </h1>
                </div>
                {/* 搜索框 */}
                <Card
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg mb-8">
                    <CardBody className="p-6">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="搜索帮助文档..."
                                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none"
                                 stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                        </div>
                    </CardBody>
                </Card>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* 分类导航 */}
                    <div className="lg:w-1/4">
                        <Card
                            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg sticky top-8">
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
                            <Card
                                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg">
                                <CardBody className="p-12 text-center">
                                    <div
                                        className="w-16 h-16 rounded-full bg-gray-700/50 flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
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
                <div className="text-center text-gray-400 text-sm mt-4">
                    🔒 我们承诺保护您的隐私信息，所有登录与支付行为均通过支付宝官方接口完成。
                </div>

                {/* 联系客服卡片 */}
                <Card
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg mt-12">
                    <CardBody className="p-8 text-center">
                        <div
                            className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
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
