// app/compare/page.tsx
"use client"
import React, {useState, useEffect} from 'react';
import {Card, CardBody} from "@heroui/card";
import {Button} from "@heroui/button";
import {Checkbox} from "@heroui/checkbox";
import jobService from "@/service/jobService";
import type {Job} from "@/types/entity";
import {getUserInfoSync} from "@/store/userStore";
import {ToastProvider, addToast} from "@heroui/toast";
import {useRouter} from 'next/navigation';

export default function ComparePage() {
    const Router = useRouter();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [selectedJobs, setSelectedJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const {uuid} = getUserInfoSync();
    const [selectedJobIds] = useState<number[]>([]);

    const fetchCompareJobs = async () => {
        try {
            setLoading(true);
            const res = await jobService.getCompareJobs(uuid);
            if (res.code === 0) {
                setJobs(res.data);
                // 默认选择第一个job
                if (res.data.length > 0) {
                    setSelectedJobs([res.data[0]]);
                }
            } else {
                addToast({
                    title: '提示',
                    description: '获取职位列表失败',
                })
            }
        } catch (error) {
            addToast({
                title: '提示',
                description: '获取职位列表失败',
            })
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (jobId: number) => {
        try {
            const res = await jobService.unCompareJob({uuid, job_id: jobId});
            if (res.code === 0) {
                addToast({
                    title: '提示',
                    description: '已移除对比',
                })
                setJobs((prev) => prev.filter((job) => job.id !== jobId));
                // 同时从选中项中移除
                setSelectedJobs((prev) => prev.filter((job) => job.id !== jobId));
            } else {
                addToast({
                    title: '提示',
                    description: '移除失败',
                })
            }
        } catch (error) {
            addToast({
                title: '提示',
                description: '移除失败',
            })
        }
    };

    const handleJobSelect = (job: Job, checked: boolean) => {
        if (checked) {
            // 如果已选择3个职位，不允许再选择
            if (selectedJobs.length >= 3) {
                addToast({
                    title: '提示',
                    description: '最多只能选择3个职位进行对比',
                })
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
            {key: "category", label: "岗位类别", category: "基本信息"},
            {key: "No", label: "岗位编号", category: "基本信息"},

            {key: "seniority", label: "经验要求", category: "任职要求"},
            {key: "education_requirement", label: "学历要求", category: "任职要求"},
            {key: "degree_requirement", label: "学位要求", category: "任职要求"},
            {key: "major_requirement", label: "专业要求", category: "任职要求"},
            {key: "political_status", label: "政治面貌", category: "任职要求"},
            {key: "recruitment", label: "是否应届", category: "任职要求"},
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

    // 表格列定义 - 桌面端
    const desktopColumns = [
        {
            title: "参数名称",
            dataIndex: "property",
            key: "property",
            width: 180,
            fixed: "left" as const,
            render: (text: string, record: any) =>
                record.isCategory ? (
                    <strong
                        style={{
                            fontSize: "16px",
                            color: "#ffffff",
                            background: "#1890ff",
                            padding: "12px",
                            margin: "-12px",
                            display: "block",
                        }}
                    >
                        {text}
                    </strong>
                ) : (
                    <span style={{paddingLeft: "20px", fontWeight: 500}}>{text}</span>
                ),
        },
        ...selectedJobs.map((job, index) => ({
            title: (
                <Card
                    className="text-center"
                    style={{
                        width: 250,
                        margin: "0 auto",
                        border: "2px solid #1890ff",
                        borderRadius: "12px",
                        boxShadow: "0 4px 12px rgba(24, 144, 255, 0.2)",
                        background: "linear-gradient(135deg, #e6f7ff 0%, #ffffff 100%)",
                    }}
                >
                    <div
                        style={{
                            fontWeight: "bold",
                            fontSize: "18px",
                            marginBottom: "12px",
                            color: "#1890ff",
                            borderBottom: "1px solid #e8e8e8",
                            paddingBottom: "8px",
                        }}
                    >
                        {job.name}
                    </div>
                    <div style={{fontSize: "14px", color: "#595959", marginBottom: "8px"}}>
                        {job.employer}
                    </div>
                </Card>
            ),
            dataIndex: `job${index}`,
            key: `job${index}`,
            width: 280,
            render: (text: string, record: any) =>
                record.isCategory ? (
                    <div
                        style={{background: "#f0f8ff", height: "100%", padding: "8px 0"}}
                    />
                ) : (
                    <div
                        style={{
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                            minHeight: 20,
                            padding: "12px",
                            lineHeight: 1.5,
                            background: index % 2 === 0 ? "#fafafa" : "#ffffff",
                            borderLeft: "1px solid #f0f0f0",
                            borderRight: "1px solid #f0f0f0",
                        }}
                    >
                        {text || "-"}
                    </div>
                ),
        })),
    ];

    const customizedRowClassName = (record: any, index: number) => {
        if (record.isCategory) {
            return 'category-row';
        }
        return index % 2 === 0 ? 'even-row' : 'odd-row';
    };

    useEffect(() => {
        fetchCompareJobs();
    }, []);

    return (
        <div className="min-h-screen  py-8 px-4">
            <ToastProvider placement="top-center"/>
            <div className="max-w-7xl mx-auto -mt-6">
                {/* 已添加职位列表 */}
                <Card
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg mb-8">
                    <CardBody className="p-6">
                        <h2 className="text-xl font-bold text-white mb-6">已添加职位 ({selectedJobIds.length}/3)</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {jobs.map((job) => (
                                <div
                                    key={job.id}
                                    className={`p-4 rounded-lg border transition-all cursor-pointer ${
                                        selectedJobIds.includes(job.id)
                                            ? 'border-cyan-500 bg-cyan-900/10'
                                            : 'border-gray-700 hover:border-gray-600 bg-gray-800/30'
                                    }`}
                                    onClick={() => handleRemove(job.id)}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Checkbox
                                                    isSelected={selectedJobIds.includes(job.id)}
                                                    onValueChange={() => handleRemove(job.id)}
                                                    classNames={{
                                                        base: "m-0",
                                                    }}
                                                />
                                                <h3 className="text-lg font-bold text-white">{job.name}</h3>
                                            </div>
                                            <p className="text-cyan-400 text-sm mb-2">{job.employer}</p>
                                            <div className="flex flex-wrap gap-2">
                                                <span
                                                    className="px-2 py-1 bg-purple-900/30 text-purple-400 text-xs rounded-full">
                                                  {job.city}
                                                </span>
                                            </div>
                                        </div>
                                        <Button
                                            size="sm"
                                            variant="light"
                                            className="text-gray-400 hover:text-red-400 min-w-0 p-1"
                                            onPress={(e) => {
                                                handleRemove(job.id);
                                            }}
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor"
                                                 viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                      d="M6 18L18 6M6 6l12 12"/>
                                            </svg>
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>

                {/* 对比表格 */}
                {selectedJobs.length > 0 && (
                    <Card
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl backdrop-blur-lg overflow-hidden mb-8">
                        <CardBody className="p-0">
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
                                                    onPress={() => handleRemove(job.id)}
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
                                    {/* 职位名称对比 */}
                                    <div className="flex">
                                        <div className="w-48 flex-shrink-0 p-4 bg-gray-800/50">
                                            <p className="text-gray-300 font-medium">职位名称</p>
                                        </div>
                                        {selectedJobs.map((job) => (
                                            <div key={job.id}
                                                 className="flex-1 min-w-[300px] p-4 border-l border-gray-700">
                                                <p className="text-white font-medium">{job.name}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* 公司对比 */}
                                    <div className="flex">
                                        <div className="w-48 flex-shrink-0 p-4 bg-gray-800/50">
                                            <p className="text-gray-300 font-medium">公司</p>
                                        </div>
                                        {selectedJobs.map((job) => (
                                            <div key={job.id}
                                                 className="flex-1 min-w-[300px] p-4 border-l border-gray-700">
                                                <p className="text-white">{job.employer}</p>
                                            </div>
                                        ))}
                                    </div>


                                    {/* 工作地点对比 */}
                                    <div className="flex">
                                        <div className="w-48 flex-shrink-0 p-4 bg-gray-800/50">
                                            <p className="text-gray-300 font-medium">工作地点</p>
                                        </div>
                                        {selectedJobs.map((job) => (
                                            <div key={job.id}
                                                 className="flex-1 min-w-[300px] p-4 border-l border-gray-700">
                                                <p className="text-white">{job.city}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* 经验要求对比 */}
                                    <div className="flex">
                                        <div className="w-48 flex-shrink-0 p-4 bg-gray-800/50">
                                            <p className="text-gray-300 font-medium">经验要求</p>
                                        </div>
                                        {selectedJobs.map((job) => (
                                            <div key={job.id}
                                                 className="flex-1 min-w-[300px] p-4 border-l border-gray-700">
                                                <p className="text-white">{job.seniority}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* 学历要求对比 */}
                                    <div className="flex">
                                        <div className="w-48 flex-shrink-0 p-4 bg-gray-800/50">
                                            <p className="text-gray-300 font-medium">学历要求</p>
                                        </div>
                                        {selectedJobs.map((job) => (
                                            <div key={job.id}
                                                 className="flex-1 min-w-[300px] p-4 border-l border-gray-700">
                                                <p className="text-white">{job.education_requirement}</p>
                                            </div>
                                        ))}
                                    </div>


                                    {/* 职位描述对比 */}
                                    <div className="flex">
                                        <div className="w-48 flex-shrink-0 p-4 bg-gray-800/50">
                                            <p className="text-gray-300 font-medium">职位描述</p>
                                        </div>
                                        {selectedJobs.map((job) => (
                                            <div key={job.id}
                                                 className="flex-1 min-w-[300px] p-4 border-l border-gray-700">
                                                <p className="text-gray-300 text-sm leading-relaxed">{job.duty}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                )}

                {/* 操作按钮 */}
                <div className="flex justify-center gap-4">
                    <Button
                        variant="bordered"
                        className="border-gray-600 text-gray-300 hover:border-cyan-500 hover:text-cyan-400"
                        onPress={()=>Router.push('/announcement')}
                    >
                        添加更多职位
                    </Button>
                </div>
            </div>
        </div>
    );
}
