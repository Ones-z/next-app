// app/job-detail/page.tsx
"use client"

import React, {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import {Button} from '@heroui/button';
import {Chip} from '@heroui/chip';
import {Spinner} from '@heroui/spinner';
import {addToast, ToastProvider} from '@heroui/toast';

import {Job} from '@/types/entity';
import jobService from '@/service/jobService';
import {getUserInfoSync} from '@/store/userStore';
import {Icon} from '@iconify/react';
import {Modal, ModalBody, ModalContent, ModalFooter, ModalHeader} from "@heroui/modal";

const JobDetailPage = () => {
    const Router = useRouter();
    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isCollected, setIsCollected] = useState(false);
    const [isCompared, setIsCompared] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);

    const userInfo = getUserInfoSync();

    const getQueryParams = () => {
        const params = new URLSearchParams(window.location.search);
        return {id: params.get("id")};
    };

    useEffect(() => {
        const {id} = getQueryParams();
        if (!id) {
            setError('缺少职位ID参数');
            setLoading(false);
            return;
        }

        fetchJobDetail();
    }, []);

    const fetchJobDetail = async () => {
        const {id} = getQueryParams();
        try {
            setLoading(true);
            const response = await jobService.getJobDetail(typeof id === "string" ? id :'');
            if (response.code === 0) {
                setJob(response.data);
            } else {
                setError('获取职位详情失败');
            }
        } catch (err) {
            setError('获取职位详情时发生错误');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCollect = async () => {
        if (!job || !userInfo?.uuid) return;

        try {
            const response = isCollected
                ? await jobService.unCollectJob({job_id: job.id, uuid: userInfo.uuid})
                : await jobService.collectJob({job_id: job.id, uuid: userInfo.uuid});

            if (response.code === 0) {
                setIsCollected(!isCollected);
                addToast({
                    title: '提示',
                    description: isCollected ? '已取消收藏' : '收藏成功',
                })
            } else {
                addToast({
                    title: '提示',
                    description: '操作失败',
                })
            }
        } catch (err) {
            addToast({
                title: '提示',
                description: '操作失败',
            })
            console.error(err);
        }
    };

    const handleCompare = async () => {
        if (!job || !userInfo?.uuid) return;

        try {
            const response = isCompared
                ? await jobService.unCompareJob({job_id: job.id, uuid: userInfo.uuid})
                : await jobService.compareJob({job_id: job.id, uuid: userInfo.uuid});

            if (response.code === 0) {
                setIsCompared(!isCompared);
                addToast({
                    title: '提示',
                    description: isCompared ? '已移除对比' : '加入对比成功',
                })
            } else {
                addToast({
                    title: '提示',
                    description: '操作失败',
                })
            }
        } catch (err) {
            addToast({
                title: '提示',
                description: '操作失败',
            })
            console.error(err);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black">
                <Spinner size="lg" color="primary"/>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black">
                <div className="text-center p-8 bg-gray-800 rounded-xl max-w-md">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="text-red-500 mx-auto mb-4">
                        <path fill="#fff"
                              d="M11 15h2v2h-2zm0-8h2v6h-2zm1-5C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 18a8 8 0 0 1-8-8a8 8 0 0 1 8-8a8 8 0 0 1 8 8a8 8 0 0 1-8 8"/>
                    </svg>
                    <Icon icon="mdi:alert-circle-outline" width="48" height="48" />
                    <h2 className="text-xl font-bold text-white mb-2">加载失败</h2>
                    <p className="text-gray-400 mb-6">{error || '无法获取职位详情'}</p>
                    <Button
                        color="primary"
                        onPress={() => Router.back()}
                        className="bg-gradient-to-r from-cyan-600 to-purple-600"
                    >
                        返回上一页
                    </Button>
                </div>
            </div>
        );
    }

    const handleShare = async () => {
        const {id} = getQueryParams();
        if (!userInfo.open_id) {
            addToast({
                title: '提示',
                description: '请先完成登录',
            })
            setShowLoginModal(true); // 打开登录弹窗
            return;
        }
        const url = `${window.location.origin}/job-detail?id=${id}`;
        // 使用 Clipboard API 复制链接到剪贴板
        await navigator.clipboard.writeText(url);
        addToast({
            title: '提示',
            description: '分享链接已复制到剪贴板',
        })
    };

    return (
        <div className="min-h-screen bg-black text-gray-100 -mt-6">
            <ToastProvider placement="top-center"/>
            <div className="max-w-5xl mx-auto px-4 py-8 pb-24 md:pb-8">
                {/* 头部导航 */}
                <div className="flex items-center mb-6">
                    <Button
                        isIconOnly
                        variant="light"
                        onPress={() => Router.back()}
                        className="mr-4"
                    >
                        <Icon icon="mdi:arrow-left" width="24" height="24"/>
                    </Button>
                    <h1 className="text-2xl font-bold">职位详情</h1>
                </div>

                {/* 职位基本信息卡片 */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-700 shadow-xl">
                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
                        <div className="flex-1">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2">{job.name}</h2>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <Chip
                                            className="bg-gradient-to-r from-cyan-700/50 to-blue-700/50 text-cyan-300">
                                            {job.category}
                                        </Chip>
                                        {job.is_urgent === 1 && (
                                            <Chip
                                                className="bg-gradient-to-r from-red-700/50 to-orange-700/50 text-red-300">
                                                急招
                                            </Chip>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                <div className="flex items-center">
                                    <Icon icon="mdi:office-building" width="20" height="20"
                                          className="text-cyan-400 mr-2"/>
                                    <span className="text-gray-300">{job.employer}</span>
                                </div>
                                <div className="flex items-center">
                                    <Icon icon="mdi:map-marker" width="20" height="20" className="text-cyan-400 mr-2"/>
                                    <span className="text-gray-300">{job.city}</span>
                                </div>
                                <div className="flex items-center">
                                    <Icon icon="mdi:account-multiple" width="20" height="20"
                                          className="text-cyan-400 mr-2"/>
                                    <span className="text-gray-300">招聘 {job.headcount} 人</span>
                                </div>
                                <div className="flex items-center">
                                    <Icon icon="mdi:calendar-clock" width="20" height="20"
                                          className="text-cyan-400 mr-2"/>
                                    <span className="text-gray-300">发布时间: {job.publish_time}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 mt-4 md:mt-0">
                            <Button
                                color={isCollected ? "success" : "default"}
                                variant="bordered"
                                onPress={handleCollect}
                                className="whitespace-nowrap"
                            >
                                <Icon icon={isCollected ? "mdi:heart" : "mdi:heart-outline"} width="20" height="20"
                                      className="mr-2"/>
                                {isCollected ? '已收藏' : '收藏职位'}
                            </Button>
                            <Button
                                color={isCompared ? "secondary" : "default"}
                                variant="bordered"
                                onPress={handleCompare}
                                className="whitespace-nowrap"
                            >
                                <Icon icon={isCompared ? "mdi:compare" : "mdi:compare"} width="20" height="20"
                                      className="mr-2"/>
                                {isCompared ? '已对比' : '加入对比'}
                            </Button>
                            <Button
                                color="default"
                                variant="bordered"
                                onPress={handleShare}
                                className="flex-1"
                            >
                                <Icon icon="mdi:share-variant" width="20" height="20" className="mr-2"/>
                                分享
                            </Button>
                        </div>
                    </div>

                    <div className="border-t border-gray-700 pt-6">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                            <Icon icon="mdi:information-outline" width="20" height="20" className="text-cyan-400 mr-2"/>
                            职位信息
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem label="招聘单位" value={job.sponsor}/>
                            <DetailItem label="用人部门" value={job.department_code || '未指定'}/>
                            <DetailItem label="职位代码" value={job.No}/>
                            <DetailItem label="招聘人数" value={`${job.headcount}人`}/>
                            <DetailItem label="性别要求" value={job.gender}/>
                            <DetailItem label="政治面貌" value={job.political_status || '不限'}/>
                            <DetailItem label="年龄要求" value={job.age_limit ? `${job.age_limit}岁及以下` : '不限'}/>
                            <DetailItem label="工作年限" value={job.seniority || '不限'}/>
                        </div>
                    </div>
                </div>

                {/* 资格要求卡片 */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-700 shadow-xl">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                        <Icon icon="mdi:clipboard-check-outline" width="20" height="20" className="text-cyan-400 mr-2"/>
                        报考条件
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DetailItem label="学历要求" value={job.education_requirement}/>
                        <DetailItem label="学位要求" value={job.degree_requirement || '无要求'}/>
                        <DetailItem label="专业要求" value={job.major_requirement || '不限'}/>
                        <DetailItem label="户籍要求" value={job.residency_requirement || '不限'}/>
                    </div>

                    {job.bachelor_major_name && (
                        <div className="mt-4">
                            <h4 className="text-gray-400 text-sm mb-2">可接受专业:</h4>
                            <div className="bg-gray-700/50 rounded-lg p-4">
                                <p className="text-gray-300">{job.bachelor_major_name}</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* 考试信息卡片 */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-700 shadow-xl">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                        <Icon icon="mdi:clipboard-text-outline" width="20" height="20" className="text-cyan-400 mr-2"/>
                        考试信息
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DetailItem label="面试比例" value={job.interview_ratio || '未公布'}/>
                        <DetailItem label="合格分数线" value={job.qualified_score || '未公布'}/>
                        <DetailItem label="成绩计算比例" value={job.score_ratio || '未公布'}/>
                    </div>
                </div>

                {/* 其他要求卡片 */}
                {job.other_requirement && (
                    <div
                        className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-700 shadow-xl">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                            <Icon icon="mdi:note-text-outline" width="20" height="20" className="text-cyan-400 mr-2"/>
                            其他要求
                        </h3>
                        <div className="bg-gray-700/50 rounded-lg p-4">
                            <p className="text-gray-300 whitespace-pre-line">{job.other_requirement}</p>
                        </div>
                    </div>
                )}

                {/* 联系方式卡片 */}
                {(job.telephone || job.department_website) && (
                    <div
                        className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-gray-700 shadow-xl">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                            <Icon icon="mdi:contact-phone-outline" width="20" height="20"
                                  className="text-cyan-400 mr-2"/>
                            联系方式
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {job.telephone && <DetailItem label="联系电话" value={job.telephone}/>}
                            {job.department_website && <DetailItem label="官方网站" value={job.department_website}/>}
                        </div>
                    </div>
                )}

                {/* 底部操作按钮 */}
                <div
                    className="fixed bottom-0 left-0 right-0 bg-gray-900/90 backdrop-blur-lg border-t border-gray-700 p-4 md:hidden">
                    <div className="flex gap-3">
                        <Button
                            color={isCollected ? "success" : "primary"}
                            onPress={handleCollect}
                            className="flex-1"
                        >
                            <Icon icon={isCollected ? "mdi:heart" : "mdi:heart-outline"} width="20" height="20"
                                  className="mr-2"/>
                            {isCollected ? '已收藏' : '收藏'}
                        </Button>
                        <Button
                            color={isCompared ? "secondary" : "default"}
                            variant="bordered"
                            onPress={handleCompare}
                            className="flex-1"
                        >
                            <Icon icon="mdi:compare" width="20" height="20" className="mr-2"/>
                            对比
                        </Button>
                    </div>
                </div>
            </div>
            <Modal
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
                className="max-w-md mx-auto"
            >
                <ModalContent
                    className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl">
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1 text-center">
                                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                    欢迎使用青云选岗
                                </h3>
                                <p className="text-gray-400 text-sm mt-2">
                                    登录后享受完整功能
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="flex flex-col items-center py-4">
                                    <div
                                        className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 p-6 rounded-2xl mb-6">
                                        <svg className="w-16 h-16 text-cyan-400 mx-auto" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                  d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                                        </svg>
                                    </div>
                                    <p className="text-gray-300 text-center mb-2">
                                        登录后可使用以下功能：
                                    </p>
                                    <ul className="space-y-3 w-full max-w-xs text-center">
                                        <li className="flex items-center justify-center text-gray-400">
                                            <svg className="w-5 h-5 text-cyan-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M5 13l4 4L19 7"/>
                                            </svg>
                                            <span>职位收藏</span>
                                        </li>
                                        <li className="flex items-center justify-center text-gray-400">
                                            <svg className="w-5 h-5 text-cyan-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M5 13l4 4L19 7"/>
                                            </svg>
                                            <span>职位对比</span>
                                        </li>
                                        <li className="flex items-center justify-center text-gray-400">
                                            <svg className="w-5 h-5 text-cyan-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M5 13l4 4L19 7"/>
                                            </svg>
                                            <span>智能推荐</span>
                                        </li>
                                        <li className="flex items-center justify-center text-gray-400">
                                            <svg className="w-5 h-5 text-cyan-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M5 13l4 4L19 7"/>
                                            </svg>
                                            <span>专业匹配</span>
                                        </li>
                                    </ul>

                                </div>
                            </ModalBody>
                            <ModalFooter className="flex flex-col gap-3">
                                <Button
                                    className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium rounded-xl py-3"
                                    radius="none"
                                    onPress={() => {
                                        onClose();
                                        Router.push("/login");
                                    }}
                                >
                                    立即登录
                                </Button>
                                <Button
                                    className="w-full bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium rounded-xl py-3"
                                    radius="none"
                                    variant="flat"
                                    onPress={onClose}
                                >
                                    稍后再说
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
};

// 详情项组件
const DetailItem = ({label, value}: { label: string; value: string }) => (
    <div className="flex flex-col">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className="text-white font-medium">{value || '-'}</span>
    </div>
);

export default JobDetailPage;
