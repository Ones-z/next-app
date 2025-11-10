// app/about/page.tsx
import React from 'react';
import {Card, CardBody} from "@heroui/card";

export default function AboutPage() {
    return (
        <div className="min-h-screen py-12 px-4 sm:px-6">
            <div className="max-w-5xl mx-auto -mt-6">
                {/* 公司介绍卡片 */}
                <Card
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-lg shadow-2xl mb-6">
                    <CardBody className="p-8">
                        <div className="flex flex-col md:flex-row gap-8 items-center">
                            <div className="md:w-1/3 flex justify-center">
                                <div
                                    className="w-48 h-48 rounded-full bg-gradient-to-r from-cyan-700/30 to-purple-700/30 flex items-center justify-center">
                                    <div
                                        className="w-40 h-40 rounded-full bg-gray-800 flex items-center justify-center">
                                        <svg className="w-20 h-20 text-cyan-400" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div className="md:w-2/3">
                                <h2 className="text-2xl font-bold text-white mb-4">我们的故事</h2>
                                <p className="text-gray-300 mb-4 leading-relaxed">
                                    我们是一家致力于技术创新的公司，专注于为用户提供卓越的产品和服务。
                                    自成立以来，我们始终坚持用户至上的理念，不断突破技术边界。
                                </p>
                                <p className="text-gray-300 leading-relaxed">
                                    凭借专业的团队和丰富的经验，我们在行业中树立了良好的口碑，
                                    并持续推动行业发展，为客户创造更大价值。
                                </p>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                {/* 使命愿景卡片 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <Card
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-lg shadow-2xl">
                        <CardBody className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-cyan-900/30 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor"
                                         viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-white">🎯 我们的使命</h3>
                            </div>

                            <p className="text-gray-300">
                                用技术赋能每一位求职者，让职业选择更智能、更高效
                            </p>
                        </CardBody>
                    </Card>

                    <Card
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-lg shadow-2xl">
                        <CardBody className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-purple-900/30 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor"
                                         viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-white">🌍 我们的愿景</h3>
                            </div>

                            <p className="text-gray-300">
                                打造领先的智能选岗平台，推动数字化人才匹配生态的可持续发展
                            </p>
                        </CardBody>
                    </Card>
                </div>
                <Card
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-lg shadow-2xl mb-6">
                    <CardBody className="p-8">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-white mb-3 flex items-center justify-center">
                                <span className="mr-2">📬</span> 联系我们
                            </h2>
                            <p className="text-gray-300">如有合作或建议，欢迎通过以下方式与我们联系：</p>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <div
                                className="flex items-center bg-gray-700/50 rounded-xl p-4 hover:bg-gray-700 transition-colors">
                                <div
                                    className="w-10 h-10 rounded-lg bg-cyan-900/30 flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor"
                                         viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">客服微信</p>
                                    <p className="text-white font-medium">青云客服助手</p>
                                </div>
                            </div>

                            <div
                                className="flex items-center bg-gray-700/50 rounded-xl p-4 hover:bg-gray-700 transition-colors">
                                <div
                                    className="w-10 h-10 rounded-lg bg-purple-900/30 flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor"
                                         viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm">邮箱</p>
                                    <p className="text-white font-medium">support@gongkao.me</p>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}
