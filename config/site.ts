export type SiteConfig = typeof siteConfig;

export const siteConfig = {
    name: "青云选岗",
    description: "Make beautiful websites regardless of your design experience.",
    navItems: [
        {
            label: "首页",
            href: "/",
        },
        {
            label: "公告选岗",
            href: "/announcement",
        },
        // {
        //     label: "AI分析工具",
        //     href: "/tools",
        // },
        {
            label: "使用指南",
            href: "/help",
        },
        // {
        //   label: "Blog",
        //   href: "/blog",
        // },
        {
            label: "关于青云",
            href: "/about",
        },
    ],
    navMenuItems: [
        {
            label: "会员中心",
            href: "/pricing",
        },
        {
            label: "登录",
            href: "/login",
        },
        {
            label: "收藏",
            href: "/collect",
        },
        {
            label: "对比",
            href: "/compare",
        },
        {
            label: "个人资料",
            href: "/profile",
        },
        {
            label: "授权",
            href: "/callback",
        },
        {
            label: "考试公告",
            href: "/announcement",
        },
        {
            label: "AI分析工具",
            href: "/tools",
        },
        {
            label: "帮助中心",
            href: "/help",
        },
        {
            label: "关于我们",
            href: "/about",
        },
    ],
    links: {
        github: "https://github.com/heroui-inc/heroui",
        twitter: "https://twitter.com/hero_ui",
        docs: "https://heroui.com",
        discord: "https://discord.gg/9b6yyZKmH4",
        sponsor: "https://patreon.com/jrgarciadev",
        qq: "https://jq.qq.com/?_wv=1027&k=5XjYy5Z",
    },
};
