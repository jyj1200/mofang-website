import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PageEnding } from '../components/PageEnding';
import { SEOHead } from '../components/SEOHead';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../locales/translations';

export function CulturalCreative() {
  const { language } = useLanguage();
  const t = translations[language];

  const cooperationCards = [
    {
      id: 1,
      color: '#FF7A30',
      badgeBg: 'rgba(255,122,48,.10)',
      title: t.cultural.coop1Title,
      badge: t.cultural.coop1Badge,
      highlight: t.cultural.coop1Highlight,
      description: t.cultural.coop1Desc,
      note: t.cultural.coop1Note,
      steps: [t.cultural.coop1Step1, t.cultural.coop1Step2, t.cultural.coop1Step3],
    },
    {
      id: 2,
      color: '#00B894',
      badgeBg: 'rgba(0,184,148,.10)',
      title: t.cultural.coop2Title,
      badge: t.cultural.coop2Badge,
      highlight: t.cultural.coop2Highlight,
      description: t.cultural.coop2Desc,
      note: t.cultural.coop2Note,
      steps: [
        t.cultural.coop2Step1,
        t.cultural.coop2Step2,
        t.cultural.coop2Step3,
        t.cultural.coop2Step4,
      ],
    },
    {
      id: 3,
      color: '#0066CC',
      badgeBg: 'rgba(0,102,204,.10)',
      title: t.cultural.coop3Title,
      badge: t.cultural.coop3Badge,
      highlight: t.cultural.coop3Highlight,
      description: t.cultural.coop3Desc,
      note: t.cultural.coop3Note,
      steps: [
        t.cultural.coop3Step1,
        t.cultural.coop3Step2,
        t.cultural.coop3Step3,
        t.cultural.coop3Step4,
      ],
    },
  ];

  const cooperationModels = [
    {
      num: '01',
      color: '#FF7A30',
      name: t.cultural.model1Name,
      tag: t.cultural.model1Tag,
      lead: t.cultural.model1Lead,
      items: [
        { k: t.cultural.model1Item1K, v: t.cultural.model1Item1V },
        { k: t.cultural.model1Item2K, v: t.cultural.model1Item2V },
        { k: t.cultural.model1Item3K, v: t.cultural.model1Item3V },
      ],
    },
    {
      num: '02',
      color: '#00B894',
      name: t.cultural.model2Name,
      tag: t.cultural.model2Tag,
      lead: t.cultural.model2Lead,
      items: [
        { k: t.cultural.model2Item1K, v: t.cultural.model2Item1V },
        { k: t.cultural.model2Item2K, v: t.cultural.model2Item2V },
        { k: t.cultural.model2Item3K, v: t.cultural.model2Item3V },
        { k: t.cultural.model2Item4K, v: t.cultural.model2Item4V },
      ],
    },
    {
      num: '03',
      color: '#0066CC',
      name: t.cultural.model3Name,
      tag: t.cultural.model3Tag,
      lead: t.cultural.model3Lead,
      items: [
        { k: t.cultural.model3Item1K, v: t.cultural.model3Item1V },
        { k: t.cultural.model3Item2K, v: t.cultural.model3Item2V },
        { k: t.cultural.model3Item3K, v: t.cultural.model3Item3V },
      ],
    },
  ];

  const designProcess = [
    {
      step: 1,
      title: t.cultural.step1Title,
    },
    {
      step: 2,
      title: t.cultural.step2Title,
    },
    {
      step: 3,
      title: t.cultural.step3Title,
    },
    {
      step: 4,
      title: t.cultural.step4Title,
    },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title={language === 'zh' ? '文创合作 - 墨方智能科技' : 'Cultural Creative Cooperation - Mofang Tech'}
        description={language === 'zh'
          ? '墨方智能科技文创合作页面，提供三种合作模式：景区联合开发寄售、线上城市文创设计专利制作批发、海外买手授权，传统工艺与现代美学结合。'
          : 'Mofang Tech cultural creative cooperation: scenic area joint development and consignment, online city cultural creative design, patent and production wholesale, and overseas buyer authorization.'}
        keywords={language === 'zh'
          ? '文创合作,景区合作,城市文创,海外买手授权,文创产品定制,文创设计,墨方智能科技'
          : 'cultural creative cooperation,scenic area cooperation,city cultural creative,overseas buyer authorization,cultural products,Mofang Tech'}
        path="/cultural-creative"
      />
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center bg-gradient-to-r from-[#FF7A30] to-[#00B894]">
        <div className="text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-white"
          >
            {t.cultural.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl"
          >
            {t.cultural.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Three Cooperation Models */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="mb-4">{t.cultural.coopTitle}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t.cultural.coopSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cooperationCards.map((card) => (
              <div key={card.id} className="bg-white rounded-xl overflow-hidden shadow-md">
                <div style={{ height: '6px', background: card.color }} />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="mb-2">{card.title}</h3>
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ background: card.badgeBg, color: card.color }}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <div
                    className="text-2xl mb-3"
                    style={{ color: card.color, fontWeight: 600, lineHeight: 1.35 }}
                  >
                    {card.highlight}
                  </div>
                  <p className="text-gray-600 text-sm mb-5">{card.description}</p>
                  <p
                    className="text-gray-500 text-xs leading-relaxed"
                    style={{ marginTop: '-8px', marginBottom: '16px' }}
                  >
                    {card.note}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {card.steps.map((step, i) => (
                      <Fragment key={step}>
                        {i > 0 && <span className="text-gray-400">→</span>}
                        <span className="bg-[#F5F5F7] text-[#2C2C2C] px-3 py-2 rounded-lg text-sm">
                          {step}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cooperation Models Detail */}
      <section className="cm-sec">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="cm-head">
            <div className="cm-eyebrow">{t.cultural.modelsEyebrow}</div>
            <h2>{t.cultural.modelsTitle}</h2>
            <div className="cm-sub">{t.cultural.modelsSub}</div>
            <div className="cm-idx">{t.cultural.modelsIdx}</div>
          </div>
          <div>
            {cooperationModels.map((model) => (
              <div className="cm-row" key={model.num}>
                <div>
                  <div className="cm-num">{model.num}</div>
                  <div className="cm-name">{model.name}</div>
                  <div className="cm-tag" style={{ color: model.color }}>
                    {model.tag}
                  </div>
                  <div className="cm-bar" style={{ background: model.color }} />
                </div>
                <div>
                  <div className="cm-lead">{model.lead}</div>
                  <div className="cm-items">
                    {model.items.map((item) => (
                      <div className="cm-item" key={item.k}>
                        <div className="cm-k" style={{ color: model.color }}>
                          {item.k}
                        </div>
                        <div className="cm-v">{item.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Catalog Jump */}
      <section className="jump-sec">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="jump-inner">
            <div>
              <div className="jump-eyebrow">{t.cultural.jumpEyebrow}</div>
              <div className="jump-title">{t.cultural.jumpTitle}</div>
              <div className="jump-desc">{t.cultural.jumpDesc}</div>
            </div>
            <Link className="jump-btn" to="/cultural-creative-order">
              {t.cultural.jumpBtn}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">{t.cultural.designProcess}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t.cultural.processDesc}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {designProcess.map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF7A30] to-[#00B894] text-white flex items-center justify-center mb-4">
                    <span className="text-2xl">{process.step}</span>
                  </div>
                  <h4 className="mb-2">{process.title}</h4>
                </div>
                {index < designProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#FF7A30] to-[#00B894] opacity-30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF7A30] to-[#00B894] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-white">{t.cultural.ctaTitle}</h2>
            <p className="text-white/90 mb-8 text-lg">
              {t.cultural.ctaDesc}
            </p>
            <Link
              to="/cultural-creative-order"
              className="inline-flex items-center bg-white text-[#FF7A30] hover:bg-gray-100 px-8 py-3 rounded-lg transition-colors"
            >
              {t.cultural.ctaButton}
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <PageEnding variant="cultural" />
    </div>
  );
}
