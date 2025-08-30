import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Company info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">DigitalBoost</h3>
            <p className="text-gray-400 mb-6 max-w-md">
              一站式数字营销解决方案提供商，从0到1为您打造官网、公众号、短视频与直播全链路影响力。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fa-brands fa-weixin"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fa-brands fa-weibo"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fa-brands fa-douyin"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fa-brands fa-kuaishou"></i>
              </a>
            </div>
          </div>
          
          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">快速链接</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">首页</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">服务与报价</Link></li>
              <li><Link to="/cases" className="text-gray-400 hover:text-white transition-colors">成功案例</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">博客资讯</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">关于我们</Link></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">我们的服务</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">官网建设</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">公众号搭建</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">抖音/快手起号</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">无人直播系统</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">数字营销咨询</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">联系我们</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="fa-solid fa-map-marker-alt text-blue-400 mt-1 mr-3"></i>
                <span className="text-gray-400">北京市朝阳区建国路88号</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-phone text-blue-400 mr-3"></i>
                <span className="text-gray-400">400-123-4567</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-envelope text-blue-400 mr-3"></i>
                <span className="text-gray-400">contact@digitalboost.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} DigitalBoost. 保留所有权利。
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">隐私政策</a>
              <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">服务条款</a>
              <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">Cookie政策</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}