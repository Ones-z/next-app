"use client"
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";


export default function LayoutClient({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const shouldHideNavbar = pathname === "/callback";

    return (
        <div className="relative flex flex-col h-screen">
            {!shouldHideNavbar && <Navbar />}
            <main className="container mx-auto max-w-7xl pt-5 px-6 flex-grow">
                {children}
            </main>
            <footer className="w-full flex items-center justify-center py-3">
                <div className="border-t border-[#1A1B26] pt-8 text-center text-[#87878A]">
                    <span>Copyright © {new Date().getFullYear()} 青云选岗</span>
                    <span className="ml-10">沪ICP备2023018158号-3</span>
                    <span className="ml-10">上海澹墨信息技术有限公司</span>
                </div>
            </footer>
        </div>
    );
}
