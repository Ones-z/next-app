"use client"
import React, {useEffect, useState} from 'react';
import {siteConfig} from "@/config/site";
import {Tabs, Tab} from "@heroui/tabs";
import jobService from "@/service/jobService";
import {Select, SelectItem} from "@heroui/select";
import {Input} from "@heroui/input";
import {Card, CardBody, CardFooter} from "@heroui/card";
import {Button} from "@heroui/button";
import {Listbox, ListboxItem} from "@heroui/listbox";
import {CollectIcon, CompareIcon} from "@/components/icons";
import {Image} from "@heroui/image";
import {getUserInfoSync} from "@/store/userStore";
import type {Recruitment} from "@/types/entity";
import userService from "@/service/userService";
import {useRouter} from 'next/navigation';

const Page = () => {
    const Router = useRouter();
    const [loading, setLoading] = useState(false);
    const [announcements, setAnnouncements] = useState<Recruitment[]>([]);
    const [membershipLevel, setMembershipLevel] = useState(0);
    const [nameFilter, setNameFilter] = useState('');
    const [provinceFilter, setProvinceFilter] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string|undefined>(undefined);
    const [provinces, setProvinces] = useState('');
    const [yearFilter, setYearFilter] = useState('');
    const [pageSize, setPageSize] = useState(10);
    const [current, setCurrent] = useState(1);
    const {uuid, open_id, profile_finished, preference} = getUserInfoSync();
    const [selectedTab, setSelectedTab] = useState('announcement'); // 默认选中公告栏
    const onSetSelectedTab = (key: any) => {
        setSelectedTab(key)
    }
    const getMembershipLevel = async () => {
        const res = await userService.purchasePlan(uuid);
        if (res.code === 0) {
            setMembershipLevel(res.data);
        }
    };
    const handleWatchJobs = async (id: number) => {
        Router.push(`/job?id=${id}`);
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

    useEffect(() => {
        getMembershipLevel();
        handleSearch({
            name: nameFilter,
            province: provinceFilter,
            category: categoryFilter,
            year: yearFilter,
            pageSize,
            current
        });
    }, [nameFilter, provinceFilter, categoryFilter, yearFilter, pageSize, current]);

    // 公告栏内容组件
    const AnnouncementContent = () => (
        <section className="flex flex-col gap-4 py-4 md:py-2">
            <div
                className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl px-4 gap-4 md:gap-0 -mt-6">
                <div className="flex flex-wrap md:flex-nowrap gap-2">
                    <Select
                        aria-label="考试类型"
                        placeholder="考试类型"
                        isClearable
                        selectedKeys={categoryFilter ? [categoryFilter] : []}
                        className="w-full md:w-[140px]"
                        classNames={{
                            trigger: "px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap",
                            listbox: "bg-white dark:bg-gray-800",
                            listboxWrapper: "bg-white dark:bg-gray-800",
                            innerWrapper: "text-gray-800 dark:text-gray-300",
                        }}
                        startContent={
                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor"
                                 viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                            </svg>
                        }
                        onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                        <SelectItem key="国考"
                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>国考</SelectItem>
                        <SelectItem key="省考"
                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>省考</SelectItem>
                        <SelectItem key="事业单位"
                                    classNames={{base: "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}}>事业单位</SelectItem>
                    </Select>

                    {/* 年份筛选 */}
                    <Select
                        aria-label="年份"
                        placeholder="年份"
                        isClearable
                        selectedKeys={yearFilter ? [yearFilter] : []}
                        className="w-full md:w-[120px]"
                        classNames={{
                            trigger: "px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap",
                            listbox: "bg-white dark:bg-gray-800",
                            listboxWrapper: "bg-white dark:bg-gray-800",
                            innerWrapper: "text-gray-800 dark:text-gray-300",
                        }}
                        startContent={
                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor"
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

                    {/* 考试地区筛选 */}
                    <Select
                        aria-label="考试地区"
                        placeholder="考试地区"
                        isClearable
                        selectedKeys={provinceFilter ? [provinceFilter] : []}
                        className="w-full md:w-[140px]"
                        classNames={{
                            trigger: "px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap",
                            listbox: "bg-white dark:bg-gray-800",
                            listboxWrapper: "bg-white dark:bg-gray-800",
                            innerWrapper: "text-gray-800 dark:text-gray-300",
                        }}
                        startContent={
                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor"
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
                </div>
                <div className="w-full md:w-auto md:ml-4">
                    <Input
                        aria-label="搜索公告"
                        placeholder="输入公告名称或者报考地区"
                        value={nameFilter}
                        isClearable
                        onChange={(e) => setNameFilter(e.target.value)}
                        classNames={{
                            inputWrapper: "px-4 py-2 rounded-3xl bg-transparent border border-gray-700 focus-within:!border-blue-500 focus-within:!ring-2 focus-within:!ring-blue-500 text-gray-300 placeholder-gray-400 transition-all duration-200",
                            input: "bg-transparent text-gray-300 placeholder-gray-400 data-[has-start-content=true]:pl-8",
                        }}
                        startContent={
                            <div className="text-gray-400">
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </div>
                        }
                        className="w-full md:w-100 mt-2 md:mt-0"
                    />
                </div>
            </div>
            <div className="flex items-center justify-between w-full max-w-7xl px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    <Card
                        isFooterBlurred
                        className="w-full rounded-2xl bg-gradient-to-br from-cyan-600/20 via-blue-600/20 to-purple-600/20 hover:from-cyan-500/30 hover:via-blue-500/30 hover:to-purple-500/30 border border-cyan-500/30 dark:border-cyan-400/30 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-cyan-500/20 h-40">
                        <CardBody className="p-3">
                            <div className="flex justify-left items-center text-gray-800 dark:text-gray-300">
                                <div className="mb-4"><CollectIcon size={96}/></div>
                                <h3 className="text-3xl font-bold ml-4 -mt-6">职位收藏</h3>
                            </div>
                        </CardBody>
                        <CardFooter
                            className="justify-between before:bg-white/10 border-white/20 dark:border-gray-700 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
                            <p className="text-tiny text-gray-700 dark:text-white/80">同时可关注多个职位</p>
                            <Button
                                className="text-tiny text-gray-800 dark:text-white bg-black/10 dark:bg-white/20"
                                color="default"
                                radius="lg"
                                size="sm"
                                variant="flat"
                                onPress={() => Router.push("/collect")}
                            >
                                点击收藏
                            </Button>
                        </CardFooter>
                    </Card>
                    <Card
                        isFooterBlurred
                        className="w-full rounded-2xl bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-rose-200/20 hover:from-purple-500/30 hover:via-pink-500/30 hover:to-rose-500/30 border border-purple-500/30 dark:border-purple-400/30 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-purple-500/20 h-40">
                        <CardBody className="p-3">
                            <div className="flex justify-left items-center text-gray-800 dark:text-gray-300">
                                <div className="mb-4"><CompareIcon size={96}/></div>
                                <h3 className="text-3xl font-bold ml-4 -mt-6">职位对比</h3>
                            </div>
                        </CardBody>
                        <CardFooter
                            className="justify-between before:bg-white/10 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10">
                            <p className="text-tiny text-gray-700 dark:text-white/80">支持多维度职位对比分析</p>
                            <Button
                                className="text-tiny text-gray-800 bg-black/50 dark:text-white"
                                color="default"
                                radius="lg"
                                size="sm"
                                variant="flat"
                                onPress={() => Router.push("/compare")}
                            >
                                点击添加
                            </Button>
                        </CardFooter>
                    </Card>
                    <Card
                        isFooterBlurred
                        className="w-full md:col-span-2 rounded-2xl bg-gradient-to-br from-amber-600/20 via-orange-600/20 to-yellow-200/20 hover:from-amber-500/30 hover:via-orange-500/30 hover:to-yellow-500/30 border border-amber-500/30 dark:border-amber-400/30 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-amber-500/20 h-40"
                    >
                        <CardBody className="p-3">
                            <div className="flex justify-left items-center text-gray-800 dark:text-gray-300">
                                <div className="mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" fill="currentColor"
                                         viewBox="0 0 16 16">
                                        <path
                                            d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-3xl font-bold -mt-6">占位</h3>
                                    <p className="text-lg mt-2">此处应该是个图片</p>
                                </div>
                            </div>
                        </CardBody>
                        <CardFooter
                            className="justify-between before:bg-white/10 border-white/20 border-1 overflow-hidden py-1 absolute before:rounded-xl rounded-large bottom-1 w-[calc(100%_-_8px)] shadow-small ml-1 z-10"
                        >
                            <p className="text-tiny text-gray-700 dark:text-white/80">此处应该是个图片</p>
                            <Button
                                className="text-tiny text-gray-800 bg-black/50 dark:text-white"
                                color="default"
                                radius="lg"
                                size="sm"
                                variant="flat"
                                onPress={() => Router.push("/compare")}
                            >
                                此处应该是个图片
                            </Button>
                        </CardFooter>
                    </Card>

                </div>
            </div>
            <div className="flex items-center justify-between w-full max-w-7xl px-4">
                <div className="w-full">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-4 md:p-6 shadow-xl">
                        <div className="max-h-[360px] overflow-y-auto">
                            <Listbox
                                aria-label="考试公告列表"
                                className="gap-4"
                                variant="solid"
                                color="secondary"
                            >
                                {announcements.map((item) => (
                                    <ListboxItem
                                        key={item.name}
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
                                                        浏览量: {item.view_count}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="flex items-center justify-between md:justify-end space-x-3 w-full md:w-auto -mt-6"
                                            onClick={() => handleWatchJobs(item.id)}
                                        >
                                        <span
                                            className="px-3 py-1 rounded-full text-xs bg-gradient-to-r from-purple-600 to-blue-500 text-white whitespace-nowrap ml-auto">
                                            新发布
                                        </span>
                                            <svg
                                                className="w-5 h-5 text-gray-400 dark:text-gray-300"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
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
    );

    // 智能选岗内容组件
    const SmartSelectionContent = () => (
        <div className="flex items-center justify-between w-full max-w-7xl px-4">
            <div className="w-full">
                <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent text-center md:text-left">
                    智能选岗推荐
                </h2>
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-4 md:p-6 shadow-xl">
                    {/* 智能选岗内容 */}
                    <div className="text-center py-12">
                        <div className="text-5xl mb-4">🤖</div>
                        <h3 className="text-2xl font-bold text-white mb-2">智能选岗分析中</h3>
                        <p className="text-gray-400">基于您的条件，智能推荐最适合的岗位</p>
                        <button
                            className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 text-white font-medium hover:opacity-90 transition-opacity duration-200">
                            开始智能分析
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <section className="flex flex-col gap-8 py-6 md:py-4">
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
                    <AnnouncementContent/>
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
                        </div>
                    }
                >
                    <SmartSelectionContent/>
                </Tab>

            </Tabs>
        </section>
    );
};

export default Page;
