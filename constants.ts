
import { Globe, Layers, Cpu, ShieldAlert, GitGraph, Network } from 'lucide-react';

export type Language = 'EN' | 'DE' | 'FR' | 'ZH' | 'KO' | 'AR' | 'AE';

export interface ContentData {
  navTitle: string;
  navSubtitle: string;
  heroTagline: string;
  heroTitle: string;
  heroDescription: string;
  values: string[];
  briefingsTitle: string;
  briefingsText: string;
  whatIsInsideTitle: string;
  whatIsInsideItems: {
    title: string;
    description: string;
  }[];
  libraryTitle: string;
  casePatternsTitle: string;
  casePatternsItems: {
    description: string;
    imageAlt: string;
  }[];
  accessTitle: string;
  accessText: string;
  contactEmailLabel: string;
  formTitle: string;
  formFields: {
    name: string;
    org: string;
    role: string;
    area: string;
    sensitivity: string;
    referrer: string;
    relationship: string;
    description: string;
    acknowledge: string;
    submit: string;
  };
  formSuccessMessage: string;
}

export const translations: Record<Language, ContentData> = {
  EN: {
    navTitle: "NOBLE DOMAIN",
    navSubtitle: "| Private Advisory",
    heroTagline: "AUTHORIZED ACCESS",
    heroTitle: "Private Briefings by Invitation Only.",
    heroDescription: "Noble Domain Consulting Group is a private cross border and landing advisory firm. We serve a limited number of high net worth families and semiconductor and high tech leaders each year through referral only.",
    values: [
      "CONFIDENTIALITY FIRST.",
      "SENIOR LED ENGAGEMENTS.",
      "LIMITED ANNUAL CAPACITY.",
      "LONG HORIZON STEWARDSHIP."
    ],
    briefingsTitle: "BRIEFINGS",
    briefingsText: "These briefings are concise partner written notes designed for sensitive decisions that require discretion and speed. They are not public reports and are not distributed through open mailing lists. Access is granted only through verified referral and is reviewed on a need to know basis.",
    whatIsInsideTitle: "What is inside",
    whatIsInsideItems: [
      {
        title: "Cross Border Family Governance",
        description: "Succession architecture, decision rights, risk boundaries, and multi jurisdiction coordination."
      },
      {
        title: "Founder and Family Influenced Tech Stewardship",
        description: "Aligning ownership, governance, and operating realities across generations and regions."
      },
      {
        title: "Semiconductor and High Tech Landing Governance",
        description: "Site ecosystem assessment, stakeholder mapping, workforce localization, and execution risk gates."
      },
      {
        title: "Geopolitics, Supply Chain, and Talent Resilience",
        description: "Scenario design for capital, operations, and reputational stability in volatile environments."
      }
    ],
    libraryTitle: "Private Briefings Title Library",
    casePatternsTitle: "Discreet case patterns",
    casePatternsItems: [
      {
        description: "A multistate family governance realignment to reduce decision friction and protect long term cohesion.",
        imageAlt: "Diagram showing family governance structure"
      },
      {
        description: "A founder led high tech expansion blueprint that aligned cross border ownership structure with local operating risk controls.",
        imageAlt: "Diagram showing tech expansion blueprint"
      },
      {
        description: "A semiconductor landing risk boundary framework integrating policy cadence, supply chain readiness, and workforce ramp scenarios.",
        imageAlt: "Diagram showing semiconductor risk framework"
      }
    ],
    accessTitle: "How access works",
    accessText: "We operate by invitation and referral only. Each request is reviewed personally by our partners. Capacity is limited and acceptance is not guaranteed.",
    contactEmailLabel: "CONTACT EMAIL:",
    formTitle: "REQUEST ACCESS THROUGH REFERRAL",
    formFields: {
      name: "YOUR FULL NAME",
      org: "YOUR ORGANIZATION",
      role: "YOUR ROLE",
      area: "PRIMARY AREA OF INTEREST",
      sensitivity: "SENSITIVITY LEVEL",
      referrer: "REFERRER NAME",
      relationship: "RELATIONSHIP TO REFERRER",
      description: "BRIEF DESCRIPTION OF THE DECISION CONTEXT",
      acknowledge: "I acknowledge that Noble Domain briefings are private and shared by invitation and referral only.",
      submit: "REQUEST ACCESS THROUGH REFERRAL"
    },
    formSuccessMessage: "Request Transmitted Successfully. Your identity and referral have been logged. A Senior Partner will personally review your request against our current annual capacity. If authorized, you will receive an invitation to access the Private Briefings library via your provided credentials. Clearance typically occurs within 48-72 hours."
  },
  ZH: {
    navTitle: "NOBLE DOMAIN",
    navSubtitle: "| 私人顾问",
    heroTagline: "授权访问",
    heroTitle: "私人简报，仅限受邀。",
    heroDescription: "尊域咨询集团 (Noble Domain) 是一家专注于跨境事务与落地执行的私人顾问公司。我们每年仅通过转介，为极少数高净值家族及半导体与高科技领袖提供定制化服务。",
    values: [
      "保密至上。",
      "合伙人亲自执笔。",
      "年度席位受限。",
      "长远管理。"
    ],
    briefingsTitle: "核心简报",
    briefingsText: "这些简报是由合伙人亲自撰写的精炼笔记，专为需要极高自由裁量权和决策速度的敏感场景设计。它们并非公开报告，也不通过公开渠道分发。访问权限仅限通过验证的转介。",
    whatIsInsideTitle: "核心能力",
    whatIsInsideItems: [
      {
        title: "跨境家族管治",
        description: "继承架构、决策权分配、风险边界以及多司法管辖区的协调。"
      },
      {
        title: "创始人及家族主导的技术治理",
        description: "跨代、跨地区的股权结构、治理体系与运营现实的统一。"
      },
      {
        title: "半导体与高科技落地治理",
        description: "选址生态评估、利益相关者地图、劳动力本土化及执行风险管控。"
      },
      {
        title: "地缘政治、供应链与人才韧性",
        description: "在波动环境下针对资本、运营和声誉稳定性的场景设计。"
      }
    ],
    libraryTitle: "私人简报存档目录",
    casePatternsTitle: "实战案例模式",
    casePatternsItems: [
      {
        description: "多州家族管治重组，旨在减少决策摩擦并保护长期的凝聚力。",
        imageAlt: "家族管治结构图"
      },
      {
        description: "创始人主导的高科技扩张蓝图，协调跨境所有权结构与当地运营风险控制。",
        imageAlt: "技术扩张蓝图"
      },
      {
        description: "半导体落地风险边界框架，整合政策步调、供应链准备和劳动力爬坡场景。",
        imageAlt: "半导体风险框架图"
      }
    ],
    accessTitle: "如何获取权限",
    accessText: "我们仅通过邀请和转介运作。每项请求都由合伙人亲自审核。名额有限，无法保证受理。",
    contactEmailLabel: "联系邮箱：",
    formTitle: "通过转介申请访问权限",
    formFields: {
      name: "您的全名",
      org: "您的机构",
      role: "您的职位",
      area: "核心关注领域",
      sensitivity: "敏感度级别",
      referrer: "推荐人姓名",
      relationship: "与推荐人的关系",
      description: "简要描述决策背景",
      acknowledge: "我知悉 Noble Domain 简报属于私人性质，仅通过邀请和转介分享。",
      submit: "提交访问申请"
    },
    formSuccessMessage: "申请已成功发送。您的身份及推荐信息已记录。资深合伙人将根据年度席位亲自审核您的申请。若获授权，您将收到正式邀请。审核流程通常在 48 至 72 小时内完成。"
  },
  DE: {
    navTitle: "NOBLE DOMAIN",
    navSubtitle: "| Private Advisory",
    heroTagline: "AUTHORIZED ACCESS",
    heroTitle: "Private Briefings nur auf Einladung.",
    heroDescription: "Noble Domain Consulting Group ist eine private Beratungsfirma für grenzüberschreitende Angelegenheiten und Standortwahl. Wir betreuen jedes Jahr eine begrenzte Anzahl vermögender Familien und Führungskräfte im High-Tech-Bereich, ausschließlich auf Empfehlung.",
    values: [
      "VERTRAULICHKEIT ZUERST.",
      "VON SENIOREN GELEITETE MANDATE.",
      "BEGRENZTE JAHRESKAPAZITÄT.",
      "LANGFRISTIGE VERANTWORTUNG."
    ],
    briefingsTitle: "BRIEFINGS",
    briefingsText: "Diese Briefings are prägnante, von Partnern verfasste Notizen für sensible Entscheidungen, die Diskretion und Schnelligkeit erfordern. Es handelt sich nicht um öffentliche Berichte. Der Zugang wird nur durch verifizierte Empfehlung gewährt.",
    whatIsInsideTitle: "Was ist enthalten",
    whatIsInsideItems: [
      {
        title: "Grenzüberschreitende Family Governance",
        description: "Nachfolgearchitektur, Entscheidungsrechte und Koordination über mehrere Jurisdiktionen hinweg."
      },
      {
        title: "Gründer- und familiengeführte Tech-Stewardship",
        description: "Ausrichtung von Eigentum und Governance über Generationen und Regionen hinweg."
      },
      {
        title: "Semiconductor & High Tech Landing",
        description: "Bewertung des Standort-Ökosystems, Stakeholder-Mapping und Lokalisierung der Belegschaft."
      },
      {
        title: "Geopolitik & Lieferketten-Resilienz",
        description: "Szenario-Design für Kapital, operative Abläufe und Reputationsstabilität."
      }
    ],
    libraryTitle: "Bibliothek der privaten Briefings",
    casePatternsTitle: "Diskrete Fallmuster",
    casePatternsItems: [
      {
        description: "Eine Neuausrichtung der Family Governance über mehrere Bundesstaaten hinweg, um Entscheidungsreibung zu reduzieren.",
        imageAlt: "Diagramm zur Family Governance Struktur"
      },
      {
        description: "Ein gründergeführter High-Tech-Expansionsplan, der grenzüberschreitende Eigentümerstrukturen abstimmt.",
        imageAlt: "Diagramm zum Expansionsplan"
      },
      {
        description: "Ein Risikorahmen für Halbleiter-Standorte, der Politik, Lieferkette und Arbeitskräfte integriert.",
        imageAlt: "Diagramm zum Risikorahmen"
      }
    ],
    accessTitle: "Zugang erhalten",
    accessText: "Wir arbeiten ausschließlich auf Einladung und Empfehlung. Jede Anfrage wird persönlich von unseren Partnern geprüft.",
    contactEmailLabel: "KONTAKT E-MAIL:",
    formTitle: "ZUGANG DURCH EMPFEHLUNG ANFORDERN",
    formFields: {
      name: "IHR VOLLSTÄNDIGER NAME",
      org: "IHRE ORGANISATION",
      role: "IHRE ROLLE",
      area: "HAUPTINTERESSENSGEBIET",
      sensitivity: "SENSIBILITÄTSSTUFE",
      referrer: "NAME DES EMPFEHLUNGSGEBERS",
      relationship: "BEZIEHUNG ZUM EMPFEHLUNGSGEBER",
      description: "KURZE BESCHREIBUNG DES KONTEXTS",
      acknowledge: "Ich bestätige, dass Noble Domain Briefings privat sind und nur auf Einladung geteilt werden.",
      submit: "ZUGANG ANFORDERN"
    },
    formSuccessMessage: "Anfrage erfolgreich übermittelt. Ihre Identität und Empfehlung wurden erfasst. Ein Senior Partner wird Ihre Anfrage unter Berücksichtigung unserer aktuellen Kapazitäten persönlich prüfen. Bei Freigabe erhalten Sie eine Einladung. Die Bearbeitung dauert in der Regel 48 bis 72 Stunden."
  },
  FR: {
    navTitle: "NOBLE DOMAIN",
    navSubtitle: "| Private Advisory",
    heroTagline: "AUTHORIZED ACCESS",
    heroTitle: "Briefings Privés sur Invitation Uniquement.",
    heroDescription: "Noble Domain Consulting Group est une société privée de conseil transfrontalier et d'implantation. Nous servons un nombre limité de familles fortunées et de dirigeants de la haute technologie chaque année, uniquement sur recommandation.",
    values: [
      "CONFIDENTIALITÉ D'ABORD.",
      "MISSIONS DIRIGÉES PAR DES SENIORS.",
      "CAPACITÉ ANNUELLE LIMITÉE.",
      "INTENDANCE À LONG TERME."
    ],
    briefingsTitle: "BRIEFINGS",
    briefingsText: "Ces briefings sont des notes concises rédigées par des associés, conçues pour des décisions sensibles nécessitant discrétion et rapidité. Ce ne sont pas des rapports publics. L'accès est accordé uniquement via une recommandation vérifiée.",
    whatIsInsideTitle: "Contenu",
    whatIsInsideItems: [
      {
        title: "Gouvernance Familiale Transfrontalière",
        description: "Architecture de succession, droits de décision et coordination multi-juridictionnelle."
      },
      {
        title: "Stewardship Technologique Familial",
        description: "Alignement de la propriété et de la gouvernance à travers les générations et les régions."
      },
      {
        title: "Gouvernance d'Implantation High-Tech",
        description: "Évaluation de l'écosystème du site, cartographie des parties prenantes et localisation."
      },
      {
        title: "Géopolitique et Résilience",
        description: "Conception de scénarios pour le capital et la stabilité opérationnelle dans des environnements volatils."
      }
    ],
    libraryTitle: "Bibliothèque des Briefings Privés",
    casePatternsTitle: "Modèles de cas discrets",
    casePatternsItems: [
      {
        description: "Réalignement de la gouvernance familiale multi-étatique pour réduire les frictions décisionnelles.",
        imageAlt: "Diagramme de structure de gouvernance"
      },
      {
        description: "Plan d'expansion high-tech dirigé par le fondateur alignant la structure de propriété.",
        imageAlt: "Diagramme de plan d'expansion"
      },
      {
        description: "Cadre de risque pour l'implantation de semi-conducteurs intégrant politique et chaîne d'approvisionnement.",
        imageAlt: "Diagramme de cadre de risque"
      }
    ],
    accessTitle: "Comment fonctionne l'accès",
    accessText: "Nous fonctionnons uniquement sur invitation et recommandation. Chaque demande est examinée personnellement.",
    contactEmailLabel: "EMAIL DE CONTACT:",
    formTitle: "DEMANDER L'ACCÈS PAR RECOMMANDATION",
    formFields: {
      name: "VOTRE NOM COMPLET",
      org: "VOTRE ORGANISATION",
      role: "VOTRE RÔLE",
      area: "DOMAINE d'INTÉRÊT PRINCIPAL",
      sensitivity: "NIVEAU DE SENSIBILITÉ",
      referrer: "NOM DU PARRAIN",
      relationship: "RELATION AVEC LE PARRAIN",
      description: "BRÈVE DESCRIPTION DU CONTEXTE",
      acknowledge: "Je reconnais que les briefings Noble Domain sont privés.",
      submit: "DEMANDER L'ACCÈS"
    },
    formSuccessMessage: "Demande transmise avec succès. Votre identité et votre recommandation ont été enregistrées. Un associé principal examinera personnellement votre demande en fonction de nos capacités annuelles. En cas d'autorisation, vous recevrez une invitation officielle. Le délai habituel est de 48 à 72 heures."
  },
  KO: {
    navTitle: "NOBLE DOMAIN",
    navSubtitle: "| 프라이빗 어드바이저리",
    heroTagline: "승인된 액세스",
    heroTitle: "초대받은 분들을 위한 프라이빗 브리핑.",
    heroDescription: "Noble Domain 컨설팅 그룹은 프라이빗 크로스보더 및 랜딩 어드바이저리 펌입니다. 저희는 매년 추천을 통해서만 한정된 수의 고액 자산가 가족과 반도체 및 첨단 기술 리더들에게 서비스를 제공합니다.",
    values: [
      "기밀성 최우선.",
      "시니어 주도 파트너십.",
      "제한된 연간 수용 능력.",
      "장기적 관점의 관리."
    ],
    briefingsTitle: "브리핑",
    briefingsText: "이 브리핑은 신중함과 신속함이 요구되는 민감한 결정을 위해 파트너가 직접 작성한 요약 노트입니다. 공개 보고서가 아니며 오픈 메일링 리스트를 통해 배포되지 않습니다. 검증된 추천을 통해서만 액세스가 허용되며 필요성 검토 후 제공됩니다.",
    whatIsInsideTitle: "제공 서비스",
    whatIsInsideItems: [
      {
        title: "크로스보더 가족 거버넌스",
        description: "승계 구조, 의사 결정권, 위험 경계 및 다국적 관할권 조정."
      },
      {
        title: "창업자 및 가족 중심 기술 관리",
        description: "세대와 지역을 아우르는 소유권, 거버넌스 및 운영 현실의 일치."
      },
      {
        title: "반도체 및 첨단 기술 랜딩 거버넌스",
        description: "사이트 생태계 평가, 이해관계자 매핑, 인력 현지화 및 실행 위험 관리."
      },
      {
        title: "지정학, 공급망 및 인재 회복력",
        description: "변동성이 큰 환경에서의 자본, 운영 및 평판 안정을 위한 시나리오 설계."
      }
    ],
    libraryTitle: "프라이빗 브리핑 라이브러리",
    casePatternsTitle: "주요 사례 패턴",
    casePatternsItems: [
      {
        description: "의사 결정 마찰을 줄이고 장기적 결속력을 보호하기 위한 다국가 가족 거버넌스 재정렬.",
        imageAlt: "가족 거버넌스 구조도"
      },
      {
        description: "크로스보더 소유 구조를 현지 운영 위험 제어와 일치시킨 창업자 주도 기술 확장 청사진.",
        imageAlt: "기술 확장 청사진"
      },
      {
        description: "정책 속도, 공급망 준비도 및 인력 충원 시나리오를 통합한 반도체 랜딩 위험 경계 프레임워크.",
        imageAlt: "반도체 위험 프레임워크"
      }
    ],
    accessTitle: "액세스 방법",
    accessText: "저희는 초대 및 추천을 통해서만 운영됩니다. 모든 요청은 파트너가 직접 검토합니다. 수용 인원이 제한되어 있어 승인이 보장되지 않습니다.",
    contactEmailLabel: "연락처 이메일:",
    formTitle: "추천을 통한 액세스 요청",
    formFields: {
      name: "성함",
      org: "소속 기관",
      role: "직책",
      area: "주요 관심 분야",
      sensitivity: "민감도 수준",
      referrer: "추천인 성함",
      relationship: "추천인과의 관계",
      description: "의사 결정 배경에 대한 간략한 설명",
      acknowledge: "Noble Domain 브리핑은 비공개이며 초대 및 추천을 통해서만 공유됨을 인지합니다.",
      submit: "추천을 통한 액세스 요청"
    },
    formSuccessMessage: "요청이 성공적으로 전송되었습니다. 귀하의 신원과 추천 정보가 기록되었습니다. 시니어 파트너가 연간 수용 인원을 고려하여 직접 검토할 예정입니다. 승인 시 제공하신 연락처로 정식 초대장을 보내드립니다. 검토 프로세스는 보통 48~72시간이 소요됩니다."
  },
  AR: {
    navTitle: "نوبل دومين",
    navSubtitle: "| استشارات خاصة",
    heroTagline: "دخول مصرح به",
    heroTitle: "إحاطات خاصة بدعوة فقط.",
    heroDescription: "مجموعة نوبل دومين الاستشارية هي شركة استشارية خاصة للخدمات العابرة للحدود والتموضع الاستراتيجي. نخدم عدداً محدوداً من العائلات ذات الملاءة المالية العالية وقادة التكنولوجيا المتقدمة سنوياً من خلال التوصية فقط.",
    values: [
      "السرية أولاً.",
      "مشاركات بقيادة كبار الشركاء.",
      "طاقة استيعابية سنوية محدودة.",
      "إشراف طويل الأمد."
    ],
    briefingsTitle: "الإحاطات",
    briefingsText: "هذه الإحاطات هي ملاحظات موجزة يكتبها الشركاء، مصممة للقرارات الحساسة التي تتطلب التكتم والسرعة. ليست تقارير عامة ولا تُوزع عبر قوائم بريدية مفتوحة. يُمنح الوصول فقط من خلال توصية موثقة ويُراجع بناءً على الحاجة للمعرفة.",
    whatIsInsideTitle: "ماذا يوجد في الداخل",
    whatIsInsideItems: [
      {
        title: "حوكمة العائلة العابرة للحدود",
        description: "هندسة الخلافة، حقوق القرار، حدود المخاطر، والتنسيق عبر ولايات قضائية متعددة."
      },
      {
        title: "إشراف تقني متأثر بالمؤسس والعائلة",
        description: "مواءمة الملكية والحوكمة والواقع التشغيلي عبر الأجيال والمناطق."
      },
      {
        title: "حوكمة تموضع أشباه الموصلات والتقنيات العالية",
        description: "تقييم النظام البيئي للموقع، ورسم خرائط أصحاب المصلحة، وتوطين القوى العاملة، ومراحل مخاطر التنفيذ."
      },
      {
        title: "الجيوسياسة، وسلاسل التوريد، ومرونة المواهب",
        description: "تصميم السيناريوهات لرأس المال والعمليات واستقرار السمعة في البيئات المتقلبة."
      }
    ],
    libraryTitle: "مكتبة عناوين الإحاطات الخاصة",
    casePatternsTitle: "أنماط الحالات السرية",
    casePatternsItems: [
      {
        description: "إعادة تنظيم حوكمة عائلة متعددة الدول لتقليل احتكاك اتخاذ القرار وحماية التماسك طويل الأمد.",
        imageAlt: "مخطط يوضح هيكل حوكمة العائلة"
      },
      {
        description: "مخطط توسع تقني يقوده المؤسس يوائم هيكل الملكية العابر للحدود مع ضوابط مخاطر التشغيل المحلية.",
        imageAlt: "مخطط يوضح مخطط التوسع التقني"
      },
      {
        description: "إطار عمل حدود مخاطر تموضع أشباه الموصلات يدمج وتيرة السياسات وجاهزية سلاسل التوريد وسيناريوهات القوى العاملة.",
        imageAlt: "مخطط يوضح إطار مخاطر أشباه الموصلات"
      }
    ],
    accessTitle: "كيفية الوصول",
    accessText: "نحن نعمل عن طريق الدعوة والتوصية فقط. تتم مراجعة كل طلب شخصياً من قبل شركائنا. السعة محدودة والقبول ليس مضموناً.",
    contactEmailLabel: "البريد الإلكتروني للتواصل:",
    formTitle: "طلب الوصول عبر التوصية",
    formFields: {
      name: "الاسم الكامل",
      org: "المؤسسة",
      role: "المنصب",
      area: "مجال الاهتمام الأساسي",
      sensitivity: "مستوى الحساسية",
      referrer: "اسم الموصي",
      relationship: "العلاقة بالموصي",
      description: "وصف موجز لسياق القرار",
      acknowledge: "أقر بأن إحاطات نوبل دومين خاصة وتتم مشاركتها بالدعوة والتوصية فقط.",
      submit: "طلب الوصول عبر التوصية"
    },
    formSuccessMessage: "تم إرسال الطلب بنجاح. تم تسجيل هويتك وبيانات التوصية. سيقوم شريك أول بمراجعة طلبك شخصياً بناءً على طاقتنا الاستيعابية السنوية. في حال الموافقة، ستتلقى دعوة رسمية. تستغرق عملية المراجعة عادةً من 48 إلى 72 ساعة."
  },
  AE: {
    navTitle: "نوبل دومين",
    navSubtitle: "| استشارات خاصة",
    heroTagline: "دخول مصرح به",
    heroTitle: "إحاطات خاصة وحصرية.",
    heroDescription: "مجموعة نوبل دومين هي شركة استشارية خاصة متخصصة في الخدمات العابرة للحدود والتموضع الاستراتيجي في المنطقة. نلتزم بخدمة نخبة من العائلات وكبار القادة في قطاع التكنولوجيا المتقدمة سنوياً عبر نظام التوصية الشخصية.",
    values: [
      "السرية المطلقة.",
      "استشارات مباشرة مع الشركاء.",
      "خدمة نخبة محدودة سنوياً.",
      "إرث مستدام ورؤية طويلة."
    ],
    briefingsTitle: "إحاطات الشركاء",
    briefingsText: "هذه الإحاطات عبارة عن تقارير مركزة صاغها الشركاء حصرياً لاتخاذ قرارات استراتيجية تتطلب أقصى درجات الكتمان والسرعة. لا تُنشر هذه التقارير للعامة وتُمنح صلاحية الوصول إليها فقط بعد التحقق الشخصي من التوصية.",
    whatIsInsideTitle: "مجالات الخبرة",
    whatIsInsideItems: [
      {
        title: "حوكمة المكاتب العائلية العابرة للحدود",
        description: "هيكلة التعاقب، وتوزيع الصلاحيات، وإدارة المخاطر القانونية في ولايات قضائية متعددة."
      },
      {
        title: "إدارة التحول التقني للعائلات والمؤسسين",
        description: "تحقيق المواءمة بين الملكية العائلية والواقع التشغيلي والتقني عبر الأجيال."
      },
      {
        title: "استراتيجيات تموضع قطاع التكنولوجيا المتقدمة",
        description: "تقييم البيئة المحلية، وتوطين الكفاءات، وإدارة مخاطر التنفيذ في المشاريع الكبرى."
      },
      {
        title: "مرونة سلاسل التوريد والأمن الجيوسياسي",
        description: "تطوير سيناريوهات لضمان استقرار العمليات والسمعة في بيئة عالمية متغيرة."
      }
    ],
    libraryTitle: "أرشيف الإحاطات الاستراتيجية",
    casePatternsTitle: "نماذج من أعمالنا السرية",
    casePatternsItems: [
      {
        description: "إعادة هيكلة حوكمة عائلة دولية لضمان سلاسة اتخاذ القرار وحماية التماسك عبر القارات.",
        imageAlt: "مخطط حوكمة عائلية"
      },
      {
        description: "استراتيجية توسع تقني لمؤسس عالمي توافق بين هيكل الملكية وضوابط المخاطر المحلية.",
        imageAlt: "مخطط توسع استراتيجي"
      },
      {
        description: "إطار عمل لإدارة مخاطر التموضع الصناعي يربط بين السياسات الحكومية وجاهزية الكفاءات المحلية.",
        imageAlt: "مخطط مخاطر صناعية"
      }
    ],
    accessTitle: "آلية الانضمام",
    accessText: "نعتمد كلياً على نظام الدعوات والتوصيات الخاصة. يُراجع كل طلب بعناية فائقة من قبل الشركاء لضمان أعلى معايير الجودة والخصوصية.",
    contactEmailLabel: "البريد الإلكتروني:",
    formTitle: "طلب انضمام عبر التوصية",
    formFields: {
      name: "الاسم بالكامل",
      org: "جهة العمل / المؤسسة",
      role: "المسمى الوظيفي",
      area: "مجال الاهتمام الرئيسي",
      sensitivity: "درجة السرية",
      referrer: "اسم الشخص الموصي",
      relationship: "طبيعة العلاقة بالموصي",
      description: "وصف موجز لخلفية الطلب",
      acknowledge: "أوافق على أن جميع إحاطات نوبل دومين سرية للغاية وتُمنح بالدعوة فقط.",
      submit: "إرسال طلب الانضمام"
    },
    formSuccessMessage: "تم إرسال طلب الانضمام بنجاح. بياناتك وتوصيتك قيد المعالجة الآن. سيقوم الشركاء بمراجعة طلبك شخصياً بناءً على الحصص السنوية المتاحة. ستتلقى رداً رسمياً خلال 48 إلى 72 ساعة في حال تمت الموافقة على منحك حق الوصول."
  }
};

