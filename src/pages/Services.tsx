import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

// 套餐数据 - 增强版
const packages = [
  {
    id: 1,
    name: '官网建设',
    title: '基础版',
    price: 3980,
    period: '起',
    features: [
      { name: '响应式设计', description: '适配各种设备屏幕尺寸', icon: 'fa-desktop' },
      { name: '内容定制', description: '5页以内专业内容设计与制作', icon: 'fa-file-alt' },
      { name: 'SEO优化', description: '基础搜索引擎优化，提升排名', icon: 'fa-search' },
      { name: '技术支持', description: '1年免费技术维护与安全更新', icon: 'fa-shield-alt' },
      { name: '域名配置', description: '域名注册与服务器配置指导', icon: 'fa-server' },
      { name: '数据统计', description: '网站访问数据统计与分析', icon: 'fa-chart-bar' }
    ],
    popular: false,
    description: '适合初创企业或个人创业者的基础官网解决方案，快速建立线上品牌形象，开启数字化转型第一步。',
    benefits: ['7天快速上线', '专业设计师1对1服务', '移动端优先设计', '终身技术支持咨询']
  },
  {
    id: 2,
    name: '社媒矩阵',
    title: '进阶版',
    price: 8980,
    period: '起',
    features: [
      { name: '多平台搭建', description: '企业官网+公众号完整搭建', icon: 'fa-globe' },
      { name: '短视频起号', description: '抖音/快手账号专业定位与搭建', icon: 'fa-video' },
      { name: '内容策划', description: '1个月专业内容策划与制作', icon: 'fa-lightbulb' },
      { name: '数据分析', description: '多维度数据分析与优化报告', icon: 'fa-chart-pie' },
      { name: '粉丝增长', description: '基础粉丝增长策略实施', icon: 'fa-users' },
      { name: '客服系统', description: '24小时在线客服系统集成', icon: 'fa-comments' },
      { name: '运营培训', description: '专业社媒运营团队培训1次', icon: 'fa-graduation-cap' }
    ],
    popular: true,
    description: '适合中小企业的社媒矩阵解决方案，帮助企业建立多平台线上 presence，扩大品牌影响力，实现流量转化与客户沉淀。',
    benefits: ['全平台统一品牌形象', '内容日历规划', '数据驱动运营', '社媒算法优化']
  },
  {
    id: 3,
    name: '全域营销',
    title: '旗舰版',
    price: 19800,
    period: '起',
    features: [
      { name: '全平台覆盖', description: '官网+公众号+短视频平台完整解决方案', icon: 'fa-project-diagram' },
      { name: '直播系统', description: '无人直播系统搭建与运营', icon: 'fa-video-slash' },
      { name: '内容执行', description: '3个月专业内容策划与执行', icon: 'fa-calendar-check' },
      { name: '专属顾问', description: '1对1专属客户经理全程对接', icon: 'fa-user-tie' },
      { name: '整合营销', description: '高级SEO与SEM整合营销策略', icon: 'fa-bullhorn' },
      { name: '竞品分析', description: '深度竞品分析与市场定位报告', icon: 'fa-search-plus' },
      { name: '月度复盘', description: '专业月度数据复盘与优化建议', icon: 'fa-chart-line' },
      { name: '全年规划', description: '定制化全年营销日历与执行规划', icon: 'fa-calendar-alt' }
    ],
    popular: false,
    description: '适合中大型企业的全方位数字营销解决方案，打造完整的线上营销生态系统，实现品牌提升与业绩增长的双重目标。',
    benefits: ['专属项目团队', '定制化营销策略', 'ROI跟踪优化', '行业资源对接']
  }
];

