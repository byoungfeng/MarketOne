import { Link } from 'react-router-dom';
import { cn } from "@/lib/utils";

// 404 Not Found component
export function Empty() {
  return (
    <div className={cn("flex flex-col items-center justify-center min-h-screen p-6 text-center")}>
      <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6">
        <i className="fa-solid fa-exclamation-triangle text-blue-600 text-3xl"></i>
      </div>
      <h1 className="text-5xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-md">抱歉，您访问的页面不存在或已被移动</p>
      <Link 
        to="/" 
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg"
      >
        返回首页
      </Link>
    </div>
  );
}