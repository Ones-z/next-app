"use client"
import {usePathname} from "next/navigation";
import {Navbar} from "@/components/navbar";


export default function LayoutClient({children}: { children: React.ReactNode }) {
    const pathname = usePathname();
    const shouldHideNavbar = pathname === "/callback";

    return (
        <div className="relative flex flex-col h-screen">
            {!shouldHideNavbar && <Navbar/>}
            <main className="container mx-auto max-w-7xl pt-5 px-6 flex-grow">
                {children}
            </main>
            {!shouldHideNavbar &&
                <footer className="w-full py-3 border-t border-[#1A1B26] pt-8">
                    <div className="flex items-center justify-center  text-center text-[#87878A]">
                        <span>© {new Date().getFullYear()} 青云选岗</span>
                        <span className="ml-10">|</span>
                        <span className="ml-10">沪ICP备2023018158号-3</span>
                    </div>
                    <div className="text-center text-[#87878A] mt-2">
                        <span>由上海澹墨信息技术有限公司提供技术支持</span>
                    </div>
                </footer>}
        </div>
    );
}