// 客户评价数据
const testimonials = [
  {
    id: 1,
    name: '张总',
    company: '科技先锋有限公司',
    avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Middle-aged%20male%20businessman%20avatar%20professional&sign=0cbf9a286b040eedbcdde6b3ee763e51',
    content: '选择了社媒矩阵套餐，3个月内我们的抖音账号从零增长到5万粉丝，官网咨询量提升了150%，非常满意！',
    rating: 5,
    package: '社媒矩阵'
  },
  {
    id: 2,
    name: '李经理',
    company: '时尚前沿品牌',
    avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Young%20female%20marketing%20manager%20avatar%20stylish&sign=a12a31cafd5b73aa42374997c57216c3',
    content: '官网建设套餐性价比很高，设计师非常专业，能够准确把握我们的品牌调性，上线后客户反馈很好。',
    rating: 4,
    package: '官网建设'
  },
  {
    id: 3,
    name: '王总监',
    company: '美食联盟连锁',
    avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Middle-aged%20male%20restaurant%20owner%20avatar%20friendly&sign=bd3291f9f35dcd5210892de0e559b3df',
    content: '全域营销套餐帮助我们实现了线上线下一体化营销，直播系统上线第一个月就带来了30%的销售额增长。',
    rating: 5,
    package: '全域营销'
  }
];

// 常见问题数据
const faqs = [
  {
    question: '套餐价格包含域名和服务器费用吗？',
    answer: '基础套餐价格不包含域名和服务器费用，我们会提供专业的域名注册和服务器配置指导。进阶版和旗舰版套餐包含首年域名和基础服务器费用。'
  },
  {
    question: '网站建设需要多长时间？',
    answer: '基础版官网建设通常在7-10个工作日内完成，具体时间取决于内容准备情况和修改反馈速度。社媒矩阵和全域营销套餐根据复杂度不同，周期在15-30个工作日不等。'
  },
  {
    question: '我没有技术团队，可以维护网站吗？',
    answer: '完全可以。我们所有套餐都包含基础技术维护服务，同时提供简单易用的后台管理系统，您可以轻松更新内容。对于复杂修改，我们也提供优惠的技术支持服务。'
  },
  {
    question: '内容策划包括哪些具体工作？',
    answer: '内容策划包括目标受众分析、内容主题规划、关键词研究、内容日历制定、图文设计和文案撰写等工作，确保内容符合品牌调性并能有效吸引目标客户。'
  },
  {
    question: '如何衡量营销效果？',
    answer: '我们会提供详细的数据分析报告，包括网站访问量、用户行为、转化率、社媒互动数据等关键指标，定期进行效果复盘和策略调整，确保投资回报率最大化。'
  }
];

// 自定义报价服务数据
const customServices = [
  {
    id: 'website',
    name: '官网建设',
    icon: 'fa-globe',
    options: [
      { id: 'basic-website', name: '基础展示官网', price: 3980, checked: false },
      { id: 'ecommerce-website', name: '电商功能官网', price: 6980, checked: false },
      { id: 'custom-website', name: '定制开发官网', price: 12800, checked: false },
      { id: 'seo-service', name: '专业SEO服务', price: 2000, checked: false }
    ]
  },
  {
    id: 'wechat',
    name: '公众号搭建',
    icon: 'fa-weixin',
    options: [
      { id: 'official-account', name: '公众号申请与认证', price: 800, checked: false },
      { id: 'menu-setup', name: '自定义菜单设置', price: 500, checked: false },
      { id: 'article-writing', name: '原创文章撰写', price: 500, checked: false, quantity: 1 },
      { id: 'autoresponder', name: '智能回复系统', price: 1200, checked: false }
    ]
  },
  {
    id: 'social',
    name: '抖音/快手起号',
    icon: 'fa-video',
    options: [
      { id: 'account-setup', name: '账号定位与设置', price: 1000, checked: false },
      { id: 'content-plan', name: '内容策划方案', price: 2000, checked: false },
      { id: 'video-production', name: '短视频制作', price: 800, checked: false, quantity: 1 },
      { id: 'promotion', name: '账号推广服务', price: 3000, checked: false }
    ]
  },
  {
    id: 'live',
    name: '无人直播',
    icon: 'fa-circle-play',
    options: [
      { id: 'live-setup', name: '直播系统搭建', price: 5000, checked: false },
      { id: 'content-preparation', name: '直播内容准备', price: 2000, checked: false },
      { id: 'equipment', name: '直播设备推荐', price: 0, checked: false },
      { id: 'operation-training', name: '直播运营培训', price: 1500, checked: false }
    ]
  }
];

