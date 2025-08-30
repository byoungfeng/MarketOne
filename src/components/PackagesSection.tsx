import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Package data
const packages = [
  {
    id: 1,
    name: '官网建设',
    title: '基础版',
    price: '¥3,980',
    period: '起',
    features: [
      '响应式企业官网设计',
      '5页以内内容定制',
      '基础SEO优化',
      '1年免费维护'
    ],
    popular: false,
    delay: 100,
    description: '适合初创企业或个人创业者的基础官网解决方案，快速建立线上品牌形象，开启数字化转型第一步。',
    benefits: ['7天快速上线', '专业设计师1对1服务', '移动端优先设计', '终身技术支持咨询']
  },
  {
    id: 2,
    name: '社媒矩阵',
    title: '进阶版',
    price: '¥8,980',
    period: '起',
    features: [
      '企业官网+公众号搭建',
      '抖音/快手账号运营',
      '内容策划1个月',
      '数据分析与优化'
    ],
    popular: true,
    delay: 300,
    description: '适合中小企业的社媒矩阵解决方案，帮助企业建立多平台线上 presence，扩大品牌影响力，实现流量转化与客户沉淀。',
    benefits: ['全平台统一品牌形象', '内容日历规划', '数据驱动运营', '社媒算法优化']
  },
  {
    id: 3,
    name: '全域营销',
    title: '旗舰版',
    price: '¥19,800',
    period: '起',
    features: [
      '全平台覆盖解决方案',
      '无人直播系统搭建',
      '3个月内容策划与执行',
      '专属客户经理对接'
    ],
    popular: false,
    delay: 500,
    description: '适合中大型企业的全方位数字营销解决方案，打造完整的线上营销生态系统，实现品牌提升与业绩增长的双重目标。',
    benefits: ['专属项目团队', '定制化营销策略', 'ROI跟踪优化', '行业资源对接']
  }
];

export default function PackagesSection() {
  const [visiblePackages, setVisiblePackages] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Handle scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Trigger animations for each package with delay
            packages.forEach((pkg, index) => {
              setTimeout(() => {
                setVisiblePackages(prev => [...prev, index]);
              }, pkg.delay);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
  
  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">选择适合您的成功套餐</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            灵活的套餐选择，满足不同规模企业的数字营销需求
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, index) => (
            <div 
              key={pkg.id}
              className={`relative rounded-2xl overflow-hidden transition-all duration-700 transform hover:-translate-y-4 ${
                visiblePackages.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              } ${pkg.popular ? 'border-blue-500 shadow-xl scale-105 z-10' : 'border-gray-200 shadow-lg'}`}
              style={{ transitionDelay: `${pkg.delay}ms`, borderWidth: '2px' }}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  最受欢迎
                </div>
              )}
              
               <div className={`p-8 ${pkg.popular ? 'bg-gradient-to-b from-blue-50 to-white' : 'bg-white'}`}>
                 <h3 className="text-xl font-bold text-center text-gray-900 mb-1">{pkg.name}</h3>
                 <p className="text-sm text-center text-gray-500 mb-6">{pkg.title}</p>
                 
                 <div className="text-center mb-6">
                   <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                   <span className="text-gray-500 ml-1">{pkg.period}</span>
                 </div>
                 
                 <p className="text-sm text-gray-600 text-center mb-6 min-h-[60px]">
                   {pkg.description}
                 </p>
                 
                 <ul className="space-y-2 mb-6 text-sm">
                   {pkg.features.slice(0, 3).map((feature, i) => (
                     <li key={i} className="flex items-start">
                       <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                       <span className="text-gray-600">{feature}</span>
                     </li>
                   ))}
                   {pkg.features.length > 3 && (
                     <li className="flex items-center text-gray-500 text-xs italic">
                       <i className="fa-solid fa-ellipsis-h mr-2"></i>
                       <span>更多{pkg.features.length - 3}项专业服务</span>
                     </li>
                   )}
                 </ul>
                 
                 <div className="mb-6 pt-4 border-t border-gray-100">
                   <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">套餐优势</h4>
                   <ul className="flex flex-wrap gap-2">
                     {pkg.benefits.map((benefit, i) => (
                       <li key={i} className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                         {benefit}
                       </li>
                     ))}
                   </ul>
                 </div>
                 
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link 
                      to={`/services?package=${pkg.id}`}
                      className={`flex-1 py-3 px-4 rounded-full font-medium text-center transition-all transform hover:scale-105 ${
                        pkg.popular 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-blue-500/30' 
                          : 'bg-white border border-blue-600 text-blue-600 hover:bg-blue-50'
                      }`}
                    >
                      <i className="fa-solid fa-info-circle mr-2"></i> 查看详情
                    </Link>
                    <button className="py-3 px-4 rounded-full font-medium text-center transition-all border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm">
                      <i className="fa-solid fa-comment-dots mr-1"></i> 咨询顾问
                    </button>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}