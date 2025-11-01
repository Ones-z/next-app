// app/membership/page.tsx
"use client"
import React, {useState} from 'react';
import {Card, CardBody, CardFooter} from "@heroui/card";
import {Button} from "@heroui/button";
import {Chip} from "@heroui/chip";
import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@heroui/table";
import {Modal, ModalContent, ModalBody, ModalFooter, ModalHeader} from "@heroui/modal";

import {getUserInfoSync} from "@/store/userStore";
import {VipIcon} from "@/components/icons";


const MembershipPage = () => {
    const [selectedPlan, setSelectedPlan] = useState('free');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
    const userInfo = getUserInfoSync();
    const membershipPlans = [
        {
            id: 'free',
            name: '免费',
            price: '0',
            period: '/ 月',
            features: [
                '浏览所有考试公告',
                '浏览所有职位信息',
                '最多收藏6个岗位',
                '最多添加对比6个岗位',
                '最多一次对比2个岗位'
            ],
            popular: false
        },
        {
            id: 'standard',
            name: '标准会员',
            price: '29.9',
            period: '/ 月',
            features: [
                '无限制收藏岗位',
                '无限制添加对比岗位',
                '最多一次对比4个岗位',
                '我的专业可报',
                '一键智能职位推荐',
                '最多下载智能分析报告10次'
            ],
            popular: true
        },
        {
            id: 'advanced',
            name: '高级会员',
            price: '109.9',
            period: '/ 月',
            features: [
                '无限次下载智能分析报告',
                '优享AI分析工具',
                '专家一对一求职指导',
                '24小时专属客服',
            ],
            popular: false
        }
    ];

    const openMembershipModal = (planId: string) => {
        setSelectedPlanId(planId);
        setIsModalOpen(true);
    };
    const closeMembershipModal = () => {
        setIsModalOpen(false);
    };
    return (
        <section className="min-h-screen p-4 md:p-8">
            <div className="max-w-7xl mx-auto -mt-6">
                {/* 页面标题 */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-200 via-orange-200 to-pink-500 bg-clip-text text-transparent mb-4">
                        选择适合你的会员套餐
                    </h1>
                    <p className="text-lg max-w-2xl mx-auto bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                        解锁更多求职特权，加速您的职业发展
                    </p>
                </div>

                {/* 会员计划卡片 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {membershipPlans.map((plan) => (
                        <Card
                            key={plan.id}
                            className={`border rounded-xl hover:-translate-y-2 ${
                                selectedPlan === plan.id
                                    ? 'border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                                    : 'border-gray-700'
                            } ${plan.popular ? 'relative ring-2 ring-purple-200' : ''} ${
                                plan.id === 'free' && selectedPlan !== 'free' ? 'opacity-70' : ''
                            } ${
                                plan.id !== 'free' ? 'bg-gradient-to-br from-purple-300/50 to-gray-900/50' : 'bg-gray-900'
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-1 -right-3">
                                    <Chip
                                        className="bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-4 py-1 rounded-xl text-sm">
                                        最受欢迎
                                    </Chip>
                                </div>
                            )}
                            <CardBody className="p-6">
                                <div className="mb-10">
                                    <h3 className={`text-2xl mb-6 ${
                                        plan.id === 'free'
                                            ? 'text-white'
                                            : 'bg-gradient-to-r from-purple-200 via-blue-500 to-red-500 bg-clip-text text-transparent'
                                    }`}>
                                        {plan.name}
                                    </h3>
                                    <div className="flex items-baseline">
                                        <span className="text-lg mr-2">¥</span>
                                        <span
                                            className={`text-4xl font-bold ${
                                                plan.id === 'free'
                                                    ? 'text-white'
                                                    : 'bg-gradient-to-r from-purple-200 via-blue-500 to-red-400 bg-clip-text text-transparent'
                                            }`}>
                                          {plan.price}
                                        </span>
                                        <span className="text-gray-400 ml-3">{plan.period}</span>
                                        {plan.id !== 'free' && (
                                            <div className="flex flex-col ml-10">
                                                <span
                                                    className="text-xl text-gray-500 line-through">¥ {(parseFloat(plan.price) * 1.2).toFixed(1)} / 月</span>
                                                <span className="text-xs text-green-400">省 10元 / 月</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <Button
                                        onPress={() => {
                                            openMembershipModal(plan.id)
                                        }}
                                        isDisabled={selectedPlan === plan.id || plan.id === 'free'}
                                        className={`w-full font-medium rounded-xl ${
                                            selectedPlan === plan.id
                                                ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white'
                                                : plan.id === 'free'
                                                    ? 'bg-gray-700/50 text-gray-300 cursor-not-allowed'
                                                    : 'bg-gradient-to-r from-purple-200 via-blue-400 to-red-400 text-white hover:from-purple-300 hover:via-blue-500 hover:to-red-500'
                                        }`}
                                        radius="none"
                                    >
                                        {selectedPlan === plan.id ? '正在使用' : plan.id === 'free' ? '免费会员' : '立即开通'}
                                    </Button>
                                </div>

                                <div className="border-t border-gray-700 pt-6"></div>

                                <div className="mb-2">
                                    {plan.id === 'free' && (
                                        <p className="text-gray-400 text-sm mb-4">您当前享有以下基础求职特权：</p>
                                    )}
                                    {plan.id === 'standard' && (
                                        <p className="text-gray-400 text-sm mb-4">在免费会员基础上，您还将享有以下特权：</p>
                                    )}
                                    {plan.id === 'advanced' && (
                                        <p className="text-gray-400 text-sm mb-4">在标准会员基础上，您还将享有以下高级特权：</p>
                                    )}
                                </div>

                                <ul className="space-y-4">
                                    {plan.features.map((feature, index) => (
                                        <li key={index} className="flex items-start text-sm">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                 viewBox="0 0 256 256">
                                                <path fill="pink"
                                                      d="M240 128a15.79 15.79 0 0 1-10.5 15l-63.44 23.07L143 229.5a16 16 0 0 1-30 0l-23.06-63.44L26.5 143a16 16 0 0 1 0-30l63.44-23.06L113 26.5a16 16 0 0 1 30 0l23.07 63.44L229.5 113a15.79 15.79 0 0 1 10.5 15"/>
                                            </svg>
                                            <span className="text-gray-300 ml-2">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardBody>

                        </Card>
                    ))}
                </div>

                {/* 会员权益对比表 */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-700 mb-16">
                    <h2 className="text-2xl font-bold text-white mb-6 text-center">会员权益对比</h2>
                    <div className="overflow-x-auto">
                        <Table aria-label="会员权益对比表" className="min-w-full">
                            <TableHeader>
                                <TableColumn className="text-gray-400 font-normal">权益</TableColumn>
                                <TableColumn className="text-gray-400 font-normal">免费</TableColumn>
                                <TableColumn className="text-gray-400 font-normal">标准会员</TableColumn>
                                <TableColumn className="text-gray-400 font-normal">高级会员</TableColumn>
                            </TableHeader>
                            <TableBody>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">浏览所有考试公告</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none"
                                             stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none"
                                             stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none"
                                             stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">浏览所有职位信息</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none"
                                             stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none"
                                             stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none"
                                             stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">收藏岗位数量</TableCell>
                                    <TableCell className="py-4 text-center text-gray-400">6个</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">无限制</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">无限制</TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">添加对比岗位数量</TableCell>
                                    <TableCell className="py-4 text-center text-gray-400">6个</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">无限制</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">无限制</TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">一次对比岗位数量</TableCell>
                                    <TableCell className="py-4 text-center text-gray-400">2个</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">4个</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">4个</TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">我的专业可报</TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">智能职位推荐</TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">智能分析报告下载</TableCell>
                                    <TableCell className="py-4 text-center text-gray-400">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">10次/月</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">无限次</TableCell>
                                </TableRow>
                                <TableRow className="border-b border-gray-700/50">
                                    <TableCell className="py-4 text-gray-300">优享AI分析工具</TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="py-4 text-gray-300">专家一对一求职指导</TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <svg className="w-5 h-5 text-cyan-500 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M5 13l4 4L19 7"/>
                                        </svg>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="py-4 text-gray-300">专属客服支持</TableCell>
                                    <TableCell className="py-4 text-center text-gray-400">
                                        <svg className="w-5 h-5 text-gray-600 mx-auto" fill="none" stroke="currentColor"
                                             viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                  d="M6 18L18 6M6 6l12 12"/>
                                        </svg>
                                    </TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">优先</TableCell>
                                    <TableCell className="py-4 text-center text-cyan-400">24小时专属</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </div>

                {/* 常见问题 */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-700">
                    <h2 className="text-2xl font-bold text-white mb-6 text-center">常见问题</h2>
                    <div className="space-y-4">
                        <div className="bg-gray-700/30 rounded-xl p-4">
                            <h3 className="text-lg font-semibold text-cyan-400 mb-2">会员服务如何收费？</h3>
                            <p className="text-gray-400">
                                我们的会员服务按月收费，您可以随时取消订阅。所有费用将在订阅时通过您选择的支付方式扣除。
                            </p>
                        </div>
                        <div className="bg-gray-700/30 rounded-xl p-4">
                            <h3 className="text-lg font-semibold text-cyan-400 mb-2">如何升级或降级会员计划？</h3>
                            <p className="text-gray-400">
                                您可以在会员中心随时更改您的会员计划。升级将立即生效，差额费用将按比例计算；
                                降级将在当前计费周期结束后生效。
                            </p>
                        </div>
                        <div className="bg-gray-700/30 rounded-xl p-4">
                            <h3 className="text-lg font-semibold text-cyan-400 mb-2">会员服务有试用期吗？</h3>
                            <p className="text-gray-400">
                                是的，我们为新用户提供7天免费试用期。在试用期内，您可以体验所有高级功能，
                                试用期结束后将按您选择的计划收费。
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={closeMembershipModal} className="max-w-5xl mx-auto">
                <ModalContent>
                    {(onClose) => (
                        <ModalBody className="p-0">
                            <div className="flex flex-col md:flex-row h-full rid-cols-1 md:grid-cols-3">
                                {/* 左侧：会员特权 */}
                                <div
                                    className="md:w-1/3 bg-gradient-to-br from-drak-700 via-gray-800  to-blue-300 p-6">
                                    <div className="flex items-center gap-2 mb-6">
                                        <span
                                            className="text-2xl font-bold bg-gradient-to-r from-purple-200 via-blue-400 to-red-300 bg-clip-text text-transparent">青云选岗VIP</span>
                                        <div
                                            className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                                            <VipIcon className="text-white" size={12}/>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="mt-10">
                                            <h4 className="font-semibold bg-gradient-to-r from-purple-200 via-blue-500 to-red-500 bg-clip-text text-transparent mb-2">会员专属功能</h4>
                                            <ul className="space-y-2 text-sm text-gray-300">
                                                {membershipPlans.find(p => p.id === selectedPlanId)?.features.map((feature, index) => (
                                                    <li key={index} className="flex items-start">
                                                        <svg
                                                            className="w-4 h-4 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                                                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round"
                                                                  strokeWidth={2} d="M5 13l4 4L19 7"/>
                                                        </svg>
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="mt-10">
                                            <h4 className="font-semibold bg-gradient-to-r from-purple-200 via-blue-500 to-red-500 bg-clip-text text-transparent mb-2">会员到哪儿都能用</h4>
                                            <ul className="space-y-2 text-sm text-gray-300">
                                                <li className="flex items-start">
                                                    <svg className="w-4 h-4 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                                                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round"
                                                              strokeWidth={2} d="M5 13l4 4L19 7"/>
                                                    </svg>
                                                    <span>APP、Web</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* 右侧：支付信息 */}
                                <div className="md:w-2/3 bg-white">
                                    {/* 上部分：账号信息 */}
                                    <div className="p-6 border-b border-gray-200">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div
                                                className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                <svg className="w-6 h-6 text-gray-500" fill="none"
                                                     stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round"
                                                          strokeWidth={2}
                                                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{userInfo?.open_id || 'M1797359236'}</p>
                                                <p className="text-sm text-gray-500">(已绑定账号：{userInfo?.phone_number?.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') || '136****917'})</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 中部分：价格选择 */}
                                    <div className="p-6 border-b border-gray-200">
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                            {[
                                                {
                                                    name: '连续包月',
                                                    price: '29.9',
                                                    originalPrice: '39.9',
                                                    unit: '/月',
                                                    desc: '¥1/天'
                                                },
                                                {
                                                    name: '连续包年',
                                                    price: '199.9',
                                                    originalPrice: '588',
                                                    unit: '/年',
                                                    desc: '¥0.6/天',
                                                },
                                                {
                                                    name: '连续包季',
                                                    price: '79.9',
                                                    originalPrice: '147',
                                                    unit: '/季',
                                                    desc: '¥0.9/天'
                                                }
                                            ].map((plan, index) => (
                                                <div
                                                    key={index}
                                                    className={`border rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                                                        index === 1 ? 'border-orange-500 shadow-lg bg-orange-50' : 'border-gray-200 hover:border-gray-300'
                                                    }`}
                                                    onClick={() => setSelectedPlanId(plan.name)}
                                                >
                                                    <div className="text-center mb-2">
                                                        <h4 className="font-semibold text-gray-900">{plan.name}</h4>
                                                    </div>
                                                    <div className="text-center mb-2">
                                                        <div
                                                            className="text-2xl font-bold text-gray-900">¥{plan.price}</div>
                                                        <div className="text-xs text-gray-500 line-through">原价
                                                            ¥{plan.originalPrice}</div>
                                                    </div>
                                                    <div
                                                        className="text-center text-xs text-gray-500">{plan.desc}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* 下部分：支付二维码 */}
                                    <div className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0">
                                                <img src="https://via.placeholder.com/150" alt="QR Code"
                                                     className="w-32 h-32"/>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                        <span
                                                            className="text-lg font-bold text-gray-900">支付：¥{selectedPlanId === '连续包年' ? '0.9' : selectedPlanId === '连续包月' ? '30' : '68'}</span>
                                                </div>
                                                <div className="text-sm text-gray-600 mb-2">
                                            <span className="inline-flex items-center gap-1">
                                                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor"
                                                     viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                                                </svg>
                                                支付宝扫码开通
                                            </span>
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    支付即视为您已同意 <a href="#"
                                                                          className="text-blue-500 hover:underline">《青云选岗会员服务协议》</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ModalBody>
                    )}
                </ModalContent>
            </Modal>
        </section>
    );
};

export default MembershipPage;
