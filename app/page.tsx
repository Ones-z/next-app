"use client"
import {Link} from "@heroui/link";
import {Snippet} from "@heroui/snippet";
import {Code} from "@heroui/code";
import {button as buttonStyles} from "@heroui/theme";

import {siteConfig} from "@/config/site";
import {title, subtitle} from "@/components/primitives";
import {WXIcon} from "@/components/icons";
import {useState} from "react";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button} from "@heroui/react";
import {Image} from "@heroui/image";

export default function Home() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };
    return (
        <section className="flex flex-col items-center justify-center gap-8 py-6 md:py-4">
            {/* Hero Section */}
            <div className="text-center max-w-4xl ">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    <span>🎯 </span>
                    <span
                        className="bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                    青云选岗
                </span>
                </h1>
                <p className={subtitle({class: "text-xl md:text-2xl mb-6 bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent"})}>
                    用AI找到你的理想岗位
                </p>

                <p className="text-lg text-default-500 mb-6 max-w-2xl mx-auto">
                    利用先进的AI算法与海量岗位数据，精准匹配最适合你的职位
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link
                        className={buttonStyles({
                            color: "primary",
                            radius: "full",
                            variant: "bordered",
                            size: "lg",
                        }) + " bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent"}
                        href="/announcement"
                    >
                        立即体验
                    </Link>
                    <Link
                        className={buttonStyles({
                            variant: "bordered",
                            radius: "full",
                            size: "lg"
                        }) + " bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent"}
                        onPress={openModal}
                    >
                        <WXIcon/>
                        加入交流群
                    </Link>
                </div>

            </div>

            {/* Preview Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full px-4 mt-4">
                <div
                    className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-default-200">
                    <h3 className="text-xl font-semibold mb-3">🤖 智能推荐系统</h3>
                    <p className="text-default-500 mb-4">
                        通过深度学习分析你的专业、兴趣与发展方向，推荐最契合的岗位机会
                    </p>
                    <div className="rounded-xl overflow-hidden border border-default-200">
                        <Image
                            alt="智能推荐示例"
                            className="w-full object-cover"
                            src="/recommend.png"
                            width={450}
                            height={280}
                        />
                    </div>
                </div>

                <div
                    className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-default-200">
                    <h3 className="text-xl font-semibold mb-3">📊 岗位数据洞察</h3>
                    <p className="text-default-500 mb-4">
                        从薪资、地域、晋升空间等多个维度分析岗位，助你科学规划职业路径
                    </p>
                    <div className="rounded-xl overflow-hidden border border-default-200">
                        <Image
                            alt="数据分析示例"
                            className="w-full object-cover"
                            src="https://nextui.org/images/hero-card-2.jpeg"
                            width={300}
                            height={200}
                        />
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-5xl w-full px-4 mt-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">💡 为什么选择青云选岗？</h2>
                    <p className="text-default-500 max-w-2xl mx-auto">
                        我们提供最先进的AI技术和算法，帮助求职者快速找到理想工作
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-default-50/50 rounded-2xl p-6 border border-default-200">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mr-4">
                                <div className="w-6 h-6 rounded-full bg-primary"></div>
                            </div>
                            <h3 className="text-lg font-semibold mb-0">🚀 AI智能匹配</h3>
                        </div>
                        <p className="text-default-500">
                            深度学习驱动，精准推荐岗位
                        </p>
                    </div>

                    <div className="bg-default-50/50 rounded-2xl p-6 border border-default-200">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mr-4">
                                <div className="w-6 h-6 rounded-full bg-secondary"></div>
                            </div>
                            <h3 className="text-lg font-semibold mb-0">📈 数据驱动决策</h3>
                        </div>
                        <p className="text-default-500">
                            基于千万级岗位数据，提供科学建议
                        </p>
                    </div>

                    <div className="bg-default-50/50 rounded-2xl p-6 border border-default-200">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mr-4">
                                <div className="w-6 h-6 rounded-full bg-success"></div>
                            </div>
                            <h3 className="text-lg font-semibold mb-0">🔄 实时更新</h3>
                        </div>
                        <p className="text-default-500">
                            职位信息每日同步，确保推荐新鲜有效
                        </p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="max-w-3xl w-full px-4 mt-6 mb-6 text-center">
                <div
                    className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl p-8 border border-default-200">
                    <h2 className="text-2xl font-bold mb-3">🎉 准备好开启职业新篇章了吗？</h2>
                    <p className="text-default-500 mb-6">
                        立即体验青云选岗，找到属于你的理想岗位
                    </p>
                    {/*      <div className="flex justify-center">*/}
                    {/*          <Snippet hideCopyButton hideSymbol variant="flat">*/}
                    {/*<span>*/}
                    {/*  Get started by editing <Code color="primary">app/page.tsx</Code>*/}
                    {/*</span>*/}
                    {/*          </Snippet>*/}
                    {/*      </div>*/}
                    <Link
                        className={buttonStyles({
                            color: "primary",
                            radius: "full",
                            variant: "bordered",
                            size: "lg",
                        }) + " bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent"}
                        href="/announcement"
                    >
                        👉 开始智能匹配
                    </Link>
                </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={closeModal} size="lg">
                <ModalContent>
                    <ModalHeader className="flex flex-col gap-1">扫码加入交流群</ModalHeader>
                    <ModalBody>
                        <div className="max-w-5xl w-full px-4 mt-6">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="rounded-xl overflow-hidden border border-default-200">
                                    <Image
                                        alt="可爱猫咪"
                                        className="w-full object-cover"
                                        src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&h=300"
                                        width={100}
                                        height={100}
                                    />
                                </div>
                                <div className="rounded-xl overflow-hidden border border-default-200">
                                    <Image
                                        alt="聪明狗狗"
                                        className="w-full object-cover"
                                        src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=300&h=300"
                                        width={100}
                                        height={100}
                                    />
                                </div>
                                <div className="rounded-xl overflow-hidden border border-default-200">
                                    <Image
                                        alt="优雅兔子"
                                        className="w-full object-cover"
                                        src="https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=300&h=300"
                                        width={100}
                                        height={100}
                                    />
                                </div>
                                <div className="rounded-xl overflow-hidden border border-default-200">
                                    <Image
                                        alt="机灵松鼠"
                                        className="w-full object-cover"
                                        src="https://images.unsplash.com/photo-1563281577-a7be47e20db9?auto=format&fit=crop&w=300&h=300"
                                        width={100}
                                        height={100}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <Image
                                alt="交流群二维码"
                                className="w-full max-w-xs object-contain"
                                src="/wechat.jpg" // 替换为实际的二维码图片路径
                            />
                        </div>
                        <p className="text-center text-default-500 mt-2">
                            扫码加入青云选岗交流群，获取最新资讯和使用技巧
                        </p>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onPress={closeModal}>
                            关闭
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

        </section>
    );
}
