"use client"
import userService from "@/service/userService";
import React, { useEffect, useState } from "react";

export default function AlipayLoginCallbackPage() {
    const [status, setStatus]=useState(0)
    const [loading, setLoading]=useState(true)
    const getQueryParams = () => {
        const params = new URLSearchParams(window.location.search);
        return {
            app_id: params.get("app_id"),
            auth_code: params.get("auth_code"),
            uuid: params.get("uuid"),
            scope: params.get("scope"),
        };
    };

    const handleAlipayCallback = async () => {
        const { app_id, auth_code, uuid, scope } = getQueryParams();
        console.log("app_id", app_id);
        // 调用后端API处理支付宝授权码
        // 注意：这里需要替换为你的实际API端点
        const res = await userService.loginByAlipay({
            app_id,
            auth_code,
            scope,
            uuid,
        });
        if (res.code === 0) {
            setStatus(2)
        } else {
            setStatus(3)
        }
        setLoading( false)
    };

    useEffect(() => {
        // 处理支付宝回调
        handleAlipayCallback();
    }, []);

    return (
        <div className="flex min-h-screen items-center justify-center bg-black">
            <div className="rounded-lg bg-white p-8 shadow-md">
                {loading && (
                    <div className="text-center">
                        <div className="mb-4 flex justify-center">
                            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
                        </div>
                        <h2 className="text-xl font-semibold">正在验证登录信息...</h2>
                    </div>
                )}

                {status === 2 && (
                    <div className="text-center">
                        <div className="mb-4 flex justify-center">
                            <div className="rounded-full bg-green-100 p-3">
                                <svg className="h-12 w-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                        </div>
                        <h2 className="mb-2 text-2xl font-bold text-gray-800">登录成功,您可以回到青云选岗官网查看职位了</h2>
                    </div>
                )}

                {status === 3 && (
                    <div className="text-center">
                        <div className="mb-4 flex justify-center">
                            <div className="rounded-full bg-red-100 p-3">
                                <svg className="h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </div>
                        </div>
                        <h2 className="mb-2 text-2xl font-bold text-gray-800">登录失败</h2>
                        <p className="text-gray-600">无法完成登录验证，请重试</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                        >
                            重新尝试
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
