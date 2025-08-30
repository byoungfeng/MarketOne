import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">关于我们</h1>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            我们是一家专业的数字营销解决方案提供商，致力于帮助企业打造全方位的线上影响力
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">我们的故事</h2>
            <p className="text-gray-600 mb-4">
              成立于2015年，我们从一个小型创意团队成长为拥有50+专业人才的数字营销服务提供商。
              多年来，我们始终专注于为企业提供全方位的数字营销解决方案，帮助客户在数字时代建立强大的品牌影响力。
            </p>
            <p className="text-gray-600">
              我们的使命是通过创新的数字营销策略和技术，帮助企业实现业务增长和品牌价值提升。
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Modern%20office%20team%20working%20together%20in%20digital%20marketing%20agency&sign=7328fcb287cfef2ae180801e1569ff4c" 
              alt="我们的团队" 
              className="w-full h-auto"
            />
          </div>
        </div>
        
        <div className="bg-blue-50 rounded-2xl p-8 md:p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">我们的核心价值观</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600 text-2xl mx-auto">
                <i className="fa-solid fa-lightbulb"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">创新</h3>
              <p className="text-gray-600">不断探索新的营销方法和技术，为客户提供前沿解决方案</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600 text-2xl mx-auto">
                <i className="fa-solid fa-handshake"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">诚信</h3>
              <p className="text-gray-600">以诚信为本，建立长期稳定的客户关系</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600 text-2xl mx-auto">
                <i className="fa-solid fa-users"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">协作</h3>
              <p className="text-gray-600">团队协作，与客户紧密配合，共同实现目标</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600 text-2xl mx-auto">
                <i className="fa-solid fa-chart-line"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">结果</h3>
              <p className="text-gray-600">专注于为客户创造实际价值和可衡量的结果</p>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">准备好开始您的数字营销之旅了吗？</h2>
          <a 
            href="/services" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/20"
          >
            联系我们获取定制方案
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}