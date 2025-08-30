import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useContext(AuthContext);
  
  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  return (
    <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <span className="text-blue-600 font-bold text-xl md:text-2xl">DigitalBoost</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">首页</Link>
            <Link to="/services" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">服务与报价</Link>
            <Link to="/cases" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">成功案例</Link>
            <Link to="/blog" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">博客资讯</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">关于我们</Link>
          </nav>
          
          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <button 
                onClick={logout}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                退出登录
              </button>
            ) : (
              <Link 
                to="/login" 
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                登录 / 注册
              </Link>
            )}
            <Link 
              to="/services" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              获取报价
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-blue-600 focus:outline-none"
              aria-label="Toggle menu"
            >
              <i className="fa-solid fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <Link 
              to="/" 
              className="block text-gray-900 font-medium py-2 border-l-4 border-blue-600 pl-3"
              onClick={() => setIsMenuOpen(false)}
            >
              首页
            </Link>
            <Link 
              to="/services" 
              className="block text-gray-600 hover:text-blue-600 font-medium py-2 border-l-4 border-transparent hover:border-blue-300 pl-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              服务与报价
            </Link>
            <Link 
              to="/cases" 
              className="block text-gray-600 hover:text-blue-600 font-medium py-2 border-l-4 border-transparent hover:border-blue-300 pl-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              成功案例
            </Link>
            <Link 
              to="/blog" 
              className="block text-gray-600 hover:text-blue-600 font-medium py-2 border-l-4 border-transparent hover:border-blue-300 pl-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              博客资讯
            </Link>
            <Link 
              to="/about" 
              className="block text-gray-600 hover:text-blue-600 font-medium py-2 border-l-4 border-transparent hover:border-blue-300 pl-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              关于我们
            </Link>
            <div className="pt-3 border-t border-gray-100 flex flex-col space-y-3">
              {isAuthenticated ? (
                <button 
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="text-gray-600 hover:text-blue-600 font-medium py-2"
                >
                  退出登录
                </button>
              ) : (
                <Link 
                  to="/login" 
                  className="text-gray-600 hover:text-blue-600 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  登录 / 注册
                </Link>
              )}
              <Link 
                to="/services" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-full font-medium text-center transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                获取报价
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}