import {Link} from "@heroui/link";
import {Snippet} from "@heroui/snippet";
import {Code} from "@heroui/code";
import {button as buttonStyles} from "@heroui/theme";
import {Image} from "@heroui/image";

import {siteConfig} from "@/config/site";
import {title, subtitle} from "@/components/primitives";
import {WXIcon} from "@/components/icons";

export default function Home() {
    return (
        <section className="flex flex-col items-center justify-center gap-8 py-6 md:py-4">
            {/* Hero Section */}
            <div className="text-center max-w-4xl ">
                <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-6">
                    青云选岗
                </h1>
                <p className={subtitle({class: "text-xl md:text-2xl mb-8 bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent"})}>
                    智能匹配，精准推荐理想职位
                </p>

                <p className="text-lg text-default-500 mb-10 max-w-2xl mx-auto">
                    基于AI技术和大数据分析，为求职者提供智能化职位推荐服务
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
                        开始体验
                    </Link>
                    <Link
                        className={buttonStyles({
                            variant: "bordered",
                            radius: "full",
                            size: "lg"
                        }) + " bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent"}
                        href={siteConfig.links.qq}
                    >
                        <WXIcon/>
                        加入微信群
                    </Link>
                </div>

            </div>

            {/* Preview Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full px-4 mt-8">
                <div
                    className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-default-200">
                    <h3 className="text-xl font-semibold mb-3">智能职位推荐</h3>
                    <p className="text-default-500 mb-4">
                        基于AI算法分析用户画像，精准匹配适合的职位
                    </p>
                    <div className="rounded-xl overflow-hidden border border-default-200">
                        <Image
                            alt="智能推荐示例"
                            className="w-full object-cover"
                            src="https://nextui.org/images/hero-card.jpeg"
                            width={300}
                            height={200}
                        />
                    </div>
                </div>

                <div
                    className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-default-200">
                    <h3 className="text-xl font-semibold mb-3">岗位数据分析</h3>
                    <p className="text-default-500 mb-4">
                        多维度分析岗位信息，提供全面的职业发展建议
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
            <div className="max-w-5xl w-full px-4 mt-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">为什么选择青云选岗</h2>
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
                            <h3 className="text-lg font-semibold mb-0">AI智能匹配</h3>
                        </div>
                        <p className="text-default-500">
                            基于深度学习算法，实现职位与求职者的精准匹配
                        </p>
                    </div>

                    <div className="bg-default-50/50 rounded-2xl p-6 border border-default-200">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mr-4">
                                <div className="w-6 h-6 rounded-full bg-secondary"></div>
                            </div>
                            <h3 className="text-lg font-semibold mb-0">数据驱动决策</h3>
                        </div>
                        <p className="text-default-500">
                            基于海量岗位数据，提供科学的职业规划建议
                        </p>
                    </div>

                    <div className="bg-default-50/50 rounded-2xl p-6 border border-default-200">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mr-4">
                                <div className="w-6 h-6 rounded-full bg-success"></div>
                            </div>
                            <h3 className="text-lg font-semibold mb-0">实时更新</h3>
                        </div>
                        <p className="text-default-500">
                            实时同步最新职位信息，确保推荐内容的时效性
                        </p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="max-w-3xl w-full px-4 mt-16 text-center">
                <div
                    className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl p-8 border border-default-200">
                    <h2 className="text-2xl font-bold mb-3">准备好开始了吗？</h2>
                    <p className="text-default-500 mb-6">
                        立即体验青云选岗的智能推荐功能，开启您的职业发展之旅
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
                        立即开始
                    </Link>
                </div>
            </div>
        </section>
    );
}
