// app/job/page.tsx
"use client"
import React, {useState, useEffect} from 'react';
import {Input} from "@heroui/input";
import {Button} from "@heroui/button";
import {Card, CardBody, CardFooter} from "@heroui/card";
import {Chip} from "@heroui/chip";
import {Pagination} from "@heroui/pagination";
import {Select, SelectItem} from "@heroui/select";
import {Job, JobFilter} from "@/types/entity";
import {getUserInfoSync} from "@/store/userStore";
import jobService from "@/service/jobService";
import {addToast, ToastProvider} from "@heroui/toast";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter} from "@heroui/modal";
import {Tooltip} from "@heroui/tooltip";
import {useRouter} from 'next/navigation';
// import {JobIcon} from "@/components/icons";

const JobPage = () => {
    const Router = useRouter();
    const [nameFilter, setNameFilter] = useState('');
    const [cityFilter, setCityFilter] = useState<string | undefined>(undefined);
    const [educationFilter, setEducationFilter] = useState<string | undefined>(undefined);
    const [degreeFilter, setDegreeFilter] = useState<string | undefined>(undefined);
    const [employmentStatusFilter, setEmploymentStatusFilter] = useState('');
    const [workExperienceFilter, setWorkExperienceFilter] = useState<string | undefined>(undefined);
    const [politicalStatusFilter, setPoliticalStatusFilter] = useState<string | undefined>(undefined);
    const [grassrootsExperienceFilter, setGrassrootsExperienceFilter] = useState('');
    const [professionalInterviewFilter, setProfessionalInterviewFilter] = useState('');
    const [jobs, setJobs] = useState<Job[]>([]);
    const [collectedJobs, setCollectedJobs] = useState<number[]>([]);
    // const [comparedJobs, setComparedJobs] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const {uuid, open_id, profile_finished} = getUserInfoSync();
    const [pageSize, setPageSize] = useState(6);
    const [current, setCurrent] = useState(1);
    const [total, setTotal] = useState(0);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [isMajorSearchLoading, setIsMajorSearchLoading] = useState(false);


    const getQueryParams = () => {
        const params = new URLSearchParams(window.location.search);
        return {id: params.get("id")};
    };

    const handleSearch = async (params: JobFilter) => {
        setLoading(true);
        const {id} = getQueryParams();
        const newParams = {...params, recruitment_id: id, uuid};
        const res = await jobService.getJobs(newParams);
        setJobs(res.data);
        setTotal(res.total)
        setLoading(false)
    };

    const handleCollect = async (jobId: number) => {
        if (!open_id) {
            addToast({
                title: '提示',
                description: '请先登录',
            })
            setShowLoginModal(true); // 打开登录弹窗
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
                        description: '已取消收藏',
                        color: 'success',
                    }
                )
                setCollectedJobs((prev) => prev.filter((id) => id !== jobId));
            } else {
                addToast(
                    {
                        title: '提示',
                        description: '取消收藏失败',
                        color: 'danger',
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
                        description: '已收藏',
                        color: 'success',
                    }
                )
                setCollectedJobs((prev) => [...prev, jobId]);
            } else {
                addToast(
                    {
                        title: '提示',
                        description: '收藏失败',
                        color: 'danger',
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

            // 获取对比的职位
            // const compareRes = await jobService.getCompareJobs(uuid);
            // if (compareRes.code === 0) {
            //     const comparedIds = compareRes.data.map((job) => job.id);
            //     setComparedJobs(comparedIds);
            // }
        } catch (error) {
            console.error("获取用户职位状态失败:", error);
        }
    };
    // const handleCompare = async (jobId: number) => {
    //     if (!open_id) {
    //         addToast({
    //             title: '提示',
    //             description: '请先完成登录',
    //         })
    //         setShowLoginModal(true); // 打开登录弹窗
    //         return;
    //     }
    //     const isCompared = comparedJobs.includes(jobId);
    //     if (isCompared) {
    //         // 取消对比
    //         const res = await jobService.unCompareJob({uuid, job_id: jobId});
    //         if (res.code === 0) {
    //             addToast(
    //                 {
    //                     title: '提示',
    //                     description: '取消对比成功',
    //                     color: 'success',
    //                 }
    //             )
    //             setComparedJobs((prev) => prev.filter((id) => id !== jobId));
    //         } else {
    //             addToast(
    //                 {
    //                     title: '提示',
    //                     description: '取消对比失败',
    //                     color: 'danger',
    //                 }
    //             )
    //         }
    //     } else {
    //         const res = await jobService.compareJob({uuid, job_id: jobId});
    //         if (res.code === 0) {
    //             addToast(
    //                 {
    //                     title: '提示',
    //                     description: '🎉 已成功添加岗位至对比库，可前往查看详细对比分析',
    //                     color: 'success',
    //                 }
    //             )
    //         } else {
    //             addToast(
    //                 {
    //                     title: '提示',
    //                     description: '添加对比失败',
    //                     color: 'danger',
    //                 }
    //             )
    //         }
    //     }
    // };
    const onSearchByMajor = () => {
        if (!open_id) {
            // 未登录，显示登录弹窗
            setShowLoginModal(true);
            return;
        }

        // 检查用户是否填写资料
        if (!profile_finished) {
            // 未完善资料，显示完善资料弹窗
            setShowProfileModal(true);
            return;
        }
        setIsMajorSearchLoading(true);
        setTimeout(() => {
            handleSearch({
                major: 1,
                name: nameFilter,
                city: cityFilter,
                political_status: politicalStatusFilter,
                experience: workExperienceFilter,
                recruitment_target: employmentStatusFilter,
                education_level: educationFilter,
                degree_level: degreeFilter,
                need_professional_interview: professionalInterviewFilter,
                grassroots_experience: grassrootsExperienceFilter,
                current: current,
                pageSize: pageSize,
            }).finally(() => {
                // 搜索完成后关闭加载状态
                setIsMajorSearchLoading(false);
            });
        }, 5000);

    };
    const handleCompleteProfile = () => {
        setShowProfileModal(false);
        Router.push("/profile");
    };

    const handleLogin = () => {
        setShowLoginModal(false);
        Router.push("/login");
    };

    const onWatchJobDetail = async (jobId: number) => {
        if (!open_id) {
            addToast({
                title: '提示',
                description: '请先完成登录',
            })
            setShowLoginModal(true); // 打开登录弹窗
            return;
        }
        const urlSafeBase64Encode = (str: string) => {
            return btoa(str)
                .replace(/\+/g, "-")
                .replace(/\//g, "_")
                .replace(/=/g, "");
        };
        const encodedId = urlSafeBase64Encode(jobId.toString() + "#" + uuid);
        Router.push(`/job-detail?id=${encodedId}`);
    };

    useEffect(() => {
        getUserJobStatus();
        handleSearch({
            name: nameFilter,
            city: cityFilter,
            political_status: politicalStatusFilter,
            experience: workExperienceFilter,
            recruitment_target: employmentStatusFilter,
            education_level: educationFilter,
            degree_level: degreeFilter,
            need_professional_interview: professionalInterviewFilter,
            grassroots_experience: grassrootsExperienceFilter,
            current: current,
            pageSize: pageSize,
        })
    }, [nameFilter, cityFilter, politicalStatusFilter, workExperienceFilter, employmentStatusFilter, educationFilter, degreeFilter, grassrootsExperienceFilter, professionalInterviewFilter, current, pageSize]);

    const subCategories = {
        city: [
            {id: "北京", name: '北京'},
            {id: "上海", name: '上海'},
            {id: "广州", name: '广州'},
            {id: "深圳", name: '深圳'},
            {id: "杭州", name: '杭州'},
            {id: "天津", name: '天津'},
            {id: "重庆", name: '重庆'},
            {id: "南京", name: '南京'},
            {id: "西安", name: '西安'},
            {id: "苏州", name: '苏州'},
            {id: "厦门", name: '厦门'},
            {id: "武汉", name: '武汉'},
            {id: "郑州", name: '郑州'},
            {id: "长沙", name: '长沙'},
            {id: "青岛", name: '青岛'},
            {id: "无锡", name: '无锡'},
        ],
        education: [
            {id: "仅限大专", name: '仅限大专'},
            {id: "大专及以上", name: '大专及以上'},
            {id: "大专/高职及以上", name: '大专/高职及以上'},
            {id: "大专或本科", name: '大专或本科'},
            {id: "仅限本科", name: '仅限本科'},
            {id: "本科及以上", name: '本科及以上'},
            {id: "本科或硕士研究生", name: '本科或硕士研究生'},
            {id: "仅限硕士研究生", name: '仅限硕士研究生'},
            {id: "硕士研究生及以上", name: '硕士研究生及以上'},
            {id: "仅限博士研究生", name: '仅限博士研究生'},
        ],
        degree: [
            {id: "不限", name: '不限'},
            {id: "无要求", name: '无要求'},
            {id: "学士", name: '学士'},
            {id: "学士及以上", name: '学士及以上'},
            {id: "硕士", name: '硕士'},
            {id: "硕士及以上", name: '硕士及以上'},
            {id: "博士", name: '博士'},
            {id: "与最高学历相对应的学位", name: '与最高学历相对应的学位'},
        ],
        employmentStatus: [
            {id: '应届毕业生', name: '应届毕业生'},
            {id: '非应届毕业生', name: '非应届毕业生'},
        ],
        workExperience: [
            {id: "经验不限制", name: '经验不限'},
            {id: "一年以上", name: '一年以上'},
            {id: "两年以上", name: '两年以上'},
            {id: "三年以上", name: '三年以上'},
            {id: "四年以上", name: '四年以上'},
            {id: "五年以上", name: '五年以上'},
        ],
        politicalStatus: [
            {id: 'common', name: '群众'},
            {id: 'league', name: '共青团员'},
            {id: 'party', name: '中共党员'},
            {id: 'democracy', name: '民主党派'},
            {id: 'none', name: '无党派人士'}
        ],
        grassrootsExperience: [
            {id: "无限制", name: '无限制'},
            {id: "大学生村官", name: '大学生村官'},
            {id: "三支一扶", name: '三支一扶'},
            {id: "大学生志愿服务西部计划", name: '大学生志愿服务西部计划'},
            {id: "在军队服役5年（含）以上的高校毕业生退役士兵", name: '在军队服役5年（含）以上的高校毕业生退役士兵'},
            {id: "农村义务教育阶段学校教师特设岗位计划", name: '农村义务教育阶段学校教师特设岗位计划'},
            {id: "优秀居民区干部", name: '优秀居民区干部'},
            {id: "优秀村干部", name: '优秀村干部'},
        ],
        professionalInterview: [
            {id: 1, name: '是'},
            {id: 0, name: '否'}
        ],
        recruitmentCount: [
            {id: '1-5', name: '1-5人'},
            {id: '6-10', name: '6-10人'},
            {id: '10+', name: '10人以上'}
        ]
    };
    return (
        <section className="min-h-screen  text-gray-100 p-4 md:p-8 -mt-13">
            <ToastProvider placement="top-center" toastOffset={16}/>
            <div className="max-w-7xl mx-auto">
                <div className="text-center">
                    <h1 className="text-xl md:text-xl font-bold mb-1">
                        <span>🔍 </span>
                        <span
                            className="bg-gradient-to-r from-yellow-200 via-orange-200 to-pink-300 bg-clip-text text-transparent">找到我的理想岗位
                    </span>
                    </h1>
                </div>
                {/* 搜索和筛选区域 */}
                <div className="mb-4 bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-700">
                    <div className="flex flex-col md:flex-row gap-4 mb-4">
                        <div className="flex-1">
                            <Input
                                aria-label="搜索职位"
                                placeholder="输入职位名称、单位，快速定位心仪岗位"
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
                            />
                        </div>
                        <Tooltip content="精准筛选岗位，根据以下条件筛选匹配岗位" placement="top" closeDelay={0}>
                            <Button
                                className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium px-6 rounded-xl"
                                radius="none"
                                onPress={() => handleSearch({
                                    name: nameFilter,
                                    political_status: politicalStatusFilter,
                                    experience: workExperienceFilter,
                                    recruitment_target: employmentStatusFilter,
                                    education_level: educationFilter,
                                    degree_level: degreeFilter,
                                    need_professional_interview: professionalInterviewFilter,
                                    grassroots_experience: grassrootsExperienceFilter,
                                    current: current,
                                    pageSize: pageSize
                                })}
                            >
                                搜索
                            </Button>
                        </Tooltip>
                        <Tooltip content="智能识别专业匹配岗位" placement="top" closeDelay={0}>
                            <Button
                                className="bg-gradient-to-r from-gray-400 via-green-500 to-red-400 hover:from-cyan-500 hover:to-purple-500 text-white font-medium px-6 rounded-xl relative"
                                radius="none"
                                onPress={onSearchByMajor}
                                isLoading={loading}
                            >
    <span className="flex items-center">
        我的专业可报
        <span className="ml-2 bg-yellow-500 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            VIP
        </span>
    </span>
                            </Button>

                        </Tooltip>
                    </div>

                    {/* 分类筛选 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-8 gap-3 mb-4">
                        {/* 城市筛选 */}
                        <Select
                            aria-label="岗位城市"
                            placeholder="岗位城市"
                            isClearable
                            selectedKeys={cityFilter ? [cityFilter] : []}
                            onChange={(e) => setCityFilter(e.target.value || undefined)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    educationFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                            }}
                            startContent={
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor"
                                     viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                                </svg>
                            }
                        >
                            {subCategories.city.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>
                        {/* 学历筛选 */}
                        <Select
                            aria-label="学历要求"
                            placeholder="学历要求"
                            isClearable
                            selectedKeys={educationFilter ? [educationFilter] : []}
                            onChange={(e) => setEducationFilter(e.target.value || undefined)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    educationFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                                popoverContent: "min-w-[200px]"
                            }}
                            startContent={
                                <svg
                                    className={`w-4 h-4 ${educationFilter ? 'text-cyan-400' : 'text-gray-500'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M12 14l9-5-9-5-9 5 9 5z"/>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M12 14l9-5-9-5-9 5 9 5z"/>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M12 14l6.16-3.422a12.083 12.083 0 01.665 2.475A12.084 12.084 0 0112 16.5a12.084 12.084 0 01-6.825-2.025 12.083 12.083 0 01.665-2.475L12 14z"/>
                                </svg>
                            }
                        >
                            {subCategories.education.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>

                        {/* 学位筛选 */}
                        <Select
                            aria-label="学位要求"
                            placeholder="学位要求"
                            isClearable
                            selectedKeys={degreeFilter ? [degreeFilter] : []}
                            onChange={(e) => setDegreeFilter(e.target.value)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    degreeFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                                popoverContent: "min-w-[220px]"
                            }}
                            startContent={
                                <svg
                                    className={`w-4 h-4 ${degreeFilter ? 'text-cyan-400' : 'text-gray-500'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                </svg>
                            }
                        >
                            {subCategories.degree.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>

                        {/* 就业身份筛选 */}
                        <Select
                            aria-label="就业身份"
                            placeholder="就业身份"
                            isClearable
                            selectedKeys={employmentStatusFilter ? [employmentStatusFilter] : []}
                            onChange={(e) => setEmploymentStatusFilter(e.target.value)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    employmentStatusFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                            }}
                            startContent={
                                <svg
                                    className={`w-4 h-4 ${employmentStatusFilter ? 'text-cyan-400' : 'text-gray-500'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                            }
                        >
                            {subCategories.employmentStatus.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>

                        {/* 基层工作年限筛选 */}
                        <Select
                            aria-label="工作年限"
                            placeholder="工作年限"
                            isClearable
                            selectedKeys={workExperienceFilter ? [workExperienceFilter] : []}
                            onChange={(e) => setWorkExperienceFilter(e.target.value)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    workExperienceFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                            }}
                            startContent={
                                <svg
                                    className={`w-4 h-4 ${workExperienceFilter ? 'text-cyan-400' : 'text-gray-500'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                            }
                        >
                            {subCategories.workExperience.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>

                        {/* 政治面貌筛选 */}
                        <Select
                            aria-label="政治面貌"
                            placeholder="政治面貌"
                            isClearable
                            selectedKeys={politicalStatusFilter ? [politicalStatusFilter] : []}
                            onChange={(e) => setPoliticalStatusFilter(e.target.value)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    politicalStatusFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                            }}
                            startContent={
                                <svg
                                    className={`w-4 h-4 ${politicalStatusFilter ? 'text-cyan-400' : 'text-gray-500'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                                </svg>
                            }
                        >
                            {subCategories.politicalStatus.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>

                        {/* 基层经历筛选 */}
                        <Select
                            aria-label="基层经历"
                            placeholder="基层经历"
                            isClearable
                            selectedKeys={grassrootsExperienceFilter ? [grassrootsExperienceFilter] : []}
                            onChange={(e) => setGrassrootsExperienceFilter(e.target.value)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    grassrootsExperienceFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                                popoverContent: "min-w-[400px]"
                            }}
                            startContent={
                                <svg
                                    className={`w-4 h-4 ${grassrootsExperienceFilter ? 'text-cyan-400' : 'text-gray-500'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                                </svg>
                            }
                        >
                            {subCategories.grassrootsExperience.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>

                        {/* 专业面试筛选 */}
                        <Select
                            aria-label="专业面试"
                            placeholder="专业面试"
                            isClearable
                            selectedKeys={professionalInterviewFilter ? [professionalInterviewFilter] : []}
                            onChange={(e) => setProfessionalInterviewFilter(e.target.value)}
                            className="w-full"
                            classNames={{
                                trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${
                                    professionalInterviewFilter
                                        ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'
                                        : 'bg-gray-700/50 border-gray-600 text-gray-300'
                                }`,
                                listbox: "bg-gray-800",
                                listboxWrapper: "bg-gray-800",
                                innerWrapper: "text-gray-300",
                            }}
                            startContent={
                                <svg
                                    className={`w-4 h-4 ${professionalInterviewFilter ? 'text-cyan-400' : 'text-gray-500'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                                </svg>
                            }
                        >
                            {subCategories.professionalInterview.map((item) => (
                                <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>
                                    {item.name}
                                </SelectItem>
                            ))}
                        </Select>

                        {/* 招录人数筛选 */}
                        {/*<Select*/}
                        {/*    aria-label="招录人数"*/}
                        {/*    placeholder="招录人数"*/}
                        {/*    isClearable*/}
                        {/*    selectedKeys={recruitmentCountFilter ? [recruitmentCountFilter] : []}*/}
                        {/*    onChange={(e) => setRecruitmentCountFilter(e.target.value)}*/}
                        {/*    className="w-full"*/}
                        {/*    classNames={{*/}
                        {/*        trigger: `px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap ${*/}
                        {/*            recruitmentCountFilter*/}
                        {/*                ? 'bg-cyan-900/30 border-cyan-500 text-cyan-300'*/}
                        {/*                : 'bg-gray-700/50 border-gray-600 text-gray-300'*/}
                        {/*        }`,*/}
                        {/*        listbox: "bg-gray-800",*/}
                        {/*        listboxWrapper: "bg-gray-800",*/}
                        {/*        innerWrapper: "text-gray-300",*/}
                        {/*    }}*/}
                        {/*    startContent={*/}
                        {/*        <svg*/}
                        {/*            className={`w-4 h-4 ${recruitmentCountFilter ? 'text-cyan-400' : 'text-gray-500'}`}*/}
                        {/*            fill="none"*/}
                        {/*            stroke="currentColor"*/}
                        {/*            viewBox="0 0 24 24"*/}
                        {/*            xmlns="http://www.w3.org/2000/svg"*/}
                        {/*        >*/}
                        {/*            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}*/}
                        {/*                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>*/}
                        {/*        </svg>*/}
                        {/*    }*/}
                        {/*>*/}
                        {/*    {subCategories.recruitmentCount.map((item) => (*/}
                        {/*        <SelectItem key={item.name} classNames={{base: "text-gray-300 hover:bg-gray-700"}}>*/}
                        {/*            {item.name}*/}
                        {/*        </SelectItem>*/}
                        {/*    ))}*/}
                        {/*</Select>*/}
                    </div>

                    {/* 职位列表 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-2">
                        {jobs.length > 0 ? (
                            jobs.map((job) => (
                                <Card
                                    key={job.id}
                                    className="w-full rounded-2xl bg-gradient-to-br from-gray-200 via-gray-100 to-white dark:from-gray-600 dark:via-gray-900 dark:to-black hover:from-gray-300 hover:to-gray-100 dark:hover:from-gray-700 dark:hover:to-gray-900 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-gray-500/20">
                                    <CardBody className="p-5">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className=" text-white mb-1">{job.name}</h3>
                                                <p className="text-sm text-gray-400">{job.employer} · {job.city}</p>
                                            </div>
                                            <div
                                                className="bg-gray-700 border-2 border-dashed rounded-xl w-12 h-12 flex items-center justify-center">
                                                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor"
                                                     viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                                </svg>
                                            </div>

                                        </div>

                                        <div className="flex flex-wrap gap-2 mb-2">
                                            <Chip
                                                className="bg-gray-700/50 text-cyan-400 text-xs px-2 py-1 rounded-lg"
                                                size="sm"
                                            >
                                                {job.seniority
                                                    ? `${job.seniority}年以上`
                                                    : "经验不限"}
                                            </Chip>
                                            <Chip
                                                className="bg-gray-700/50 text-cyan-400 text-xs px-2 py-1 rounded-lg"
                                                size="sm"
                                            >
                                                {job.education_requirement}
                                            </Chip>
                                            {job.major_requirement
                                                .replace(/\d+/g, "")
                                                .split("、")
                                                .slice(0, 2)
                                                .map((major, index) => (
                                                    <Chip
                                                        className="bg-gray-700/50 text-cyan-400 text-xs px-2 py-1 rounded-lg"
                                                        size="sm"
                                                        key={index}
                                                    >
                                                        {major
                                                            .replace(/^[^：]*：/, "")
                                                            .replace(/^[^：]*；/, "")
                                                            .replace(/（[^）]*）/g, "")
                                                            .replace(/^[^：]*：/, "")}
                                                    </Chip>
                                                ))}
                                        </div>

                                        <div className="flex justify-between items-center">
                      <span
                          className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        {job.sponsor}
                      </span>
                                            <span className="text-gray-500 text-sm">{job.city}</span>
                                        </div>
                                    </CardBody>

                                    <CardFooter className="px-5 pb-3">
                                        <div className="flex gap-2 w-full">
                                            <Tooltip content="收藏职位" placement="top" color="primary">
                                                <Button
                                                    isIconOnly
                                                    className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium rounded-lg min-w-[40px]"
                                                    radius="none"
                                                    onPress={() => handleCollect(job.id)}
                                                >
                                                    <svg
                                                        className={`w-5 h-5 ${collectedJobs.includes(job.id) ? 'fill-current' : ''}`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                                        />
                                                    </svg>
                                                </Button>
                                            </Tooltip>

                                            <Button
                                                className="flex-1 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium rounded-xl"
                                                radius="none"
                                                onPress={() => onWatchJobDetail(job.id)}
                                            >
                                                查看详情
                                            </Button>
                                        </div>
                                    </CardFooter>

                                </Card>
                            ))
                        ) : (
                            <div className="col-span-full py-12">
                                <div
                                    className="max-w-md mx-auto text-center bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8 shadow-xl">
                                    <div className="flex justify-center mb-6">
                                        <div
                                            className="bg-gradient-to-r from-gray-700 to-gray-800 border-2 border-gray-600 rounded-full w-20 h-20 flex items-center justify-center">
                                            <svg className="w-10 h-10 text-yellow-400" fill="none" stroke="currentColor"
                                                 viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                            </svg>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">暂无匹配职位</h3>
                                    <p className="text-gray-400 mb-6">
                                        根据您当前的筛选条件，未找到相关职位信息
                                    </p>

                                    <div
                                        className="bg-gradient-to-r from-gray-700/50 to-gray-800/50 border border-gray-600 rounded-xl p-5 mb-6">
                                        <h4 className="font-bold text-white flex items-center justify-center mb-3">
                                            <svg className="w-5 h-5 text-yellow-500 mr-2" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                            </svg>
                                            建议尝试以下操作
                                        </h4>
                                        <ul className="space-y-2 text-gray-300 text-left">
                                            <li className="flex items-start">
                                                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                                                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                          d="M5 13l4 4L19 7"/>
                                                </svg>
                                                <span>减少筛选条件，扩大搜索范围</span>
                                            </li>
                                            <li className="flex items-start">
                                                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                                                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                          d="M5 13l4 4L19 7"/>
                                                </svg>
                                                <span>更换城市或学历要求等条件</span>
                                            </li>
                                            <li className="flex items-start">
                                                <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                                                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                          d="M5 13l4 4L19 7"/>
                                                </svg>
                                                <span>使用"我的专业可报"功能获取智能推荐</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <Button
                                        onPress={() => {
                                            // 清空所有筛选条件
                                            setNameFilter("");
                                            setCityFilter(undefined);
                                            setEducationFilter(undefined);
                                            setDegreeFilter(undefined);
                                            setEmploymentStatusFilter("");
                                            setWorkExperienceFilter(undefined);
                                            setPoliticalStatusFilter(undefined);
                                            setGrassrootsExperienceFilter("");
                                            setProfessionalInterviewFilter("");
                                        }}
                                        className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium rounded-xl px-6 py-2 shadow-lg"
                                    >
                                        清空筛选条件
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>


                    {/* 分页 */}
                    <div className="flex justify-center -mb-3">
                        <Pagination
                            total={Math.ceil(total / pageSize)}
                            dotsJump={5}
                            initialPage={1}
                            onChange={(page) => setCurrent(page)}
                            classNames={{
                                wrapper: "gap-2",
                                item: "w-10 h-10 rounded-full bg-gray-800 text-gray-300 hover:bg-cyan-600 hover:text-white",
                                cursor: "bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-full"
                            }}
                        />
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
            <Modal
                isOpen={isMajorSearchLoading}
                hideCloseButton
                className="max-w-md mx-auto"
            >
                <ModalContent
                    className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6">
                    <ModalBody className="flex flex-col items-center justify-center py-8">
                        <div className="mb-6">
                            <div
                                className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
                            正在努力获取
                        </h3>
                        <p className="text-gray-400 text-center">
                            根据您的专业智能匹配可报岗位中...
                        </p>
                    </ModalBody>
                </ModalContent>
            </Modal>


        </section>
    );
};

export default JobPage;
