// app/collect/page.tsx
"use client"
import React, {useState, useEffect} from 'react';
import {Card, CardBody} from "@heroui/card";
import {Button} from "@heroui/button";
import jobService from "@/service/jobService";
import type {Job} from "@/types/entity";
import {getUserInfoSync} from "@/store/userStore";
import {addToast, ToastProvider} from "@heroui/toast";
import {Chip} from "@heroui/chip";
import {useRouter} from "next/navigation";

export default function CollectPage() {
    const Router = useRouter();
    const [loading, setLoading] = useState(false);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const {uuid} = getUserInfoSync();
    const [comparedJobs, setComparedJobs] = useState<number[]>([]);

    // 获取收藏的职位
    const fetchCollectJobs = async () => {
        setLoading(true);
        try {
            const res = await jobService.getCollectJobs(uuid);
            if (res.code === 0) {
                setJobs(res.data);
                // 默认选中第一个职位
                if (res.data.length > 0) {
                    setSelectedJob(res.data[0]);
                } else {
                    setSelectedJob(null);
                }
            } else {
                addToast({
                    title: '提示',
                    description: '获取收藏职位失败',
                });
            }
        } catch (error) {
            addToast({
                title: '提示',
                description: '获取职位列表失败',
            });
        } finally {
            setLoading(false);
        }
    };
    // 添加获取对比职位的函数
    const getUserComparedJobs = async () => {
        try {
            const res = await jobService.getCompareJobs(uuid);
            if (res.code === 0) {
                const comparedIds = res.data.map((job: Job) => job.id);
                setComparedJobs(comparedIds);
            }
        } catch (error) {
            console.error("获取对比职位失败:", error);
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
                });
                // 从列表中移除该职位
                const updatedJobs = jobs.filter((job) => job.id !== jobId);
                setJobs(updatedJobs);

                // 如果取消收藏的是当前选中的职位，则选择下一个或清空选择
                if (selectedJob?.id === jobId) {
                    if (updatedJobs.length > 0) {
                        setSelectedJob(updatedJobs[0]);
                    } else {
                        setSelectedJob(null);
                    }
                }
            } else {
                addToast({
                    title: '提示',
                    description: '取消收藏失败',
                });
            }
        } catch (error) {
            addToast({
                title: '提示',
                description: '取消收藏失败',
            });
        }
    };

    // 处理对比功能
    const handleCompare = async (jobId: number) => {
        try {
            // 检查是否已在对比列表中
            const isCompared = comparedJobs.includes(jobId);

            if (isCompared) {
                // 从对比列表中移除
                const res = await jobService.unCompareJob({uuid, job_id: jobId});
                if (res.code === 0) {
                    addToast({
                        title: '提示',
                        description: '已从对比列表中移除',
                    })
                    setComparedJobs((prev) => prev.filter((id) => id !== jobId));
                } else {
                    addToast({
                        title: '提示',
                        description: '移除失败',
                    })
                }
            } else {
                // 添加到对比列表
                const res = await jobService.compareJob({uuid, job_id: jobId});
                if (res.code === 0) {
                    addToast({
                        title: '提示',
                        description: '已添加到对比列表',
                    })
                    setComparedJobs((prev) => [...prev, jobId]);
                } else {
                    addToast({
                        title: '提示',
                        description: '添加失败',
                    })
                }
            }
        } catch (error) {
            addToast({
                title: '提示',
                description: '操作失败',
            });
        }
    };

    useEffect(() => {
        fetchCollectJobs();
        getUserComparedJobs(); // 获取用户已对比的职位
    }, [uuid]);

    return (
        <div className="min-h-screen py-8 px-4 -mt-6">
            <ToastProvider placement="top-center"/>
            <div className="max-w-6xl mx-auto">
                {/* 收藏列表 */}
                <div className="space-y-6">
                    {jobs.length > 0 ? (
                        jobs.map((job) => (
                            <Card
                                key={job.id}
                                className="bg-gradient-to-br from-gray-400/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg hover:border-cyan-500/30 transition-all"
                            >
                                <CardBody className="p-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex justify-between items-start mb-2 gap-6">
                                            <div
                                                className="bg-gray-700 border-2 border-dashed rounded-xl w-12 h-12 flex items-center justify-center">
                                                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor"
                                                     viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className=" text-white mb-1">{job.name}</h3>
                                                <p className="text-sm text-gray-400">{job.employer} · {job.city}</p>
                                            </div>
                                        </div>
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
                                        <div className="flex items-center gap-2">
                                            <span
                                                className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                                                {job.sponsor}
                                            </span>
                                            <div className="flex gap-2">
                                                {/* 添加对比按钮 */}
                                                <Button
                                                    size="sm"
                                                    className={`ml-4 ${
                                                        comparedJobs.includes(job.id)
                                                            ? 'bg-gradient-to-r from-amber-600 to-red-800 hover:from-amber-500 hover:to-orange-500'
                                                            : 'bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500'
                                                    } text-white`}
                                                    onPress={() => handleCompare(job.id)}
                                                >
                                                    {comparedJobs.includes(job.id) ? '取消对比' : '添加对比'}
                                                </Button>
                                                {/* 查看详情按钮 */}
                                                <Button
                                                    size="sm"
                                                    className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white"
                                                    onPress={() => Router.push(`/job-detail?id=${job.id}`)}
                                                >
                                                    查看详情
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardBody>


                            </Card>
                        ))
                    ) : (
                        <Card
                            className="bg-gradient-to-br from-gray-400/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg">
                            <CardBody className="p-12 text-center">
                                <div
                                    className="w-16 h-16 rounded-full bg-gray-700/50 flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor"
                                         viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
                            </CardBody>
                        </Card>
                    )}
                </div>
                {
                    jobs.length > 0 && (
                        <div className="mt-10 flex justify-center">
                            <div className="flex gap-2">
                                <Button
                                    variant="bordered"
                                    className="border-gray-700 text-gray-400 min-w-[40px] h-10"
                                    isDisabled
                                >
                                    ‹
                                </Button>
                                <Button
                                    variant="bordered"
                                    className="border-cyan-500 bg-cyan-500/10 text-cyan-400 min-w-[40px] h-10"
                                >
                                    1
                                </Button>
                                <Button
                                    variant="bordered"
                                    className="border-gray-700 text-gray-400 min-w-[40px] h-10"
                                >
                                    2
                                </Button>
                                <Button
                                    variant="bordered"
                                    className="border-gray-700 text-gray-400 min-w-[40px] h-10"
                                >
                                    ›
                                </Button>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
}
