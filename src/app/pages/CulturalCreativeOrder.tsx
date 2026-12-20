import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, Package, Palette, Cog, Truck, Loader2, Funnel } from 'lucide-react';
import { PageEnding } from '../components/PageEnding';
import { SEOHead } from '../components/SEOHead';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../locales/translations';
import ceramicProductImage from 'figma:asset/fddeea5dcda6ac6afe89d3ac32d79e9a4f40a81c.png';
import penHolderImage from '../imports/无手机支架笔筒渲染.bip.290.png';
import candleHolderImage from '../imports/燭臺效果圖01.png';
import heritageCraftImage from '../../imports/_____03.png';
import smartElectronicsImage from '../../imports/CTA___AI________.png';

interface CatalogProduct {
  id: number;
  name: string;
  categories: string[];
  image: string | null;
  description: string;
  link?: string;
}

export function CulturalCreativeOrder() {
  const { language } = useLanguage();
  const isZh = language === 'zh';
  const t = translations[language].ccOrder;

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    productType: '',
    quantity: '',
    budget: '',
    material: '',
    deadline: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-3f503f37/submit-cultural-inquiry`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus('success');
        setStatusMessage(result.message);
        // Reset form
        setFormData({
          name: '',
          company: '',
          phone: '',
          email: '',
          productType: '',
          quantity: '',
          budget: '',
          material: '',
          deadline: '',
          description: '',
        });
      } else {
        setSubmitStatus('error');
        setStatusMessage(result.error || t.errorFallback);
        console.error('Submit error:', result);
      }
    } catch (error) {
      setSubmitStatus('error');
      setStatusMessage(t.networkError);
      console.error('Network error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const categories = [
    { id: 'all', label: t.filterAll },
    { id: 'gift', label: t.filterGift },
    { id: 'derivative', label: t.filterDerivative },
    { id: 'custom', label: t.filterCustom },
    { id: 'cultural-tourism', label: t.filterCulturalTourism },
    { id: 'heritage', label: t.filterHeritage },
    { id: 'electronics', label: t.filterElectronics },
  ];

  const products: CatalogProduct[] = [
    {
      id: 1,
      name: t.product1Name,
      categories: ['gift', 'custom'],
      image: ceramicProductImage,
      description: t.product1Desc,
    },
    {
      id: 2,
      name: t.product2Name,
      categories: ['derivative', 'gift'],
      image: null,
      description: t.product2Desc,
    },
    {
      id: 3,
      name: t.product3Name,
      categories: ['cultural-tourism', 'gift'],
      image: penHolderImage,
      description: t.product3Desc,
      link: '/cultural-products',
    },
    {
      id: 4,
      name: t.product4Name,
      categories: ['custom', 'derivative'],
      image: candleHolderImage,
      description: t.product4Desc,
    },
    {
      id: 5,
      name: t.product5Name,
      categories: ['heritage', 'custom'],
      image: heritageCraftImage,
      description: t.product5Desc,
      link: '/heritage-craft',
    },
    {
      id: 6,
      name: t.product6Name,
      categories: ['electronics', 'gift'],
      image: smartElectronicsImage,
      description: t.product6Desc,
    },
  ];

  const filteredProducts =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.categories.includes(activeFilter));

  const process = [
    {
      icon: <Package size={32} />,
      title: isZh ? '需求沟通' : 'Consultation',
      description: isZh ? '详细了解您的定制需求与品牌理念' : 'Understanding your customization needs and brand vision',
      color: '#FF7A30',
    },
    {
      icon: <Palette size={32} />,
      title: isZh ? '概念设计' : 'Concept Design',
      description: isZh ? '提供多套设计方案供您选择' : 'Multiple design options for your selection',
      color: '#00B894',
    },
    {
      icon: <Cog size={32} />,
      title: isZh ? '打样制作' : 'Prototyping',
      description: isZh ? '精选材料，制作实物样品确认' : 'Curated materials and physical samples for confirmation',
      color: '#0066CC',
    },
    {
      icon: <Truck size={32} />,
      title: isZh ? '批量生产' : 'Production',
      description: isZh ? '质量把控，按时交付成品' : 'Quality control with on-time delivery',
      color: '#FF7A30',
    },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title={t.metaTitle}
        description={t.metaDesc}
        keywords={t.metaKeywords}
        path="/cultural-creative-order"
      />
      {/* Hero Section */}
      <section className="relative h-80 flex items-center justify-center bg-gradient-to-r from-[#FF7A30] to-[#00B894]">
        <div className="text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-white"
          >
            {t.heroTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl"
          >
            {t.heroSubtitle}
          </motion.p>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">{t.processTitle}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t.processDesc}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                <div
                  className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <div style={{ color: item.color }}>{item.icon}</div>
                </div>
                <h4 className="mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#FF7A30] to-[#00B894] opacity-30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Funnel size={20} />
              <span>{t.filterLabel}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeFilter === cat.id
                      ? 'bg-[#FF7A30] text-white'
                      : 'bg-[#F5F5F7] text-[#2C2C2C] hover:bg-[#FF7A30]/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                {(() => {
                  const cardContent = (
                    <>
                      <div className="relative h-64 overflow-hidden">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        ) : (
                          <div
                            style={{
                              height: '100%',
                              background: 'linear-gradient(135deg,#8B9D83,#9CAA8F)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#fff',
                              textAlign: 'center',
                            }}
                          >
                            <span style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
                              {t.product2PlaceholderTitle}
                            </span>
                            <span style={{ fontSize: 14, opacity: 0.92 }}>
                              {t.product2PlaceholderSub}
                            </span>
                            <span style={{ fontSize: 12, opacity: 0.75, marginTop: 16 }}>
                              {t.product2PlaceholderNote}
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        {product.link && (
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="bg-white/90 text-[#FF7A30] px-6 py-2 rounded-full">
                              {t.viewDetails}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="mb-2">{product.name}</h3>
                        <p
                          className="text-gray-600 text-sm"
                          style={product.id === 2 ? { marginTop: 8 } : undefined}
                        >
                          {product.description}
                        </p>
                      </div>
                    </>
                  );

                  return product.link ? (
                    <Link to={product.link} className="block">
                      {cardContent}
                    </Link>
                  ) : (
                    <div>{cardContent}</div>
                  );
                })()}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4">{t.formTitle}</h2>
            <p className="text-gray-600">
              {t.formDesc}
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-[#FAFAFA] p-8 rounded-xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm mb-2">{t.fieldName}</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                  placeholder={t.namePlaceholder}
                />
              </div>
              <div>
                <label className="block text-sm mb-2">{t.fieldCompany}</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                  placeholder={t.companyPlaceholder}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm mb-2">{t.fieldPhone}</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                  placeholder={t.phonePlaceholder}
                />
              </div>
              <div>
                <label className="block text-sm mb-2">{t.fieldEmail}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                  placeholder={t.emailPlaceholder}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm mb-2">{t.fieldProductType}</label>
                <select
                  name="productType"
                  required
                  value={formData.productType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                >
                  <option value="">{t.selectPlaceholder}</option>
                  <option value="礼品">{t.optionGift}</option>
                  <option value="文创衍生品">{t.optionDerivative}</option>
                  <option value="定制工艺品">{t.optionCraft}</option>
                  <option value="文旅产品">{t.optionTourism}</option>
                  <option value="其他">{t.optionOther}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">{t.fieldQuantity}</label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                  placeholder={t.quantityPlaceholder}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm mb-2">{t.fieldBudget}</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                >
                  <option value="">{t.selectPlaceholder}</option>
                  <option value="5万以下">{t.budget1}</option>
                  <option value="5-10万">{t.budget2}</option>
                  <option value="10-20万">{t.budget3}</option>
                  <option value="20-50万">{t.budget4}</option>
                  <option value="50万以上">{t.budget5}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">{t.fieldMaterial}</label>
                <input
                  type="text"
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                  placeholder={t.materialPlaceholder}
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-2">{t.fieldDescription}</label>
              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A30]"
                placeholder={t.descriptionPlaceholder}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#FF7A30] to-[#00B894] hover:opacity-90 text-white py-4 rounded-lg transition-opacity flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 animate-spin" size={20} />
                  {t.submitting}
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2" size={20} />
                  {t.submitButton}
                </>
              )}
            </button>

            {submitStatus === 'success' && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                ✓ {statusMessage}
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                ✗ {statusMessage}
              </div>
            )}
          </motion.form>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-[#2C2C2C] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-white">{t.contactTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div>
                <p className="mb-2">{t.contactPhone}</p>
                <p className="text-gray-400">+86 136 8023 1042</p>
              </div>
              <div>
                <p className="mb-2">{t.contactEmail}</p>
                <p className="text-gray-400">mofangtech@qq.com</p>
              </div>
              <div>
                <p className="mb-2">{t.contactWechat}</p>
                <p className="text-gray-400">yz277562627</p>
              </div>
            </div>
            <p className="mt-8 text-gray-400 text-sm">
              {t.contactNote}
            </p>
          </motion.div>
        </div>
      </section>

      <PageEnding variant="cultural" />
    </div>
  );
}
