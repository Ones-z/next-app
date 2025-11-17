"use client";
import {
    Navbar as HeroUINavbar,
    NavbarContent,
    NavbarMenu,
    NavbarMenuToggle,
    NavbarBrand,
    NavbarItem,
    NavbarMenuItem,
} from "@heroui/navbar";
import React, {useEffect, useState, useCallback} from 'react';
// import {Kbd} from "@heroui/kbd";
import {Link} from "@heroui/link";
// import {Input} from "@heroui/input";
import {link as linkStyles} from "@heroui/theme";
import NextLink from "next/link";
import clsx from "clsx";
import {Popover, PopoverTrigger, PopoverContent} from "@heroui/popover";
import {getUserInfoSync} from "@/store/userStore";

import {siteConfig} from "@/config/site";
import {ThemeSwitch} from "@/components/theme-switch";
import {usePathname} from "next/navigation";
import {
    TwitterIcon,
    GithubIcon,
    DiscordIcon,
    HeartFilledIcon,
    SearchIcon,
    Logo,
    CyanCloudIcon, WXIcon, VipIcon
} from "@/components/icons";
import {Avatar} from "@heroui/react";
import {useRouter} from 'next/navigation';
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button} from "@heroui/react";
import {Image} from "@heroui/image";


export const Navbar = () => {
    const Router = useRouter();
    const pathname = usePathname();
    const [userInfo, setUserInfo] = useState<any>(null);
    const [isClient, setIsClient] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
    const [showLoginModal, setShowLoginModal] = useState(false);
    const {open_id} = getUserInfoSync();


    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };
    const copyToClipboard = useCallback((text: string) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopyStatus('copied');
            setTimeout(() => setCopyStatus('idle'), 2000); // 2秒后重置状态
        });
    }, []);
    const handleLogin = () => {
        setShowLoginModal(false);
        Router.push("/login");
    };
    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        setIsClient(true);
        setUserInfo(getUserInfoSync());
    }, []);

    const isLoggedIn = isClient && !!userInfo
    const jumpTo = (file:string) => {
        if (!open_id) {
            // 未登录，显示登录弹窗
            setShowLoginModal(true);
            return;
        }
        Router.push(file);
    };

    // const searchInput = (
    //     <Input
    //         aria-label="Search"
    //         classNames={{
    //             inputWrapper: "bg-default-100",
    //             input: "text-sm",
    //         }}
    //         endContent={
    //             <Kbd className="hidden lg:inline-block" keys={["command"]}>
    //                 K
    //             </Kbd>
    //         }
    //         labelPlacement="outside"
    //         placeholder="Search..."
    //         startContent={
    //             <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0"/>
    //         }
    //         type="search"
    //     />
    // );
    if (!isMounted) {
        // 返回一个简单的骨架屏或空div
        return (
            <HeroUINavbar maxWidth="xl" position="sticky">
                {/* 基本的navbar结构，不包含用户特定内容 */}
            </HeroUINavbar>
        );
    }

    return (
        <HeroUINavbar maxWidth="xl" position="sticky">
            <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
                <NavbarBrand as="li" className="gap-3 max-w-fit">
                    <NextLink className="flex justify-start items-center gap-1" href="/">
                        <CyanCloudIcon/>
                        <p className="font-bold text-inherit">青云选岗</p>
                    </NextLink>
                </NavbarBrand>
                <ul className="hidden lg:flex gap-4 justify-start ml-2">
                    {siteConfig.navItems.map((item) => (
                        <NavbarItem key={item.href}>
                            <NextLink
                                className={clsx(
                                    linkStyles({color: "foreground"}),
                                    "data-[active=true]:text-primary data-[active=true]:font-medium px-3 py-1 rounded-medium transition-all duration-300 relative",
                                    {
                                        'font-medium relative after:content-[""] after:absolute after:-bottom-1 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:rounded-full after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent': pathname === item.href
                                    }
                                )}
                                color="foreground"
                                href={item.href}
                            >
                                {item.label}
                            </NextLink>
                        </NavbarItem>
                    ))}
                </ul>
            </NavbarContent>

            <NavbarContent
                className="hidden sm:flex basis-1/5 sm:basis-full"
                justify="end"
            >
                <NavbarItem className="hidden sm:flex gap-2">
                    {/*<Link isExternal aria-label="Twitter" href={siteConfig.links.twitter}>*/}
                    {/*    <TwitterIcon className="text-default-500"/>*/}
                    {/*</Link>*/}
                    {/*<Link isExternal aria-label="Discord" href={siteConfig.links.discord}>*/}
                    {/*    <DiscordIcon className="text-default-500"/>*/}
                    {/*</Link>*/}
                    {/*<Link isExternal aria-label="Github" href={siteConfig.links.github}>*/}
                    {/*    <GithubIcon className="text-default-500"/>*/}
                    {/*</Link>*/}
                    <Link isExternal aria-label="WX" onPress={openModal}>
                        <WXIcon/>
                    </Link>
                    {/*<ThemeSwitch/>*/}
                </NavbarItem>
                {/*<NavbarItem className="hidden lg:flex">{searchInput}</NavbarItem>*/}
                <NavbarItem className="hidden md:flex">
                    <Button
                        className="animate-pulse bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400  font-bold"
                        radius="full"
                        size="sm"
                        startContent={
                            <VipIcon className="text-yellow-400" size={20}/>
                        }
                        onPress={() => {
                            Router.push('/pricing')
                        }}
                    >
                        <span className="text-yellow-400">29.9元开通会员</span>
                    </Button>
                </NavbarItem>

                <NavbarItem className="hidden sm:flex">
                    <Popover placement="bottom-end">
                        <PopoverTrigger>
                            <Button
                                isIconOnly
                                className="rounded-full  p-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
                                size="sm"
                                variant="light"
                            >
                                <Avatar
                                    as="div"
                                    className="transition-transform"
                                    size="md"
                                    src={isLoggedIn ? userInfo.avatar : undefined}
                                />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent
                            className="p-0 rounded-xl shadow-xl border-0 bg-gradient-to-br from-background to-default-100 w-80">
                            <div className="flex flex-col">
                                {/* 上部分：用户基本信息 */}
                                <div className="p-4 flex items-center gap-3 pb-3 border-b border-default-200">
                                    <Avatar
                                        as="div"
                                        className="transition-transform"
                                        size="md"
                                        src={isLoggedIn ? userInfo.avatar : undefined}
                                    />
                                    <div className="flex-1">
                                        <p className="font-bold text-lg">
                                            {userInfo?.nick_name || "游客"}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p className="text-sm text-default-500 mb-0">
                                                UID：{userInfo?.uuid}
                                            </p>
                                            <Button
                                                size="sm"
                                                variant="solid"
                                                className="text-xs min-w-unit-12 h-unit-6"
                                                onPress={() => copyToClipboard(userInfo.uuid)}
                                                title="复制 UID"
                                            >
                                                {copyStatus === 'copied' ? '已复制' : '复制'}
                                            </Button>
                                        </div>

                                    </div>
                                    <Button
                                        isIconOnly
                                        variant="light"
                                        size="sm"
                                        as={NextLink}
                                        href="/profile"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                             fill="currentColor" viewBox="0 0 16 16">
                                            <path fillRule="evenodd"
                                                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                                        </svg>
                                    </Button>
                                </div>

                                {/* 中部分：会员信息 */}
                                <div className="p-4 border-b border-default-200">
                                    {userInfo?.member_level ? (
                                        <div
                                            className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl p-4 text-white">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="font-bold text-lg">VIP{userInfo.member_level}会员</p>
                                                    <p className="text-sm opacity-90">有效期至: {userInfo.vip_expire_time || '长期有效'}</p>
                                                </div>
                                                <VipIcon size={32} className="text-white"/>
                                            </div>
                                        </div>
                                    ) : (
                                        <div
                                            className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl p-4 text-white">
                                            <p className="font-bold text-lg">开通会员享更多权益</p>
                                            <p className="text-sm opacity-90 my-2">专属岗位推荐、更多查询次数等</p>
                                            <Button
                                                className="w-full bg-white text-purple-600 font-bold"
                                                size="sm"
                                                onPress={() => {
                                                    Router.push('/pricing')
                                                }}
                                            >
                                                立即开通
                                            </Button>
                                        </div>
                                    )}
                                </div>

                                {/* 下部分：菜单选项 */}
                                <div className="p-2 flex flex-col gap-1 border-b border-default-200">
                                    <Link
                                        onPress={()=>jumpTo('/profile')}
                                        className="text-sm py-2.5 px-3 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 rounded-lg transition-all duration-300 flex items-center justify-between bg-gradient-to-r from-blue-400/10 to-purple-500/10"
                                    >
                                        <div className="flex items-center">
                                            <span className="mr-2 text-default-500">👤</span>
                                            <span>账号信息</span>
                                        </div>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                             fill="currentColor" viewBox="0 0 16 16">
                                            <path fillRule="evenodd"
                                                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                                        </svg>
                                    </Link>
                                    <Link
                                        onPress={()=>jumpTo('/collect')}
                                        className="text-sm py-2.5 px-3 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 rounded-lg transition-all duration-300 flex items-center justify-between bg-gradient-to-r from-blue-400/10 to-purple-500/10"
                                    >
                                        <div className="flex items-center">
                                            <span className="mr-2 text-default-500">❤️</span>
                                            <span>收藏与对比</span>
                                        </div>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                             fill="currentColor" viewBox="0 0 16 16">
                                            <path fillRule="evenodd"
                                                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                                        </svg>
                                    </Link>
                                    <Link
                                        href="/pricing"
                                        className="text-sm py-2.5 px-3 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 rounded-lg transition-all duration-300 flex items-center justify-between bg-gradient-to-r from-blue-400/10 to-purple-500/10"
                                    >
                                        <div className="flex items-center">
                                            <span className="mr-2 text-default-500">💎</span>
                                            <span>会员中心</span>
                                        </div>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                             fill="currentColor" viewBox="0 0 16 16">
                                            <path fillRule="evenodd"
                                                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                                        </svg>
                                    </Link>
                                </div>

                                <Link
                                    className="text-sm py-2.5 px-3 hover:bg-default-100 rounded-lg transition-colors flex items-center justify-center text-danger mt-2 mb-2"
                                    onPress={() => {
                                        // 清除用户缓存
                                        localStorage.clear();
                                        sessionStorage.clear();
                                        Router.push("/login");
                                    }}
                                >
                                    {/*<div className="flex items-center">*/}
                                    {/*    <span>退出登录</span>*/}
                                    {/*</div>*/}
                                </Link>
                            </div>
                        </PopoverContent>
                    </Popover>
                </NavbarItem>


            </NavbarContent>

            <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
                {/*<Link isExternal aria-label="Github" href={siteConfig.links.github}>*/}
                {/*    <GithubIcon className="text-default-500"/>*/}
                {/*</Link>*/}
                {/*<ThemeSwitch/>*/}
                <NavbarMenuToggle/>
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
            </NavbarContent>

            <NavbarMenu>
                {/*{searchInput}*/}
                <div className="mx-4 mt-2 flex flex-col gap-2">
                    {siteConfig.navMenuItems.map((item, index) => (
                        <NavbarMenuItem key={`${item}-${index}`}>
                            <Link
                                color={
                                    index === 2
                                        ? "primary"
                                        : index === siteConfig.navMenuItems.length - 1
                                            ? "danger"
                                            : "foreground"
                                }
                                href={item.href}
                                size="lg"
                            >
                                {item.label}
                            </Link>
                        </NavbarMenuItem>
                    ))}
                </div>
            </NavbarMenu>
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
        </HeroUINavbar>

    );
};
