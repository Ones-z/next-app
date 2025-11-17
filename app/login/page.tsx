// app/login/page.tsx
"use client"
import React, {useEffect, useState} from 'react';
import {Button} from "@heroui/button";
import {Card, CardBody} from "@heroui/card";
import {useRouter} from 'next/navigation';
import {Modal, ModalBody, ModalContent, ModalFooter, ModalHeader} from "@heroui/modal";
import Markdown from "markdown-to-jsx";
import userService from "@/service/userService";
import {getUserInfoSync, useUserActions} from "@/store/userStore";
import {Spinner} from "@heroui/spinner";
import QRCode from "qrcode";

const LoginPage = () => {
    const Router = useRouter();
    const {setUserInfo} = useUserActions();
    const [privacyPolicy, setPrivacyPolicy] = useState('');
    const [userAgreement, setUserAgreement] = useState('');
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [modalContent, setModalContent] = useState<string>("");
    const [modalTitle, setModalTitle] = useState<string>("");
    const [qrCodeValue, setQrCodeValue] = useState<string>("");
    const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>(""); // 新增用于存储二维码数据 URL
    const [loading, setLoading] = useState<boolean>(true);
    const [loginStatus, setLoginStatus] = useState<
        "pending" | "scanned" | "success" | "expired"
    >("pending");

    // 获取二维码的函数
    const fetchQRCode = async () => {
        const {uuid} = getUserInfoSync();
        try {
            setLoading(true);

            // 生成支付宝登录二维码URL
            const alipayUrl = `https://openauth.alipay.com/oauth2/publicAppAuthorize.htm?app_id=2021005190675084&scope=auth_user&redirect_uri=https://gongkao.me/callback&uuid=${uuid}`;
            console.log(alipayUrl);
            setQrCodeValue(alipayUrl);

            // 使用 qrcode 库生成二维码数据 URL
            const dataUrl = await QRCode.toDataURL(alipayUrl, {
                width: 200,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            });
            setQrCodeDataUrl(dataUrl);
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };

    // 处理支付宝登录
    const handleAlipayLogin = async () => {
        await fetchQRCode();
    };

    const checkLoginStatus = async () => {
        const {uuid, source} = getUserInfoSync();
        const res = await userService.getUuidInfo(uuid, source);
        if (res.code === 0) {
            setLoginStatus("success");
        }
    };

    useEffect(() => {
        if (!qrCodeValue) return;
        checkLoginStatus();
        const interval = setInterval(async () => {
            const {uuid, source} = getUserInfoSync();
            const res = await userService.getUuidInfo(uuid, source);

            if (res.code === 0) {
                setLoginStatus("success");
                clearInterval(interval);
                setUserInfo(res.data);
                // 登录成功后的跳转逻辑
                setTimeout(() => {
                    // Router.push("/announcement");
                    // window.location.reload();
                    window.location.href="/announcement";
                }, 3000);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [qrCodeValue]);

    const handleRefresh = () => {
        setLoginStatus("pending");
        setQrCodeValue("");
        setQrCodeDataUrl("");
        setLoading(true);
        setTimeout(() => {
            fetchQRCode();
        }, 500);
    };

    // 显示用户协议弹窗
    const showUserAgreement = () => {
        setModalTitle("用户服务协议");
        setModalContent(userAgreement);
        setModalVisible(true);
    };

    // 显示隐私政策弹窗
    const showPrivacyPolicy = () => {
        setModalTitle("隐私政策");
        setModalContent(privacyPolicy);
        setModalVisible(true);
    };

    useEffect(() => {
        // 获取隐私政策
        fetch('/privacy-policy.md')
            .then(response => response.text())
            .then(text => setPrivacyPolicy(text));

        // 获取用户协议
        fetch('/user-agreement.md')
            .then(response => response.text())
            .then(text => setUserAgreement(text));

        // 页面加载时自动获取二维码
        handleAlipayLogin();
    }, []);

    return (

        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="max-w-md w-full -mt-6">
                {loginStatus === "success" ? (
                    <Card
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-lg shadow-2xl">
                        <CardBody className="p-8 text-center">
                            <div
                                className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor"
                                     viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M5 13l4 4L19 7"/>
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">您已成功登录！</h2>
                            <p className="text-gray-400 mb-6">完成个人资料填写后推荐的岗位更精准</p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Button
                                    color="primary"
                                    className="bg-gradient-to-r from-cyan-600 to-purple-600"
                                    onPress={() => Router.push("/profile")}
                                >
                                    完成资料
                                </Button>
                                <Button
                                    variant="bordered"
                                    className="border-cyan-600 text-cyan-400"
                                    onPress={() => Router.push("/announcement")}
                                >
                                    挑选职位
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                ) : (

                    <Card
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl backdrop-blur-lg shadow-2xl">
                        <CardBody className="p-8">
                            <div className="text-center mb-8">
                                <div
                                    className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600 to-purple-600 flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor"
                                         viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                                    </svg>
                                </div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                                    欢迎回来
                                </h1>
                                <p className="text-gray-400">
                                    推荐使用支付宝账户安全登录
                                </p>
                            </div>

                            {/* 二维码显示区域 */}
                            <div className="flex flex-col items-center justify-center mb-6">
                                {loading ? (
                                    <div className="flex flex-col items-center">
                                        <Spinner size="lg" color="primary"/>
                                        <p className="mt-4 text-gray-400">正在生成二维码...</p>
                                    </div>
                                ) : qrCodeDataUrl ? (
                                    <div className="flex flex-col items-center">
                                        <div className="p-4 bg-white rounded-xl shadow-lg">
                                            {/* 使用 img 标签显示二维码数据 URL */}
                                            <img
                                                src={qrCodeDataUrl}
                                                alt="支付宝登录二维码"
                                                width={200}
                                                height={200}
                                            />
                                        </div>
                                        <p className="mt-4 text-gray-400 text-sm">
                                            请使用支付宝扫描二维码登录
                                        </p>
                                        <Button
                                            onPress={handleRefresh}
                                            className="mt-4 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium rounded-lg py-2 px-4 transition-all duration-300"
                                            size="sm"
                                        >
                                            刷新二维码
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <p className="text-gray-400">二维码生成失败</p>
                                        <Button
                                            onPress={handleRefresh}
                                            className="mt-4 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-medium rounded-lg py-2 px-4 transition-all duration-300"
                                            size="sm"
                                        >
                                            重新获取
                                        </Button>
                                    </div>
                                )}
                            </div>

                            <div className="mt-8 text-center">
                                <p className="text-gray-500 text-sm">
                                    登录即表示您同意我们的
                                    <button
                                        onClick={showUserAgreement}
                                        className="text-cyan-400 hover:text-cyan-300 underline bg-transparent border-0 cursor-pointer"
                                    >
                                        服务条款
                                    </button>
                                    和
                                    <button
                                        onClick={showPrivacyPolicy}
                                        className="text-cyan-400 hover:text-cyan-300 underline bg-transparent border-0 cursor-pointer"
                                    >
                                        隐私政策
                                    </button>
                                </p>
                            </div>
                        </CardBody>
                    </Card>)}

                <Modal
                    isOpen={modalVisible}
                    onClose={() => setModalVisible(false)}
                    size="5xl"
                    className="max-h-[80vh]"
                >
                    <ModalContent
                        className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl">
                        {(onClose) => (
                            <>
                                <ModalHeader className="flex flex-col gap-1">
                                    <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                                        {modalTitle}
                                    </h3>
                                </ModalHeader>
                                <ModalBody className="max-h-[60vh] overflow-y-auto">
                                    <div className="prose max-w-none">
                                        <Markdown
                                            options={{
                                                overrides: {
                                                    h1: {
                                                        props: {
                                                            className: "text-2xl font-bold mb-4",
                                                        },
                                                    },
                                                    p: {
                                                        props: {
                                                            className: "mb-2 text-sm leading-relaxed",
                                                        },
                                                    },
                                                    ul: {
                                                        props: {
                                                            className: "list-disc pl-5 mb-4",
                                                        },
                                                    },
                                                    ol: {
                                                        props: {
                                                            className: "list-decimal pl-5 mb-4",
                                                        },
                                                    },
                                                    li: {
                                                        props: {
                                                            className: "mb-1",
                                                        },
                                                    },
                                                },
                                            }}
                                        >
                                            {modalContent}
                                        </Markdown>
                                    </div>
                                </ModalBody>
                                <ModalFooter>
                                    <Button
                                        color="primary"
                                        variant="flat"
                                        onPress={onClose}
                                        className="bg-gradient-to-r from-cyan-600 to-purple-600 text-white"
                                    >
                                        关闭
                                    </Button>
                                </ModalFooter>
                            </>
                        )}
                    </ModalContent>
                </Modal>
            </div>
        </div>
    );
};

export default LoginPage;
