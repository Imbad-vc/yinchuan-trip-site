import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'川西南与太原银川 · 七日旅行计划',description:'成都出发，川西南冬日七日游与太原银川秋日七日游。'};
const basePath=process.env.NEXT_PUBLIC_BASE_PATH||'';
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body><nav className="plan-switch" aria-label="旅行方案切换"><a href={`${basePath}/`}>川西南七日</a><a href={basePath?`${basePath}/taiyuan-yinchuan.html`:'/taiyuan-yinchuan'}>太原＋银川</a></nav>{children}</body></html>}