export const libraryItems = [
  {
    id: "01",
    title: "Cross Border Family Governance in 2026, decision rights, conflict prevention, and multijurisdiction risk gates.",
    restricted: true
  },
  {
    id: "02",
    title: "A Practical Playbook for Family Influenced Tech Companies, aligning ownership, board design, and operating control.",
    restricted: true
  },
  {
    id: "03",
    title: "Semiconductor Landing Readiness, a confidential risk map for policy cadence, supply chain, and workforce ramp.",
    restricted: true
  },
  {
    id: "05",
    title: "Founder Liquidity Events and Post Exit Stewardship, preserving control, culture, and cross border resilience.",
    restricted: true
  },
  {
    id: "06",
    title: "Building a Two Speed Governance Model, separating long horizon family priorities from fast cycle operating decisions.",
    restricted: true
  },
  {
    id: "07",
    title: "High Sensitivity Stakeholder Management for Advanced Manufacturing Sites, a quiet model for trust and alignment.",
    restricted: true
  },
  {
    id: "08",
    title: "Talent Localization for Semiconductor and High Tech, partnering with regional ecosystems without diluting standards.",
    restricted: true
  },
  {
    id: "09",
    title: "Cross Border Data, IP, and Reputational Risk, governance patterns for high consequence environments.",
    restricted: true
  },
  {
    id: "10",
    title: "Family Office and Industrial Strategy Convergence, how families support long term technology and manufacturing theses.",
    restricted: true
  },
  {
    id: "11",
    title: "Crisis Ready Governance, discreet protocols for health, leadership, regulatory, and geopolitical shocks.",
    restricted: true
  },
  {
    id: "12",
    title: "ESG as a Landing Constraint and Opportunity in Advanced Manufacturing, what leaders must decide early.",
    restricted: true
  }
];

export const AREA_OPTIONS = [
  "Family governance",
  "Semiconductor and high tech landing",
  "Cross border governance",
  "Founder liquidity"
];