import { useSearchParams } from 'react-router-dom';

export default function Services() {
  const [activeTab, setActiveTab] = useState('fixed');
  const [expandedPackage, setExpandedPackage] = useState<number | null>(null);
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [customSelections, setCustomSelections] = useState(customServices);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState({
    packages: false,
    testimonials: false,
    faq: false,
    packageDetail: false
  });
  const [searchParams] = useSearchParams();
  const selectedPackageId = searchParams.get('package');
  
  // 监听元素可见性，添加动画效果
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    const sections = ['packages', 'testimonials', 'faq', 'packageDetail'];
    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });
    
    return () => observer.disconnect();
  }, []);
  
  // 当URL参数变化时自动展开对应套餐
  useEffect(() => {
    if (selectedPackageId) {
      const packageId = parseInt(selectedPackageId);
      setExpandedPackage(packageId);
      setActiveTab('fixed');
      
      // 滚动到套餐详情区域
      setTimeout(() => {
        const packageElement = document.getElementById(`package-${packageId}`);
        if (packageElement) {
          packageElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [selectedPackageId]);
  
  // 轮播 testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  
  // 切换套餐展开/收起
  const togglePackageExpand = (packageId: number) => {
    setExpandedPackage(expandedPackage === packageId ? null : packageId);
  };
  
  // 切换服务展开/收起
  const toggleServiceExpand = (serviceId: string) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };
  
  // 切换FAQ展开/收起
  const toggleFaqExpand = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };
  
  // 处理自定义服务选择
  const handleServiceToggle = (serviceIndex: number, optionIndex: number) => {
    const updatedServices = [...customSelections];
    updatedServices[serviceIndex].options[optionIndex].checked = 
      !updatedServices[serviceIndex].options[optionIndex].checked;
    setCustomSelections(updatedServices);
  };
  
  // 处理数量变更
  const handleQuantityChange = (serviceIndex: number, optionIndex: number, change: number) => {
    const updatedServices = [...customSelections];
    const option = updatedServices[serviceIndex].options[optionIndex];
    
    if (option.quantity !== undefined) {
      option.quantity = Math.max(1, option.quantity + change);
      setCustomSelections(updatedServices);
    }
  };
  
  // 计算自定义报价总价
  const calculateTotal = () => {
    return customSelections.reduce((total, service) => {
      return service.options.reduce((serviceTotal, option) => {
        if (option.checked) {
          const quantity = option.quantity || 1;
          return serviceTotal + (option.price * quantity);
        }
        return serviceTotal;
      }, total);
    }, 0);
  };
  
  // 获取已选服务列表
  const getSelectedServices = () => {
    return customSelections.flatMap(service => 
      service.options
        .filter(option => option.checked)
        .map(option => ({
          name: option.name,
          price: option.price,
          quantity: option.quantity || 1,
          total: option.price * (option.quantity || 1)
        }))
    );
  };
  
  // 提交自定义报价
  const submitCustomQuote = () => {
    const selected = getSelectedServices();
    if (selected.length === 0) {
      toast.error('请至少选择一项服务');
      return;
    }
    
    toast.success('报价请求已提交，我们的顾问将在24小时内与您联系');
    // 在实际应用中，这里会发送数据到后端
  };
  
  // 获取选中的套餐详情
  const getSelectedPackage = () => {
    if (!selectedPackageId) return null;
    return packages.find(pkg => pkg.id === parseInt(selectedPackageId));
  };
  
  const selectedPackage = getSelectedPackage();
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* 如果从首页点击套餐详情进入，显示返回按钮 */}
        {selectedPackage && (
          <div className="mb-8 text-left">
            <button 
              onClick={() => window.history.back()}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            >
              <i className="fa-solid fa-arrow-left mr-2"></i>
              <span>返回套餐列表</span>
            </button>
          </div>
        )}
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {selectedPackage ? `${selectedPackage.name} - 详细介绍` : '服务与报价'}
          </h1>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {selectedPackage 
              ? selectedPackage.description 
              : '探索我们全方位的数字营销服务，选择适合您企业需求的解决方案，开启数字化增长之旅'
            }
          </p>
        </div>
        
        {/* 如果选择了特定套餐，显示套餐详情视图 */}
        {selectedPackage ? (
          <div id="packageDetail" className={`transition-all duration-1000 transform ${isVisible.packageDetail ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden mb-16">
              {selectedPackage.popular && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg z-10">
                  最受欢迎
                </div>
              )}
              
              <div className="p-8 md:p-10 relative">
                <div className="flex flex-col md:flex-row">
                  {/* 左侧图标和价格区域 */}
                  <div className="md:w-1/3 md:pr-8 mb-8 md:mb-0 flex flex-col items-center md:items-end text-center md:text-right">
                    <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600 text-3xl">
                      {selectedPackage.id === 1 && <i className="fa-solid fa-globe"></i>}
                      {selectedPackage.id === 2 && <i className="fa-solid fa-share-alt"></i>}
                      {selectedPackage.id === 3 && <i className="fa-solid fa-rocket"></i>}
                    </div>
                    
                    <div className="mb-6">
                      <span className="text-5xl font-bold text-gray-900">¥{selectedPackage.price.toLocaleString()}</span>
                      <span className="text-gray-500 ml-1">{selectedPackage.period}</span>
                    </div>
                    
                    <button 
                      className={`w-full md:w-auto px-8 py-3 rounded-lg font-medium transition-all transform hover:scale-[1.02] ${
                        selectedPackage.popular 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-500/30' 
                          : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
                      }`}
                      onClick={() => toast.success(`已选择${selectedPackage.name}套餐，我们的顾问将尽快与您联系`)}
                    >
                      选择此套餐
                    </button>
                  </div>
                  
                  {/* 右侧详情区域 */}
                  <div className="md:w-2/3 md:pl-8 md:border-l border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">{selectedPackage.name} {selectedPackage.title}</h3>
                    
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <i className="fa-solid fa-check-circle text-blue-600 mr-3"></i>
                        包含服务内容
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedPackage.features.map((feature, i) => (
                          <div key={i} className="flex items-start p-3 bg-gray-50 rounded-lg">
                            <i className={`fa-solid ${feature.icon} text-blue-500 mt-1 mr-3 flex-shrink-0`}></i>
                            <div>
                              <p className="text-base font-medium text-gray-900">{feature.name}</p>
                              <p className="text-sm text-gray-500">{feature.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <i className="fa-solid fa-star text-yellow-500 mr-3"></i>
                        套餐核心优势
                      </h4>
                      <ul className="space-y-3">
                        {selectedPackage.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center text-gray-700">
                            <i className="fa-solid fa-angle-right text-blue-500 mr-3"></i>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 客户评价和FAQ部分 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {/* 客户评价 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="fa-solid fa-comments text-blue-600 mr-3"></i>
                  客户评价
                </h3>
                
                <div className="space-y-6">
                  {testimonials
                    .filter(testimonial => testimonial.package === selectedPackage.name)
                    .slice(0, 2)
                    .map(testimonial => (
                      <div key={testimonial.id} className="pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                        <div className="flex items-center mb-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                            <img 
                              src={testimonial.avatar} 
                              alt={testimonial.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{testimonial.name}</p>
                            <p className="text-sm text-gray-500">{testimonial.company}</p>
                          </div>
                        </div>
                        
                        <div className="flex mb-3">
                          {[...Array(5)].map((_, i) => (
                            <i 
                              key={i} 
                              className={`fa-solid fa-star text-yellow-400 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-200'}`}
                            ></i>
                          ))}
                        </div>
                        
                        <p className="text-gray-700 text-sm italic">"{testimonial.content}"</p>
                      </div>
                    ))}
                </div>
              </div>
              
              {/* 常见问题 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <i className="fa-solid fa-question-circle text-blue-600 mr-3"></i>
                  常见问题
                </h3>
                
                <div className="space-y-4">
                  {faqs.slice(0, 3).map((faq, index) => (
                    <div 
                      key={index}
                      className="border border-gray-200 rounded-xl overflow-hidden"
                    >
                      <button
                        className="w-full flex justify-between items-center p-4 text-left focus:outline-none"
                        onClick={() => toggleFaqExpand(index)}
                      >
                        <span className="font-medium text-gray-900">{faq.question}</span>
                        <i className={`fa-solid transition-transform duration-300 ${expandedFaq === index ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                      </button>
                      
                      <div className={`px-4 pb-4 overflow-hidden transition-all duration-300 ${
                        expandedFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <p className="text-gray-600 text-sm">{faq.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // 否则显示套餐列表视图
          <div>
            {/* 固定套餐与自定义报价选项卡 */}
            <div className="mb-16">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                  <button 
                    onClick={() => setActiveTab('fixed')}
                    className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'fixed' 
                        ? 'border-blue-500 text-blue-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    固定套餐
                  </button>
                  <button 
                    onClick={() => setActiveTab('custom')}
                    className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'custom' 
                        ? 'border-blue-500 text-blue-600' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    自定义报价
                  </button>
                </nav>
              </div>
              
              {/* 套餐内容区域 */}
              <div className="mt-8">
                {activeTab === 'fixed' ? (
                  <div id="packages" className={`transition-all duration-1000 transform ${isVisible.packages ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                      {packages.map((pkg, index) => (
                        <motion.div 
                          id={`package-${pkg.id}`}
                          key={pkg.id}
                          className={`flex flex-col h-full border rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl ${
                            pkg.popular ? 'border-blue-500 shadow-xl scale-105 z-10' : 'border-gray-200 shadow-lg'
                          }`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.2 }}
                        >
                          {pkg.popular && (
                            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg z-10">
                              最受欢迎
                            </div>
                          )}
                          
                           <div className={`p-6 ${pkg.popular ? 'bg-gradient-to-b from-blue-50 to-white' : 'bg-white'}`}>
                              <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-2xl">
                                  {pkg.id === 1 && <i className="fa-solid fa-globe"></i>}
                                  {pkg.id === 2 && <i className="fa-solid fa-share-alt"></i>}
                                  {pkg.id === 3 && <i className="fa-solid fa-rocket"></i>}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{pkg.name}</h3>
                                <p className="text-sm text-gray-500 mb-4">{pkg.title}</p>
                                
                                <div className="text-center mb-6">
                                  <span className="text-4xl font-bold text-gray-900">¥{pkg.price.toLocaleString()}</span>
                                  <span className="text-gray-500 ml-1">{pkg.period}</span>
                                </div>
                                
                                <p className="text-gray-600 text-sm text-center mb-6">
                                  {pkg.description}
                                </p>
                              </div>
                              
                              <div className="flex-grow">
                                <h4 className="text-sm font-semibold text-gray-500 uppercase mb-3 px-2">包含服务</h4>
                                <ul className="space-y-3 mb-8 px-2">
                                  {pkg.features.map((feature, i) => (
                                    <li key={i} className="flex items-start">
                                      <i className={`fa-solid ${feature.icon} text-blue-500 mt-1 mr-3`}></i>
                                      <div>
                                        <p className="text-sm font-medium text-gray-900">{feature.name}</p>
                                        <p className="text-xs text-gray-500">{feature.description}</p>
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div className="pt-4 border-t border-gray-100">
                                <h4 className="text-sm font-semibold text-gray-500 uppercase mb-3 px-2">套餐优势</h4>
                                <ul className="space-y-2 mb-6">
                                  {pkg.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-center text-sm">
                                      <i className="fa-solid fa-check-circle text-green-500 mr-2 text-xs"></i>
                                      <span className="text-gray-600">{benefit}</span>
                                    </li>
                                  ))}
                                </ul>
                                
                                <button 
                                  className={`w-full py-3 px-4 rounded-lg font-medium transition-all transform hover:scale-[1.02] ${
                                    pkg.popular 
                                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-blue-500/30' 
                                      : 'bg-white border border-blue-600 text-blue-600 hover:bg-blue-50'
                                  }`}
                                  onClick={() => toast.success(`已选择${pkg.name}套餐，我们的顾问将尽快与您联系`)}
                                >
                                  选择此套餐
                                </button>
                              </div>
                            </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <div className="bg-gray-50 rounded-2xl p-8 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">需要更个性化的解决方案？</h3>
                      <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        我们可以根据您的具体需求定制专属营销方案，联系我们获取免费咨询
                      </p>
                      <button 
                        onClick={() => setActiveTab('custom')}
                        className="inline-block bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium transition-all"
                      >
                        定制专属方案
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 左侧配置区 */}
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">选择您需要的服务</h3>
                        
                        <div className="space-y-4">
                          {customServices.map((service, serviceIndex) => (
                            <div key={service.id} className="border rounded-xl overflow-hidden transition-all duration-300 hover:border-blue-200">
                              <div 
                                className="p-4 cursor-pointer flex justify-between items-center bg-gray-50"
                                onClick={() => toggleServiceExpand(service.id)}
                              >
                                <div className="flex items-center">
                                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-600">
                                    <i className={`fa-solid ${service.icon}`}></i>
                                  </div>
                                  <h4 className="font-medium text-gray-900">{service.name}</h4>
                                </div>
                                <i className={`fa-solid text-gray-500 transition-transform duration-300 ${expandedService === service.id ? 'fa-chevron-up rotate-180' : 'fa-chevron-down'}`}></i>
                              </div>
                              
                              {expandedService === service.id && (
                                <div className="p-4 border-t border-gray-100 animate-fade-in-up">
                                  <div className="space-y-3">
                                    {service.options.map((option, optionIndex) => (
                                      <div key={option.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center">
                                          <input
                                            type="checkbox"
                                            id={`${service.id}-${option.id}`}
                                            checked={customSelections[serviceIndex].options[optionIndex].checked}
                                            onChange={() => handleServiceToggle(serviceIndex, optionIndex)}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                          />
                                          <label htmlFor={`${service.id}-${option.id}`} className="ml-3 text-gray-700">
                                            {option.name}
                                          </label>
                                        </div>
                                        <div className="flex items-center">
                                          {option.price > 0 && (
                                            <span className="text-gray-900 font-medium">¥{option.price.toLocaleString()}</span>
                                          )}
                                          {option.price === 0 && option.checked && (
                                            <span className="text-green-600 text-sm">免费</span>
                                          )}
                                          
                                          {option.quantity !== undefined && option.checked && (
                                            <div className="ml-4 flex items-center border rounded-md">
                                              <button 
                                                onClick={() => handleQuantityChange(serviceIndex, optionIndex, -1)}
                                                className="px-2 py-1 text-gray-500 hover:text-gray-700"
                                                disabled={customSelections[serviceIndex].options[optionIndex].quantity <= 1}
                                              >
                                                <i className="fa-solid fa-minus text-xs"></i>
                                              </button>
                                              <span className="px-2 py-1 text-gray-900 min-w-[24px] text-center">
                                                {customSelections[serviceIndex].options[optionIndex].quantity}
                                              </span>
                                              <button 
                                                onClick={() => handleQuantityChange(serviceIndex, optionIndex, 1)}
                                                className="px-2 py-1 text-gray-500 hover:text-gray-700"
                                              >
                                                <i className="fa-solid fa-plus text-xs"></i>
                                              </button>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* 右侧汇总区 */}
                    <div className="lg:col-span-1">
                      <div className="sticky top-24 bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">已选服务</h3>
                        
                        {getSelectedServices().length === 0 ? (
                          <div className="text-center py-8 text-gray-500">
                            <i className="fa-solid fa-cart-shopping text-3xl mb-2"></i>
                            <p>您的服务清单为空</p>
                            <p className="text-sm mt-1">请在左侧选择需要的服务</p>
                          </div>
                        ) : (
                          <div>
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                              {getSelectedServices().map((service, index) => (
                                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                                  <div>
                                    <p className="text-sm text-gray-900">{service.name}</p>
                                    {service.quantity > 1 && (
                                      <p className="text-xs text-gray-500">数量: {service.quantity}</p>
                                    )}
                                  </div>
                                  <p className="text-sm font-medium text-gray-900">¥{service.total.toLocaleString()}</p>
                                </div>
                              ))}
                            </div>
                            
                            <div className="mt-6 pt-6 border-t border-gray-200">
                              <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                                <span>总计</span>
                                <span>¥{calculateTotal().toLocaleString()}</span>
                              </div>
                              
                              <button 
                                onClick={submitCustomQuote}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
                              >
                                确认并获取报价
                              </button>
                              
                              <p className="text-xs text-gray-500 text-center mt-4">
                                点击"确认并获取报价"，即表示您同意我们的服务条款和隐私政策
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* 客户评价区域 */}
            <div id="testimonials" className={`mb-16 transition-all duration-1000 transform ${isVisible.testimonials ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">客户怎么说</h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  听听我们的客户如何评价我们的服务，他们的成功就是我们最好的证明
                </p>
              </div>
              
              <div className="relative max-w-4xl mx-auto">
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                  <div className="flex flex-col md:flex-row items-center">
                    <div className="md:w-1/4 text-center md:text-right mb-6 md:mb-0 md:pr-8">
                      <div className="w-24 h-24 rounded-full overflow-hidden mx-auto md:ml-auto border-4 border-blue-100">
                        <img 
                          src={testimonials[currentTestimonial].avatar} 
                          alt={testimonials[currentTestimonial].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    
                    <div className="md:w-3/4 md:pl-8">
                      <div className="flex justify-center md:justify-start mb-4">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i} 
                            className={`fa-solid fa-star text-yellow-400 ${i < testimonials[currentTestimonial].rating ? 'text-yellow-400' : 'text-gray-200'}`}
                          ></i>
                        ))}
                      </div>
                      
                      <p className="text-gray-700 italic text-lg mb-6">
                        "{testimonials[currentTestimonial].content}"
                      </p>
                      
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</h4>
                        <p className="text-gray-500">{testimonials[currentTestimonial].company}</p>
                        <p className="text-blue-600 text-sm mt-1">{testimonials[currentTestimonial].package}套餐用户</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center mt-8 space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        currentTestimonial === index ? 'bg-blue-600 w-8' : 'bg-gray-300'
                      }`}
                      aria-label={`查看第${index + 1}个评价`}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* 常见问题区域 */}
            <div id="faq" className={`transition-all duration-1000 transform ${isVisible.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">常见问题</h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  我们整理了一些客户经常问到的问题，如果您有其他疑问，欢迎随时联系我们
                </p>
              </div>
              
              <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, index) => (
                  <div 
                    key={index}
                    className="border border-gray-200 rounded-xl overflow-hidden"
                  >
                    <button
                      className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                      onClick={() => toggleFaqExpand(index)}
                    >
                      <span className="font-medium text-gray-900">{faq.question}</span>
                      <i className={`fa-solid transition-transform duration-300 ${expandedFaq === index ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                    </button>
                    
                    <div className={`px-6 pb-6 overflow-hidden transition-all duration-300 ${
                      expandedFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}