"use client";
import {useEffect} from 'react';
import {
    getUserInfoSync,
    isUserLoggedIn,
    useUserActions,
} from "@/store/userStore";
import userService from "@/service/userService";

export function UUIDInitializer() {
    const {setUserInfo} = useUserActions();
    const generateUuid = () => {
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
            /[xy]/g,
            function (c) {
                const r = (Math.random() * 16) | 0,
                    v = c == "x" ? r : (r & 0x3) | 0x8;
                return v.toString(16);
            },
        );
    };

    const checkLogin = async () => {
        const isLogin = isUserLoggedIn();
        console.log("isLogin", isLogin);
        if (!isLogin) {
            const uuid = generateUuid();
            setUserInfo({uuid: uuid, status: "guest"});
            await userService.createUuid({status: "guest", uuid});
            console.log("createUuid", uuid)
        } else {
            await getUserInfo();
        }
    };

    const getUserInfo = async () => {
        const {uuid, source, open_id} = getUserInfoSync();
        if (!open_id) {
            const info = await userService.getUuidInfo(uuid, source);
            setUserInfo(info.data);
        }
    };

    useEffect(() => {
        checkLogin();
    }, []);

    return null; // 这个组件不渲染任何 UI
}
