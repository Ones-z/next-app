// app/favorites-and-compare/page.tsx
"use client"
import React, {useState, useEffect} from 'react';
import {Card, CardBody} from "@heroui/card";
import {Button} from "@heroui/button";
import {Checkbox} from "@heroui/checkbox";
import {Chip} from "@heroui/chip";
import jobService from "@/service/jobService";
import type {Job} from "@/types/entity";
import {getUserInfoSync} from "@/store/userStore";
import {ToastProvider, addToast} from "@heroui/toast";
import {useRouter} from "next/navigation";

export default function FavoritesAndComparePage() {
    const Router = useRouter();
    const [loading, setLoading] = useState(false);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [selectedJobs, setSelectedJobs] = useState<Job[]>([]);
    const {uuid} = getUserInfoSync();
    const [comparedJobs, setComparedJobs] = useState<number[]>([]);

    // 获取收藏的职位
    const fetchCollectJobs = async () => {
        setLoading(true);
        try {
            const res = await jobService.getCollectJobs(uuid);
            if (res.code === 0) {
                setJobs(res.data);
                setSelectedJobs(res.data.slice(0, 1));
            } else {
                addToast({
                    title: '提示',
                    description: '获取收藏职位失败',
                    color: 'danger',
                });
            }
        } catch (error) {
            addToast({
                title: '提示',
                description: '获取职位列表失败',
                color: 'danger',
            });
        } finally {
            setLoading(false);
        }
    };

    // 取消收藏职位
    const handleUnCollect = async (jobId: number) => {
        try {
            const res = await jobService.unCollectJob({uuid, job_id: jobId});
            if (res.code === 0) {
                addToast({
                    title: '提示',
                    description: '取消收藏成功',
                    color: 'success',
                });
                // 从列表中移除该职位
                const updatedJobs = jobs.filter((job) => job.id !== jobId);
                setJobs(updatedJobs);

                // 从对比列表中移除（如果存在）
                setSelectedJobs(prev => prev.filter(job => job.id !== jobId));
                setComparedJobs(prev => prev.filter(id => id !== jobId));
            } else {
                addToast({
                    title: '提示',
                    description: '取消收藏失败',
                    color: 'danger',
                });
            }
        } catch (error) {
            addToast({
                title: '提示',
                description: '取消收藏失败',
                color: 'danger',
            });
        }
    };

    // 处理对比选择
    const handleCompareSelect = (job: Job, checked: boolean) => {
        if (checked) {
            // 如果已选择3个职位，不允许再选择
            if (selectedJobs.length >= 3) {
                addToast({
                    title: '提示',
                    description: '最多只能选择3个职位进行对比',
                    color: 'warning',
                });
                return;
            }
            setSelectedJobs(prev => [...prev, job]);
        } else {
            setSelectedJobs(prev => prev.filter(j => j.id !== job.id));
        }
    };

    // 构建对比表格数据
    const buildComparisonData = () => {
        if (selectedJobs.length === 0) return [];

        const comparisonItems = [
            {key: "name", label: "职位名称", category: "基本信息"},
            {key: "sponsor", label: "主管单位", category: "基本信息"},
            {key: "employer", label: "用人单位", category: "基本信息"},
            {key: "city", label: "工作地点", category: "基本信息"},
            {key: "position_type", label: "岗位类别", category: "基本信息"},
            {key: "No", label: "岗位编号", category: "基本信息"},

            {key: "seniority", label: "经验要求", category: "任职要求"},
            {key: "education_requirement", label: "学历要求", category: "任职要求"},
            {key: "degree_requirement", label: "学位要求", category: "任职要求"},
            {key: "major_requirement", label: "专业要求", category: "任职要求"},
            {key: "political_status", label: "政治面貌", category: "任职要求"},
            {key: "recruitment_target", label: "是否应届", category: "任职要求"},
            {key: "age_limit", label: "年龄上限", category: "任职要求"},
            {key: "residency_requirement", label: "户籍要求", category: "任职要求"},

            {key: "headcount", label: "招聘人数", category: "招聘详情"},
            {key: "qualified_score", label: "最低合格分数线", category: "招聘详情"},
            {key: "interview_ratio", label: "面试比例", category: "招聘详情"},
            {key: "score_ratio", label: "成绩比例", category: "招聘详情"},

            {key: "duty", label: "岗位职责", category: "职位详情"},
            {key: "other_requirement", label: "其他要求", category: "职位详情"},
            {key: "notes", label: "注意事项", category: "职位详情"},
        ];

        // 按分类组织数据
        const categorizedData: any[] = [];
        let currentCategory = "";

        comparisonItems.forEach((item) => {
            if (item.category !== currentCategory) {
                currentCategory = item.category;
                categorizedData.push({
                    key: `category-${item.category}`,
                    property: item.category,
                    isCategory: true,
                });
            }

            const data: any = {
                key: item.key,
                property: item.label,
            };

            selectedJobs.forEach((job, index) => {
                data[`job${index}`] = job[item.key as keyof Job] || "-";
            });

            categorizedData.push(data);
        });

        return categorizedData;
    };

    const onWatchJobDetail = async (jobId: number) => {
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
        fetchCollectJobs();
    }, []);

    // 表格列定义
    const comparisonData = buildComparisonData();

    return (
        <div className="min-h-screen py-8 px-4 -mt-6">
            <ToastProvider placement="top-center"/>
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-white mb-2">收藏与对比</h1>
                    <p className="text-gray-400">管理您的收藏职位并进行对比分析</p>
                </div>

                {/* 收藏职位列表 */}
                <Card
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg mb-8">
                    <CardBody className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">收藏职位 ({jobs.length})</h2>
                            <div className="text-sm text-gray-400">
                                已选择对比: {selectedJobs.length}/3
                            </div>
                        </div>

                        {jobs.length > 0 ? (
                            <div className="grid grid-cols-1 gap-4">
                                {jobs.map((job) => (
                                    <div
                                        key={job.id}
                                        className="p-4 rounded-lg border transition-all bg-gray-800/30 border-gray-700 hover:border-cyan-500/50"
                                    >
                                        <div
                                            className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="flex items-start gap-4">
                                                <Checkbox
                                                    className="m-0"
                                                    isSelected={selectedJobs.some(j => j.id === job.id)}
                                                    onValueChange={(checked) => handleCompareSelect(job, checked)}
                                                    isDisabled={!selectedJobs.some(j => j.id === job.id) && selectedJobs.length >= 3}
                                                />
                                                <div>
                                                    <h3 className="text-lg font-bold text-white mb-1">{job.name}</h3>
                                                    <p className="text-sm text-gray-400 mb-2">{job.employer} · {job.city}</p>
                                                    <div className="flex flex-wrap gap-2">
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
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mr-2">
                                                    {job.sponsor}
                                                </span>
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        variant="bordered"
                                                        className="border-red-500 text-red-400 hover:border-purple-300 hover:text-purple-300"
                                                        onPress={() => handleUnCollect(job.id)}
                                                    >
                                                        取消收藏
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        className="bg-gradient-to-r from-gray-400 to-gray-600 hover:from-purple-200 hover:to-purple-400 text-white"
                                                        onPress={() => onWatchJobDetail(job.id)}
                                                    >
                                                        查看详情
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <div
                                    className="w-16 h-16 rounded-full bg-gray-700/50 flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor"
                                         viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-medium text-white mb-2">暂无收藏</h3>
                                <p className="text-gray-400 mb-6">您还没有收藏任何职位</p>
                                <Button
                                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500"
                                    onPress={() => Router.push('/announcement')}
                                >
                                    浏览职位
                                </Button>
                            </div>
                        )}
                    </CardBody>
                </Card>

                {/* 对比表格 */}
                {selectedJobs.length > 0 && (
                    <Card
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg overflow-hidden">
                        <CardBody className="p-0">
                            <div className="border-b border-gray-700 p-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-xl font-bold text-white">职位对比</h2>
                                    <Button
                                        variant="bordered"
                                        className="border-gray-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400"
                                        onPress={() => Router.push('/compare')}
                                    >
                                        详细对比
                                    </Button>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                {/* 表头 - 职位信息横向排列 */}
                                <div className="flex border-b border-gray-700">
                                    <div className="w-48 flex-shrink-0 p-6 bg-gray-800/80">
                                        <h3 className="text-lg font-semibold text-white">对比项</h3>
                                    </div>
                                    {selectedJobs.map((job) => (
                                        <div key={job.id}
                                             className="flex-1 min-w-[300px] p-6 bg-gray-800/80 border-l border-gray-700">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-lg font-bold text-white">{job.name}</h3>
                                                    <p className="text-cyan-400">{job.employer}</p>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant="light"
                                                    className="text-gray-400 hover:text-red-400 min-w-0 p-1"
                                                    onPress={() => handleCompareSelect(job, false)}
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor"
                                                         viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round"
                                                              strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                                                    </svg>
                                                </Button>
                                            </div>
                                            <div className="flex gap-2">
                                                <span
                                                    className="px-2 py-1 bg-purple-900/30 text-purple-400 text-xs rounded-full">
                                                    {job.city}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* 对比内容 - 纵向排列 */}
                                <div className="divide-y divide-gray-700">
                                    {comparisonData.map((row, index) => (
                                        <div key={row.key} className="flex">
                                            <div className="w-48 flex-shrink-0 p-4 bg-gray-800/50">
                                                {row.isCategory ? (
                                                    <strong
                                                        className="text-white font-bold text-lg">{row.property}</strong>
                                                ) : (
                                                    <p className="text-gray-300 font-medium">{row.property}</p>
                                                )}
                                            </div>
                                            {selectedJobs.map((job, jobIndex) => (
                                                <div key={`${row.key}-${jobIndex}`}
                                                     className="flex-1 min-w-[300px] p-4 border-l border-gray-700">
                                                    {row.isCategory ? (
                                                        <div className="h-full bg-gray-800/30"/>
                                                    ) : (
                                                        <p className="text-white">
                                                            {row[`job${jobIndex}`] || "-"}
                                                        </p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                )}

                {/* 操作按钮 */}
                <div className="flex justify-center gap-4 mt-8">
                    <Button
                        variant="bordered"
                        className="border-gray-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400"
                        onPress={() => Router.push('/announcement')}
                    >
                        添加更多职位
                    </Button>
                </div>
            </div>
        </div>
    );
}
