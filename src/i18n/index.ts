import i18next from "i18next";
import React from 'react';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "app_name": "CareBridge AI",
      "slogan": "Healthcare Accessibility for Everyone, Everywhere.",
      "get_started": "Get Started",
      "emergency": "Emergency",
      "symptoms": "Symptoms",
      "clinics": "Clinics",
      "medications": "Medications",
      "education": "Education",
      "dashboard": "Dashboard",
      "offline_mode": "Offline Mode",
      "sync_status": "All data saved locally",
      "ai_disclaimer": "This is informational guidance only and not professional medical advice.",
      "urgent": "Urgent Care Needed",
      "low_bandwidth": "Low Bandwidth Mode",
      "chat": {
        "input_placeholder": "Describe your symptoms (e.g., 'I have a sharp pain in my chest')..."
      },
      "accessibility_settings": "Accessibility",
      "font_size": "Text Size",
      "font_size_desc": "Adjust for better readability",
      "high_contrast": "High Contrast",
      "high_contrast_desc": "Increase visual clarity",
      "reduced_motion": "Reduced Motion",
      "reduced_motion_desc": "Disable all animations",
      "simplified_mode": "Simplified Access",
      "simplified_mode_desc": "Plain language medical info",
      "voice_access": "Voice Access",
      "voice_access_desc": "Enable STT and TTS support",
      "reading_mode": "Reading Mode",
      "reading_mode_desc": "Immersive content focus",
      "small": "Small",
      "medium": "Medium",
      "large": "Large",
      "extra_large": "Extra Large",
      "customize_experience": "Customize your healthcare experience to meet your needs.",
      "admin_dashboard": "Admin Dashboard"
    }
  },
  ar: {
    translation: {
      "app_name": "كير بريدج AI",
      "slogan": "إمكانية الوصول للرعاية الصحية للجميع، في كل مكان.",
      "get_started": "ابدأ الآن",
      "emergency": "طوارئ",
      "symptoms": "الأعراض",
      "clinics": "العيادات",
      "medications": "الأدوية",
      "education": "التثقيف الصحي",
      "dashboard": "لوحة التحكم",
      "offline_mode": "وضع عدم الاتصال",
      "sync_status": "جميع البيانات محفوظة محلياً",
      "ai_disclaimer": "هذه إرشادات معلوماتية فقط وليست نصيحة طبية مهنية.",
      "urgent": "رعاية عاجلة مطلوبة",
      "low_bandwidth": "وضع النطاق الترددي المنخفض",
      "chat": {
        "input_placeholder": "صف أعراضك (مثلاً: 'أشعر بألم حاد في صدري')..."
      },
      "accessibility_settings": "إمكانية الوصول",
      "font_size": "حجم الخط",
      "font_size_desc": "ضبط القراءة بشكل أفضل",
      "high_contrast": "تباين عالٍ",
      "high_contrast_desc": "زيادة الوضوح البصري",
      "reduced_motion": "تقليل الحركة",
      "reduced_motion_desc": "تعطيل جميع الرسوم المتحركة",
      "simplified_mode": "الوصول المبسط",
      "simplified_mode_desc": "معلومات طبية بلغة مبسطة",
      "voice_access": "الوصول الصوتي",
      "voice_access_desc": "تمكين دعم الكلام والنصوص",
      "reading_mode": "وضع القراءة",
      "reading_mode_desc": "التركيز على المحتوى الغامر",
      "small": "صغير",
      "medium": "متوسط",
      "large": "كبير",
      "extra_large": "كبير جداً",
      "customize_experience": "قم بتخصيص تجربتك الصحية لتلبية احتياجاتك.",
      "admin_dashboard": "لوحة تحكم المشرف"
    }
  },
  hi: {
    translation: {
      "app_name": "CareBridge AI",
      "slogan": "सभी के लिए, हर जगह स्वास्थ्य सेवा सुलभ है।",
      "get_started": "शुरू करें",
      "emergency": "आपातकालीन",
      "symptoms": "लक्षण",
      "clinics": "क्लिनिक",
      "education": "शिक्षा",
      "dashboard": "डैशबोर्ड",
      "offline_mode": "ऑफ़लाइन मोड",
      "sync_status": "सभी डेटा स्थानीय रूप से सहेजा गया",
      "ai_disclaimer": "यह केवल सूचनात्मक मार्गदर्शन है और पेशेवर चिकित्सा सलाह नहीं है।",
    }
  },
  es: {
    translation: {
      "app_name": "CareBridge AI",
      "slogan": "Accesibilidad de atención médica para todos, en todas partes.",
      "get_started": "Empezar",
      "emergency": "Emergencia",
      "symptoms": "Síntomas",
      "clinics": "Clínicas",
      "education": "Educación",
      "dashboard": "Panel",
      "offline_mode": "Modo fuera de línea",
      "sync_status": "Todos los datos guardados localmente",
      "ai_disclaimer": "Esta es solo una guía informativa y no un consejo médico profesional.",
      "urgent": "Atención urgente necesaria",
      "low_bandwidth": "Modo de bajo ancho de banda",
      "chat": {
        "input_placeholder": "Describa sus síntomas (p. ej., 'tengo un dolor agudo en el pecho')..."
      }
    }
  },
  fr: {
    translation: {
      "app_name": "CareBridge AI",
      "slogan": "Accessibilité aux soins de santé pour tous, partout.",
      "get_started": "Commencer",
      "emergency": "Urgence",
      "symptoms": "Symptômes",
      "clinics": "Cliniques",
      "education": "Éducation",
      "dashboard": "Tableau de bord",
      "offline_mode": "Mode hors ligne",
      "sync_status": "Toutes les données sont enregistrées localement",
      "ai_disclaimer": "Il s'agit uniquement d'une orientation informative et non d'un avis médical professionnel.",
      "urgent": "Soins urgents nécessaires",
      "low_bandwidth": "Mode faible bande passante",
      "chat": {
        "input_placeholder": "Décrivez vos symptômes (ex: 'j'ai une douleur aiguë à la poitrine')..."
      }
    }
  },
  sw: {
    translation: {
      "app_name": "CareBridge AI",
      "slogan": "Ufikiaji wa Huduma ya Afya kwa Kila Mtu, Kila Mahali.",
      "get_started": "Anza Sasa",
      "emergency": "Dharura",
      "symptoms": "Dalili",
      "clinics": "Kliniki",
      "education": "Elimu ya Afya",
      "dashboard": "Dashibodi",
      "offline_mode": "Hali ya Nje ya Mtandao",
      "sync_status": "Data zote zimehifadhiwa ndani",
      "ai_disclaimer": "Huu ni mwongozo wa habari tu na si ushauri wa kitaalamu wa matibabu.",
      "urgent": "Huduma ya Haraka Inahitajika",
      "low_bandwidth": "Hali ya Bandwidth ya Chini",
    }
  },
  pt: {
    translation: {
      "app_name": "CareBridge AI",
      "slogan": "Acessibilidade de saúde para todos, em todos os lugares.",
      "get_started": "Começar",
      "emergency": "Emergência",
      "symptoms": "Sintomas",
      "clinics": "Clínicas",
      "education": "Educação",
      "dashboard": "Painel de controle",
      "offline_mode": "Modo offline",
      "sync_status": "Todos os dados salvos localmente",
      "ai_disclaimer": "Este é apenas um guia informativo e não um conselho médico profissional.",
      "urgent": "Atendimento urgente necessário",
      "low_bandwidth": "Modo de baixa largura de banda",
    }
  },
  bn: {
    translation: {
      "app_name": "CareBridge AI",
      "slogan": "সবার জন্য, সব জায়গায় স্বাস্থ্যসেবা সহজলভ্য।",
      "get_started": "শুরু করুন",
      "emergency": "জরুরি অবস্থা",
      "symptoms": "উপসর্গ",
      "clinics": "ক্লিনিক",
      "education": "শিক্ষা",
      "dashboard": "ড্যাশবোর্ড",
      "offline_mode": "অফলাইন মোড",
      "sync_status": "সমস্ত তথ্য স্থানীয়ভাবে সংরক্ষিত",
      "ai_disclaimer": "এটি কেবল তথ্যগত দিকনির্দেশনা এবং পেশাদার চিকিৎসা পরামর্শ নয়।",
    }
  }
};

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  })
  .catch(err => {
    console.error("Failed to initialize i18next:", err);
  });

export default i18next;
