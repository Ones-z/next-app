"use client"
import React, {useEffect, useState} from 'react';
import {siteConfig} from "@/config/site";
import {Tabs, Tab} from "@heroui/tabs";
import jobService from "@/service/jobService";
import {Select, SelectItem} from "@heroui/select";
import {Card, CardBody, CardFooter, CardHeader} from "@heroui/card";
import {Button} from "@heroui/button";
import {Listbox, ListboxItem} from "@heroui/listbox";
import {CollectIcon, CompareIcon} from "@/components/icons";
import {Image} from "@heroui/image";
import {getUserInfoSync} from "@/store/userStore";
import type {Recruitment, Advisor} from "@/types/entity";
import userService from "@/service/userService";
import advisorService from "@/service/advisorService";
import {useRouter} from 'next/navigation';
import {addToast, ToastProvider} from '@heroui/toast';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter} from '@heroui/modal';
import {Icon} from '@iconify/react';
import {Checkbox} from '@heroui/checkbox';
import {Input} from "@heroui/input";
import {Tooltip} from "@heroui/tooltip";

interface PreferenceForm {
    city: string;
    willingToRelocate: boolean;
    careAboutEducation: boolean;
    careAboutLivingStandard: boolean;
}

const AnnouncementPage = () => {
    const Router = useRouter();
    const [loading, setLoading] = useState(false);
    const [announcements, setAnnouncements] = useState<Recruitment[]>([]);
    const [membershipLevel, setMembershipLevel] = useState(0);
    const [nameFilter, setNameFilter] = useState('');
    const [provinceFilter, setProvinceFilter] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string | undefined>(undefined);
    const [provinces, setProvinces] = useState('');
    const [yearFilter, setYearFilter] = useState('');
    const [pageSize, setPageSize] = useState(10);
    const [current, setCurrent] = useState(1);
    const {uuid, open_id, profile_finished, preference} = getUserInfoSync();
    const [selectedTab, setSelectedTab] = useState('announcement'); // 默认选中公告栏
    const [recommendations, setRecommendations] = useState<Advisor[]>([]);
    const [showReport, setShowReport] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [reportCount, setReportCount] = useState(0);
    const [collectedJobs, setCollectedJobs] = useState<number[]>([]);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);


    const onSetSelectedTab = (key: any) => {
        if (key === 'smart-selection') {
            if (!profile_finished) {
                setShowProfileModal(true)
                return;
            }
        }
        setSelectedTab(key)
    }
    const onChangeRecommend = () => {
        if (!open_id) {
            // 未登录，显示登录弹窗
            setShowLoginModal(true);
            return;
        }
        if (!profile_finished) {
            setShowProfileModal(true)
            return;
        }
        setSelectedTab("smart-selection")
    }
    const [form, setForm] = useState<PreferenceForm>({
        city: '',
        willingToRelocate: false,
        careAboutEducation: false,
        careAboutLivingStandard: false
    });
    const getMembershipLevel = async () => {
        const res = await userService.purchasePlan(uuid);
        if (res.code === 0) {
            setMembershipLevel(res.data);
        }
    };
    const handleWatchJobs = async (id: number) => {
        Router.push(`/job?id=${id}`);
    };
    const handleWatchJobDetail = async (id: number) => {
        if (!open_id) {
            // 未登录，显示登录弹窗
            setShowLoginModal(true);
            return;
        }
        const urlSafeBase64Encode = (str: string) => {
            return btoa(str)
                .replace(/\+/g, "-")
                .replace(/\//g, "_")
                .replace(/=/g, "");
        };
        const encodedId = urlSafeBase64Encode(id.toString() + "#" + uuid);
        Router.push(`/job-detail?id=${encodedId}`);
    };
    const handleSearch = async (
        filters: {
            name?: string;
            province?: string;
            category?: string;
            year?: string;
            pageSize: number;
            current: number;
        }
    ) => {
        setLoading(true);
        const res = await jobService.getRecruitments(filters);
        setAnnouncements(res.data);
        setLoading(false);
    };

    const handleInputChange = (field: keyof PreferenceForm, value: any) => {
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const isFormValid = () => {
        return form.city.trim() !== '';
    };

    const generateReport = async () => {
        // 免费用户限制检查
        // if (!membershipLevel && reportCount >= 1) {
        //     setShowUpgradeModal(true);
        //     return;
        // }
        if (!open_id) {
            // 未登录，显示登录弹窗
            setShowLoginModal(true);
            return;
        }
        setLoading(true);

        try {
            // 模拟API调用
            const res = await advisorService.queryAdvisors({uuid, city: form.city, recruitment_id: 17})
            setRecommendations(res.data);
            setShowReport(true);

            // 更新报告计数
            if (!membershipLevel) {
                const newCount = reportCount + 1;
                setReportCount(newCount);
                localStorage.setItem('recommendReportCount', newCount.toString());
            }
        } catch (error) {
            addToast({
                title: '生成报告失败',
                description: '请稍后重试',
                color: 'danger'
            });
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setForm({
            city: '',
            willingToRelocate: false,
            careAboutEducation: false,
            careAboutLivingStandard: false
        });
        setShowReport(false);
    };

    const handleCollect = async (jobId: number) => {
        if (!open_id) {
            // 未登录，显示登录弹窗
            setShowLoginModal(true);
            return;
        }
        const isCollected = collectedJobs.includes(jobId);
        if (isCollected) {
            // 取消收藏
            const res = await jobService.unCollectJob({uuid, job_id: jobId});
            if (res.code === 0) {
                addToast(
                    {
                        title: '提示',
                        description: '取消收藏成功',
                    }
                )
                setCollectedJobs((prev) => prev.filter((id) => id !== jobId));
            } else {
                addToast(
                    {
                        title: '提示',
                        description: '取消收藏失败',
                    }
                )
            }
        } else {
            // 收藏职位
            const res = await jobService.collectJob({uuid, job_id: jobId});
            if (res.code === 0) {
                addToast(
                    {
                        title: '提示',
                        description: '收藏成功',
                    }
                )
                setCollectedJobs((prev) => [...prev, jobId]);
            } else {
                addToast(
                    {
                        title: '提示',
                        description: '收藏失败',
                    }
                )
            }
        }
        const res = await jobService.collectJob({uuid, job_id: jobId});
        if (res.code === 200) {
            setCollectedJobs([...collectedJobs, jobId]);
        }
    };

    const getUserJobStatus = async () => {
        try {
            // 获取收藏的职位
            const collectRes = await jobService.getCollectJobs(uuid);
            if (collectRes.code === 0) {
                const collectedIds = collectRes.data.map((job) => job.id);
                setCollectedJobs(collectedIds);
            }
        } catch (error) {
            console.error("获取用户职位状态失败:", error);
        }
    };
    const jumpCollect = () => {
        if (!open_id) {
            // 未登录，显示登录弹窗
            setShowLoginModal(true);
            return;
        }
        Router.push("/collect");
    }
    const handleLogin = () => {
        setShowLoginModal(false);
        Router.push("/login");
    };
    const handleCompleteProfile = () => {
        setShowProfileModal(false);
        Router.push("/profile");
    };
    useEffect(() => {
        const count = localStorage.getItem('recommendReportCount') || '0';
        setReportCount(parseInt(count, 10));
    }, []);
    useEffect(() => {
        getMembershipLevel();
        getUserJobStatus()
    }, []);

    useEffect(() => {
        handleSearch({
            name: nameFilter,
            province: provinceFilter,
            category: categoryFilter,
            year: yearFilter,
            current: current,
            pageSize: pageSize,
        });
    }, [nameFilter, provinceFilter, categoryFilter, yearFilter, pageSize, current]);

    return (
        <section className="flex flex-col gap-8 py-6 md:py-4">
            <ToastProvider placement="top-center"/>
            <Tabs
                aria-label="功能选项"
                selectedKey={selectedTab}
                onSelectionChange={(key) => onSetSelectedTab(key)}
                className="w-full max-w-7xl px-4"
            >
                <Tab
                    key="announcement"
                    title={
                        <div className="flex items-center">
                            <svg
                                className={`w-5 h-5 mr-2 ${selectedTab === 'announcement' ? 'text-blue-400' : 'text-gray-400'}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                                />
                            </svg>
                            <span>公告栏</span>
                        </div>
                    }
                >
                    <section className="flex flex-col gap-4 py-4 md:py-2">
                        <div
                            className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl px-4 gap-4 md:gap-0 -mt-6">
                            <div className="flex flex-wrap md:flex-nowrap gap-2">
                                <Tooltip content="请选择公务员、事业单位等" placement="right" closeDelay={0}>
                                    <Select
                                        aria-label="考试类型"
                                        placeholder="考试类型"
                                        isClearable
                                        selectedKeys={categoryFilter ? [categoryFilter] : []}
                                        className="w-full md:w-[160px]"
                                        classNames={{
                                            trigger: "px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap",
                                            listbox: "bg-white dark:bg-gray-800",
                                            listboxWrapper: "bg-white dark:bg-gray-800",
                                            innerWrapper: "text-gray-800 dark:text-gray-300",
                                        }}
                                        startContent={
                                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none"
                                                 stroke="currentColor"
                                                 viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                                            </svg>
                                        }
                                        onChange={(e) => setCategoryFilter(e.target.value || undefined)}
                                    >
                                        <SelectItem key="国考"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>国考</SelectItem>
                                        <SelectItem key="省考"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>省考</SelectItem>
                                        <SelectItem key="事业单位"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>事业单位</SelectItem>
                                    </Select>
                                </Tooltip>

                                {/* 年份筛选 */}
                                <Tooltip content="支持近三年查询" placement="right" closeDelay={0}>
                                    <Select
                                        aria-label="年份"
                                        placeholder="年份"
                                        isClearable
                                        selectedKeys={yearFilter ? [yearFilter] : []}
                                        className="w-full md:w-[160px]"
                                        classNames={{
                                            trigger: "px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap",
                                            listbox: "bg-white dark:bg-gray-800",
                                            listboxWrapper: "bg-white dark:bg-gray-800",
                                            innerWrapper: "text-gray-800 dark:text-gray-300",
                                        }}
                                        startContent={
                                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none"
                                                 stroke="currentColor"
                                                 viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                            </svg>
                                        }
                                        onChange={(e) => setYearFilter(e.target.value)}
                                    >
                                        <SelectItem key="2026"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>2026</SelectItem>
                                        <SelectItem key="2025"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>2025</SelectItem>
                                        <SelectItem key="2024"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>2024</SelectItem>
                                    </Select>
                                </Tooltip>

                                {/* 考试地区筛选 */}
                                <Tooltip content="按省市精准定位" placement="right" closeDelay={0}>
                                    <Select
                                        aria-label="考试地区"
                                        placeholder="考试地区"
                                        isClearable
                                        selectedKeys={provinceFilter ? [provinceFilter] : []}
                                        className="w-full md:w-[160px]"
                                        classNames={{
                                            trigger: "px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap",
                                            listbox: "bg-white dark:bg-gray-800",
                                            listboxWrapper: "bg-white dark:bg-gray-800",
                                            innerWrapper: "text-gray-800 dark:text-gray-300",
                                        }}
                                        startContent={
                                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none"
                                                 stroke="currentColor"
                                                 viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                            </svg>
                                        }
                                        onChange={(e) => setProvinceFilter(e.target.value)}
                                    >
                                        <SelectItem key="北京"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>北京</SelectItem>
                                        <SelectItem key="上海"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>上海</SelectItem>
                                        <SelectItem key="广东"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>广东</SelectItem>
                                        <SelectItem key="浙江"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>浙江</SelectItem>
                                        <SelectItem key="江苏"
                                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>江苏</SelectItem>
                                    </Select>
                                </Tooltip>
                            </div>
                            <div className="w-full md:w-auto md:ml-4">
                                <Tooltip content="输入公告标题或地区名称" placement="top" closeDelay={0}>
                                    <Input
                                        aria-label="公告名称"
                                        placeholder="输入公告名称或者报考地区"
                                        value={nameFilter}
                                        isClearable
                                        onClear={() => setNameFilter("")}
                                        onChange={(e) => setNameFilter(e.target.value)}
                                        classNames={{
                                            inputWrapper: "bg-gray-700/50 border border-gray-600 focus-within:!border-cyan-500 focus-within:!ring-2 focus-within:!ring-cyan-500/30 rounded-xl",
                                            input: "text-gray-100 placeholder-gray-400"
                                        }}
                                        startContent={
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor"
                                                 viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                                            </svg>
                                        }
                                        className="w-full md:w-100 mt-2 md:mt-0"
                                    />
                                </Tooltip>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full max-w-7xl px-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                                <Card
                                    isFooterBlurred
                                    className="w-full rounded-2xl bg-gradient-to-br from-cyan-600/20 via-blue-600/20 to-purple-600/20 hover:from-cyan-500/30 hover:via-blue-500/30 hover:to-purple-500/30 border border-cyan-500/30 dark:border-cyan-400/30 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-cyan-500/20 h-40">
                                    <CardBody className="p-3">
                                        <div
                                            className="flex justify-left items-center text-gray-800 dark:text-gray-300">
                                            <div className="mb-4"><CollectIcon size={96}/></div>
                                            <h3 className="text-3xl font-bold ml-4 -mt-6">岗位收藏</h3>
                                        </div>
                                    </CardBody>
                                    <CardFooter
                                        className="justify-between before:bg-white/10 border-white/20 dark:border-gray-700 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
                                        <p className="text-tiny text-gray-700 dark:text-white/80">关注心仪岗位，随时查看更新</p>
                                        <Button
                                            className="text-tiny text-gray-800 dark:text-white bg-black/10 dark:bg-white/20"
                                            color="default"
                                            radius="lg"
                                            size="sm"
                                            variant="flat"
                                            onPress={jumpCollect}
                                        >
                                            点击收藏
                                        </Button>
                                    </CardFooter>
                                </Card>
                                <Card
                                    isFooterBlurred
                                    className="w-full rounded-2xl bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-rose-200/20 hover:from-purple-500/30 hover:via-pink-500/30 hover:to-rose-500/30 border border-purple-500/30 dark:border-purple-400/30 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-purple-500/20 h-40">
                                    <CardBody className="p-3">
                                        <div
                                            className="flex justify-left items-center text-gray-800 dark:text-gray-300">
                                            <div className="mb-4"><CompareIcon size={96}/></div>
                                            <h3 className="text-3xl font-bold ml-4 -mt-6">岗位对比</h3>
                                        </div>
                                    </CardBody>
                                    <CardFooter
                                        className="justify-between before:bg-white/10 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
                                        <p className="text-tiny text-gray-700 dark:text-white/80">多维度对比，辅助决策更科学</p>
                                        <Button
                                            className="text-tiny text-gray-800 bg-black/50 dark:text-white"
                                            color="default"
                                            radius="lg"
                                            size="sm"
                                            variant="flat"
                                            onPress={jumpCollect}
                                        >
                                            点击对比
                                        </Button>
                                    </CardFooter>
                                </Card>
                                <Card
                                    isFooterBlurred
                                    className="w-full md:col-span-2 rounded-2xl bg-gradient-to-br from-amber-600/20 via-orange-600/20 to-yellow-200/20 hover:from-amber-500/30 hover:via-orange-500/30 hover:to-yellow-500/30 border border-amber-500/30 dark:border-amber-400/30 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-amber-500/20 h-40"
                                >
                                    <CardBody className="p-3">
                                        <Image
                                            isZoomed
                                            isBlurred
                                            alt="智能推荐示例"
                                            src="/introduce.png"
                                        />
                                    </CardBody>
                                    <CardFooter
                                        className="justify-between before:bg-white/10 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10"
                                    >
                                        <p className="text-tiny text-gray-700 dark:text-white/80">
                                            基于您的专业背景和选岗偏好，为您提供精准的职位推荐
                                        </p>
                                        <Button
                                            className="text-tiny text-white-800 bg-purple-400/50"
                                            color="default"
                                            radius="lg"
                                            size="sm"
                                            variant="flat"
                                            onPress={onChangeRecommend}
                                        >
                                            立即享用一键推荐
                                        </Button>
                                    </CardFooter>
                                </Card>

                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full max-w-7xl px-4">
                            <div className="w-full">
                                <div
                                    className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-4 md:p-6 shadow-xl">
                                    <div className="max-h-[360px] overflow-y-auto">
                                        <Listbox
                                            aria-label="考试公告列表"
                                            className="gap-4"
                                            variant="solid"
                                            color="secondary"
                                            emptyContent={<div
                                                className="flex flex-col items-center justify-center h-full">
                                                📭 暂无相关公告 请尝试更换筛选条件或稍后再试，我们会持续更新最新信息！
                                            </div>}
                                        >
                                            {announcements.map((item) => (
                                                <ListboxItem
                                                    aria-label={item.name}
                                                    key={item.name}
                                                    textValue={item.name}
                                                    onPress={() => handleWatchJobs(item.id)}
                                                    className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-gray-700 last:border-0 hover:bg-gray-800/50 rounded-xl px-4 transition-all duration-200 cursor-pointer gap-2"
                                                >
                                                    <div className="flex items-center space-x-4">
                                                        <div
                                                            className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400">
                                                        </div>
                                                        <div>
                                                            <h3 className="text-lg font-semibold text-white dark:text-gray-300">{item.name}</h3>
                                                            <div className="flex flex-wrap gap-10 mt-2">
                                                                <p className="text-sm bg-gradient-to-r from-blue-900 to-cyan-300 bg-clip-text text-transparent">
                                                                    发布日期: {item.publish_date.replace("T", " ")}
                                                                </p>
                                                                <p className="text-sm bg-gradient-to-r from-purple-900 to-pink-300 bg-clip-text text-transparent ">
                                                                    批次: 第{item.batch}批
                                                                </p>
                                                                <p className="text-sm bg-gradient-to-r from-green-900 to-emerald-300 bg-clip-text text-transparent">
                                                                    招聘人数: {item.headcounts}人
                                                                </p>
                                                                <p className="text-sm bg-gradient-to-r from-yellow-900 to-orange-300 bg-clip-text text-transparent">
                                                                    浏览量: {item.view_count | 1000}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="flex items-center justify-between md:justify-end space-x-3 w-full md:w-auto -mt-6"
                                                    >
                                                        <span
                                                            className="px-3 py-1 rounded-full text-xs bg-gradient-to-r from-purple-600 to-blue-500 text-white whitespace-nowrap ml-auto">
                                                            正在报名中
                                                        </span>
                                                        <svg
                                                            className="w-5 h-5 text-gray-400 dark:text-gray-300"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path strokeLinecap="round" strokeLinejoin="round"
                                                                  strokeWidth={2}
                                                                  d="M9 5l7 7-7 7">
                                                            </path>
                                                        </svg>
                                                    </div>
                                                </ListboxItem>
                                            ))}
                                        </Listbox>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </section>
                </Tab>
                <Tab
                    key="smart-selection"
                    title={
                        <div className="flex items-center">
                            <svg
                                className={`w-5 h-5 mr-2 ${selectedTab === 'smart-selection' ? 'text-blue-400' : 'text-gray-400'}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                                />
                            </svg>
                            <span>智能选岗</span>
                            <span className="ml-2 bg-green-500 text-xs text-white px-2 py-0.5 rounded-full">
                AI
            </span>
                            <span
                                className="ml-2 bg-yellow-500 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full flex items-center">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                VIP
            </span>
                        </div>
                    }
                >

                    <div className="flex items-center justify-between w-full max-w-7xl px-4 -mt-6">
                        <div className="max-w-6xl mx-auto">
                            {/* 页面标题 */}
                            <div className="text-center mb-10">
                                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-300 via-yellow-500 to-blue-900 bg-clip-text text-transparent mb-3">
                                    智能选岗推荐报告
                                </h1>
                                <p className="text-lg max-w-2xl mx-auto bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                                    基于您的专业背景和选岗偏好，为您提供精准的职位推荐
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* 左侧：表单区域 */}
                                <div className="lg:col-span-1">
                                    <Card
                                        className="bg-gradient-to-br from-gray-900 to-red-200 border border-gray-700 rounded-2xl shadow-xl backdrop-blur-sm max-h-[500px]">
                                        <CardHeader className="pb-0 pt-6 px-6">
                                            <h2 className="text-xl font-bold text-purple-200 flex items-center">
                                                <Icon icon="mdi:clipboard-text" width="28" height="28"
                                                      className="mr-2 text-red-200"/>
                                                选岗意愿填写
                                            </h2>
                                        </CardHeader>

                                        <CardBody className="px-6 py-4">
                                            <div className="space-y-8">
                                                {/* 意向城市 */}
                                                <div>
                                                    <label className="block text-purple-200 font-medium mb-2">
                                                        意向城市 <span className="text-red-500">*</span>
                                                    </label>
                                                    <Select
                                                        aria-label="意向城市"
                                                        placeholder="请选择意向城市"
                                                        selectedKeys={form.city ? [form.city] : []}
                                                        onSelectionChange={(keys) => {
                                                            const selectedCity = Array.from(keys)[0] as string;
                                                            handleInputChange('city', selectedCity || '');
                                                        }}
                                                        classNames={{
                                                            trigger: "px-3 py-2 rounded-xl bg-gray-800 text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500",
                                                            listbox: "bg-gray-800",
                                                            listboxWrapper: "bg-gray-800",
                                                            innerWrapper: "text-gray-300",
                                                        }}
                                                        startContent={
                                                            <Icon icon="mdi:map-marker" width="20" height="20"
                                                                  className="text-yellow-400"/>
                                                        }
                                                    >
                                                        <SelectItem key="北京"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            北京
                                                        </SelectItem>
                                                        <SelectItem key="上海"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            上海
                                                        </SelectItem>
                                                        <SelectItem key="广州"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            广州
                                                        </SelectItem>
                                                        <SelectItem key="深圳"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            深圳
                                                        </SelectItem>
                                                        <SelectItem key="杭州"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            杭州
                                                        </SelectItem>
                                                        <SelectItem key="南京"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            南京
                                                        </SelectItem>
                                                        <SelectItem key="成都"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            成都
                                                        </SelectItem>
                                                        <SelectItem key="武汉"
                                                                    classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                                            武汉
                                                        </SelectItem>
                                                    </Select>

                                                </div>

                                                {/* 意愿选择 */}
                                                <div className="space-y-6 -mt-2">
                                                    <Checkbox
                                                        className="max-w-full"
                                                        isSelected={form.willingToRelocate}
                                                        onValueChange={(value) => handleInputChange('willingToRelocate', value)}
                                                        classNames={{
                                                            base: "max-w-full mr-2",
                                                            label: "text-purple-200",
                                                            wrapper: "bg-gradient-to-r from-purple-300/50 to-indigo-300/50 border border-purple-700/50 rounded-lg p-3 hover:from-purple-800/60 hover:to-indigo-800/60 transition-all duration-300"
                                                        }}
                                                    >
                                                        愿意异地办公
                                                    </Checkbox>

                                                    <Checkbox
                                                        isSelected={form.careAboutEducation}
                                                        onValueChange={(value) => handleInputChange('careAboutEducation', value)}
                                                        classNames={{
                                                            base: "max-w-full",
                                                            label: "text-purple-200",
                                                            wrapper: "bg-gradient-to-r from-purple-300/50 to-indigo-300/50 border border-purple-700/50 rounded-lg p-3 hover:from-purple-800/60 hover:to-indigo-800/60 transition-all duration-300"
                                                        }}
                                                    >
                                                        在意当地教育资源
                                                    </Checkbox>

                                                    <Checkbox
                                                        isSelected={form.careAboutLivingStandard}
                                                        onValueChange={(value) => handleInputChange('careAboutLivingStandard', value)}
                                                        classNames={{
                                                            base: "max-w-full",
                                                            label: "text-purple-200",
                                                            wrapper: "bg-gradient-to-r from-purple-300/50 to-indigo-300/50 border border-purple-700/50 rounded-lg p-3 hover:from-purple-800/60 hover:to-indigo-800/60 transition-all duration-300"
                                                        }}
                                                    >
                                                        在意当地生活水平
                                                    </Checkbox>
                                                </div>


                                                {/* 生成报告按钮 */}
                                                <Button
                                                    onPress={generateReport}
                                                    isLoading={loading}
                                                    isDisabled={!isFormValid() || loading}
                                                    className={`w-full -mt-2 font-bold rounded-xl py-7 text-lg ${
                                                        isFormValid()
                                                            ? "bg-gradient-to-r from-purple-400 to-indigo-700 hover:from-blue-500 hover:to-indigo-800 shadow-lg hover:shadow-blue-500/20"
                                                            : "bg-gray-700 cursor-not-allowed"
                                                    }`}
                                                    startContent={loading ? null :
                                                        <Icon icon="mdi:file-chart" width="24" height="24"/>}
                                                >
                                                    {loading ? "正在生成报告，预计30秒左右..." : "一键生成推荐报告"}
                                                </Button>

                                                {/* 会员提示 */}
                                                {membershipLevel ? (
                                                    <div
                                                        className="bg-gradient-to-r from-gray-700 to-gray-900 border border-gray-600 rounded-xl p-5">
                                                        <div className="flex items-start">
                                                            <Icon icon="mdi:crown" width="24" height="24"
                                                                  className="text-yellow-500 mr-2 mt-0.5"/>
                                                            <div>
                                                                <h3 className="font-bold text-white">VIP高级会员专享</h3>
                                                                <p className="text-gray-400 text-sm mt-1">
                                                                    当前会员等级享有无限次生成推荐报告权限
                                                                </p>
                                                                <div className="mt-3 flex items-center">
                                                                    <span
                                                                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                                                                        <Icon icon="mdi:infinity" width="16" height="16"
                                                                              className="mr-1"/>
                                                                        无限次数
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div
                                                        className="bg-gradient-to-r from-gray-700 to-gray-900 border border-gray-600 rounded-xl p-5">
                                                        <div className="flex items-start">
                                                            <Icon icon="mdi:crown" width="24" height="24"
                                                                  className="text-yellow-500 mr-2 mt-0.5"/>
                                                            <div>
                                                                <h3 className="font-bold text-white">免费会员体验</h3>
                                                                <p className="text-gray-400 text-sm mt-1">
                                                                    免费会员仅可生成一次推荐报告。升级会员可无限次生成专业报告。
                                                                </p>
                                                                <div
                                                                    className="mt-3 w-full bg-gray-600 rounded-full h-2.5">
                                                                    <div
                                                                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full"
                                                                        style={{width: `${reportCount >= 1 ? 100 : 0}%`}}
                                                                    ></div>
                                                                </div>
                                                                <p className="text-xs text-gray-500 mt-2">
                                                                    {reportCount >= 1 ? "已达到免费次数限制" : "还可生成1次报告"}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                            </div>
                                        </CardBody>
                                    </Card>
                                </div>

                                {/* 右侧：报告展示区域 */}
                                <div className="lg:col-span-2">
                                    {showReport ? (
                                        <Card
                                            className="bg-gradient-to-br from-gray-200 to-red-900 border border-gray-700 rounded-2xl shadow-xl overflow-hidden h-full">
                                            <CardHeader
                                                className="bg-gradient-to-r from-gray-800 to-red-200 py-6 px-6 border-b border-gray-700">
                                                <div className="flex justify-between items-center">
                                                    <h2 className="text-2xl font-bold text-white flex items-center">
                                                        <Icon icon="mdi:file-chart" width="28" height="28"
                                                              className="mr-2 text-blue-500"/>
                                                        智能推荐报告
                                                    </h2>
                                                </div>
                                                <Button
                                                    onPress={resetForm}
                                                    className="absolute top-6 right-6 bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800 text-white shadow-lg"
                                                    startContent={<Icon icon="mdi:refresh" width="20" height="20"/>}
                                                >
                                                    重新生成
                                                </Button>

                                            </CardHeader>

                                            <CardBody className="px-6 py-6">
                                                <div className="space-y-7">
                                                    {recommendations.length > 0 ? (
                                                        recommendations.map((job, index) => (
                                                            <div
                                                                key={job.id}
                                                                className="border border-gray-700 rounded-2xl p-6 hover:border-blue-500/70 transition-all duration-500 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800/90 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10"
                                                            >
                                                                <div className="flex justify-between items-start">
                                                                    <div className="flex-1">
                                                                        <div
                                                                            className="flex flex-col md:flex-row md:items-center gap-3">
                                                                            <h3 className="text-xl font-bold text-white">{job.name}</h3>
                                                                            <span
                                                                                className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-xs font-bold px-3 py-1 rounded-full w-fit">
              匹配度: {job.score.toFixed(1)}
            </span>
                                                                        </div>
                                                                        <div className="mt-3 space-y-2">
                                                                            <p className="text-gray-300 font-medium">{job.employer}</p>
                                                                            <p className="text-gray-400 text-sm">{job.sponsor}</p>
                                                                        </div>
                                                                    </div>
                                                                    <div
                                                                        className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 border border-blue-700/30 rounded-full w-12 h-12 flex items-center justify-center ml-4">
                                                                        <span
                                                                            className="text-blue-300 font-bold text-lg">#{index + 1}</span>
                                                                    </div>
                                                                </div>

                                                                <div className="mt-6 pt-6 border-t border-gray-700">
                                                                    <h4 className="font-bold text-white flex items-center">
                                                                        <Icon icon="mdi:book-education" width="20"
                                                                              height="20"
                                                                              className="mr-2 text-blue-500"/>
                                                                        专业要求
                                                                    </h4>
                                                                    <p className="text-gray-300 mt-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-lg p-4">
                                                                        {job.major_requirement}
                                                                    </p>
                                                                </div>

                                                                {job.notes && (
                                                                    <div className="mt-5 pt-5 border-t border-gray-700">
                                                                        <h4 className="font-bold text-white flex items-center">
                                                                            <Icon icon="mdi:information" width="20"
                                                                                  height="20"
                                                                                  className="mr-2 text-yellow-500"/>
                                                                            重要提醒
                                                                        </h4>
                                                                        <div
                                                                            className="mt-3 bg-gradient-to-r from-red-900/20 to-orange-900/20 border-l-4 border-red-500 rounded-r-lg p-4">
                                                                            <p className="text-red-300">{job.notes}</p>
                                                                        </div>
                                                                    </div>
                                                                )}

                                                                <div className="mt-6 flex flex-wrap gap-3">
                                                                    <Button
                                                                        className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-medium rounded-lg shadow-lg"
                                                                        startContent={<Icon icon="mdi:heart-outline"
                                                                                            width="20" height="20"/>}
                                                                        onPress={() => handleCollect(job.id)}
                                                                    >
                                                                        收藏岗位
                                                                    </Button>
                                                                    <Button
                                                                        className="bg-gradient-to-r from-purple-600 to-red-500 hover:from-purple-700 hover:to-red-600 text-white font-medium rounded-lg shadow-lg"
                                                                        startContent={<Icon icon="mdi:eye" width="20"
                                                                                            height="20"/>}
                                                                        onPress={() => handleWatchJobDetail(job.id)}
                                                                    >
                                                                        查看详情
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        ))
                                                    ) : showReport ? (
                                                        <div
                                                            className="border border-gray-700 rounded-2xl p-8 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800/90 shadow-xl text-center">
                                                            <div className="flex justify-center mb-6">
                                                                <div
                                                                    className="bg-gradient-to-r from-gray-700 to-gray-800 border-2 border-gray-600 rounded-full w-24 h-24 flex items-center justify-center">
                                                                    <Icon icon="mdi:file-remove" width="48" height="48"
                                                                          className="text-yellow-400"/>
                                                                </div>
                                                            </div>
                                                            <h3 className="text-2xl font-bold text-white mb-3">暂无匹配岗位</h3>
                                                            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                                                                根据您选择的意向城市"{form.city}"，我们暂时没有找到与您专业背景匹配的岗位。
                                                            </p>

                                                            <div
                                                                className="bg-gradient-to-r from-gray-700/50 to-gray-800/50 border border-gray-600 rounded-xl p-6 mb-8">
                                                                <h4 className="font-bold text-white flex items-center justify-center mb-4">
                                                                    <Icon icon="mdi:lightbulb-on" width="24" height="24"
                                                                          className="mr-2 text-yellow-500"/>
                                                                    建议尝试以下方法
                                                                </h4>
                                                                <ul className="space-y-3 text-gray-300 text-left max-w-md mx-auto">
                                                                    <li className="flex items-start">
                                                                        <Icon icon="mdi:check-circle" width="20"
                                                                              height="20"
                                                                              className="text-green-500 mr-2 mt-0.5 flex-shrink-0"/>
                                                                        <span>更换其他意向城市，扩大选择范围</span>
                                                                    </li>
                                                                    <li className="flex items-start">
                                                                        <Icon icon="mdi:check-circle" width="20"
                                                                              height="20"
                                                                              className="text-green-500 mr-2 mt-0.5 flex-shrink-0"/>
                                                                        <span>调整选岗偏好，如异地办公意愿</span>
                                                                    </li>
                                                                    <li className="flex items-start">
                                                                        <Icon icon="mdi:check-circle" width="20"
                                                                              height="20"
                                                                              className="text-green-500 mr-2 mt-0.5 flex-shrink-0"/>
                                                                        <span>完善个人资料中的专业信息</span>
                                                                    </li>
                                                                </ul>
                                                            </div>

                                                            <Button
                                                                onPress={resetForm}
                                                                className="bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800 text-white font-medium rounded-xl px-8 py-3 shadow-lg"
                                                                startContent={<Icon icon="mdi:refresh" width="20"
                                                                                    height="20"/>}
                                                            >
                                                                重新选择城市
                                                            </Button>
                                                        </div>
                                                    ) : null}

                                                    <div
                                                        className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800/90 rounded-2xl p-6 border border-gray-700 shadow-xl">
                                                        <h3 className="font-bold text-xl text-white flex items-center">
                                                            <Icon icon="mdi:lightbulb-on" width="24" height="24"
                                                                  className="mr-2 text-yellow-500"/>
                                                            选岗建议
                                                        </h3>
                                                        <p className="mt-3 text-gray-300 leading-relaxed">
                                                            根据您的专业背景和选岗偏好，我们建议您重点关注前3个推荐岗位。
                                                            这些岗位与您的专业匹配度高，且符合您的地域偏好。
                                                            建议您详细了解各岗位的具体要求，并结合自身情况进行选择。
                                                        </p>
                                                    </div>
                                                </div>
                                            </CardBody>

                                        </Card>
                                    ) : (
                                        <div
                                            className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-700 to-red-200 border-2 border-dashed border-gray-700 rounded-2xl p-16 text-center max-h-[500px]">
                                            <div
                                                className="bg-gradient-to-r from-gray-700 to-gray-800 border-2 border-gray-600 rounded-full w-28 h-28 flex items-center justify-center mb-8">
                                                <Icon icon="mdi:file-chart-outline" width="56" height="56"
                                                      className="text-yellow-400"/>
                                            </div>
                                            <h3 className="text-3xl font-bold text-purple-200 mb-3">智能推荐报告</h3>
                                            <p className="text-white-400 max-w-md text-lg">
                                                填写选岗意愿后，点击"一键生成推荐报告"按钮，系统将为您生成专属的职位推荐报告。
                                            </p>
                                            <div className="mt-8 flex items-center text-yellow-500">
                                                <Icon icon="mdi:information" width="24" height="24" className="mr-2"/>
                                                <span
                                                    className="text-lg">报告将根据您的偏好和专业背景进行智能匹配</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* 升级会员模态框 */}
                        <Modal
                            isOpen={showUpgradeModal}
                            onClose={() => setShowUpgradeModal(false)}
                            className="max-w-md mx-auto"
                        >
                            <ModalContent
                                className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl">
                                <ModalHeader className="flex flex-col gap-1 text-center pb-2">
                                    <div
                                        className="bg-gradient-to-r from-gray-700 to-gray-800 border-2 border-gray-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                        <Icon icon="mdi:crown" width="32" height="32" className="text-yellow-500"/>
                                    </div>
                                    <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                                        升级会员解锁更多功能
                                    </h3>
                                    <p className="text-gray-400 mt-2">
                                        免费会员仅可生成一次推荐报告
                                    </p>
                                </ModalHeader>

                                <ModalBody className="px-6 py-4">
                                    <div
                                        className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-xl p-5 mb-5 border border-gray-600">
                                        <h4 className="font-bold text-white mb-3 flex items-center">
                                            <Icon icon="mdi:star" width="20" height="20"
                                                  className="mr-2 text-yellow-500"/>
                                            会员专享功能
                                        </h4>
                                        <ul className="space-y-3">
                                            <li className="flex items-start">
                                                <Icon icon="mdi:check-circle" width="20" height="20"
                                                      className="text-green-500 mr-2 mt-0.5 flex-shrink-0"/>
                                                <span className="text-gray-300">无限次生成智能推荐报告</span>
                                            </li>
                                            <li className="flex items-start">
                                                <Icon icon="mdi:check-circle" width="20" height="20"
                                                      className="text-green-500 mr-2 mt-0.5 flex-shrink-0"/>
                                                <span className="text-gray-300">专属岗位推荐算法</span>
                                            </li>
                                            <li className="flex items-start">
                                                <Icon icon="mdi:check-circle" width="20" height="20"
                                                      className="text-green-500 mr-2 mt-0.5 flex-shrink-0"/>
                                                <span className="text-gray-300">详细岗位对比分析</span>
                                            </li>
                                            <li className="flex items-start">
                                                <Icon icon="mdi:check-circle" width="20" height="20"
                                                      className="text-green-500 mr-2 mt-0.5 flex-shrink-0"/>
                                                <span className="text-gray-300">优先获取最新职位信息</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="text-center">
                                        <p className="text-gray-400">
                                            立即升级会员，解锁无限次智能推荐报告功能
                                        </p>
                                    </div>
                                </ModalBody>

                                <ModalFooter className="flex flex-col gap-3 px-6 pb-6">
                                    <Button
                                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold rounded-xl py-3"
                                        onPress={() => {
                                            setShowUpgradeModal(false);
                                            Router.push('/pricing');
                                        }}
                                        startContent={<Icon icon="mdi:crown" width="20" height="20"/>}
                                    >
                                        立即升级会员
                                    </Button>
                                    <Button
                                        className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-xl py-3"
                                        variant="flat"
                                        onPress={() => setShowUpgradeModal(false)}
                                    >
                                        稍后再说
                                    </Button>
                                </ModalFooter>
                            </ModalContent>
                        </Modal>
                    </div>
                </Tab>

            </Tabs>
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
                                    onPress={handleLogin}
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
            <Modal
                isOpen={showProfileModal}
                onClose={() => setShowProfileModal(false)}
                className="max-w-md mx-auto"
            >
                <ModalContent
                    className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl">
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1 text-center">
                                <h3 className="text-2xl font-bold">
                                    <span>🎯 </span>
                                    <span
                                        className=" bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                    让推荐更懂你
                                </span>
                                </h3>
                                <p className="text-gray-400 text-sm mt-2">
                                    补充个人资料，解锁专属岗位匹配与分析服务
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="flex flex-col items-center py-4">
                                    <div
                                        className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 p-6 rounded-2xl mb-6">
                                        <svg className="w-16 h-16 text-cyan-400 mx-auto" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                        </svg>
                                    </div>
                                    <div
                                        className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 text-start mb-4">
                                        <p className="text-lg font-medium mb-2">
                                            为你量身定制的职位推荐正在等待！
                                        </p>
                                        <p className="text-sm text-gray-400">
                                            完善资料后将立即获得以下专属功能：
                                        </p>
                                    </div>

                                    <ul className="space-y-3 w-full max-w-xs">
                                        <li className="flex items-center text-gray-400">
                                            <svg className="w-5 h-5 text-cyan-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                            </svg>
                                            🔍 智能匹配最适合你的岗位
                                        </li>
                                        <li className="flex items-center text-gray-400">
                                            <svg className="w-5 h-5 text-cyan-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                            </svg>
                                            🎓 自动筛选“你的专业可报”职位
                                        </li>
                                        <li className="flex items-center text-gray-400">
                                            <svg className="w-5 h-5 text-cyan-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                            </svg>
                                            📊 获取个性化求职分析报告
                                        </li>
                                    </ul>
                                    <div
                                        className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 text-center mt-10 font-bold">
                                        只需1分钟，开启更高效的求职体验！
                                    </div>

                                </div>
                            </ModalBody>
                            <ModalFooter className="flex flex-col gap-3">
                                {/* 进度条部分 */}
                                <div className="w-full">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm text-gray-400">资料完善进度</span>
                                        <span
                                            className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                                            30%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full transition-all duration-500 ease-out"
                                            style={{width: '30%'}}
                                        ></div>
                                    </div>
                                    <div className="mt-1 text-right">
                                        <span className="text-xs text-red-400 font-bold animate-pulse">
                                            ⏰ 仅需1分钟，但价值巨大！
                                        </span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium rounded-xl py-3"
                                    radius="none"
                                    onPress={handleCompleteProfile}
                                >
                                    立即完善
                                </Button>
                                <Button
                                    className="w-full bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium rounded-xl py-3"
                                    radius="none"
                                    variant="flat"
                                    onPress={onClose}
                                >
                                    跳过，稍后再说
                                </Button>
                            </ModalFooter>

                        </>
                    )}
                </ModalContent>
            </Modal>
        </section>
    );
};

export default AnnouncementPage;
