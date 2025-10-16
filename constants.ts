import type { Service } from './types';
// FIX: Removed icon component definitions containing JSX and imported them from a .tsx file to resolve parsing errors.
import {
  LogoIcon,
  BrandingIcon,
  LandingPageIcon,
  WebsiteIcon,
  SocialMediaIcon,
  PresentationIcon,
  IllustrationIcon,
} from './components/ServiceCard';

export const DESIGN_SERVICES: Service[] = [
  {
    id: 'logo_design',
    name: 'Дизайн логотипа',
    description: 'Разработка уникального логотипа (3 концепции + правки)',
    price: 15000,
    icon: LogoIcon,
  },
  {
    id: 'branding_package',
    name: 'Фирменный стиль (базовый)',
    description: 'Логотип, подбор цветов и шрифтов, дизайн визитки',
    price: 35000,
    icon: BrandingIcon,
  },
  {
    id: 'landing_page',
    name: 'Дизайн Landing Page',
    description: 'Проектирование и визуальное оформление одностраничного сайта',
    price: 40000,
    icon: LandingPageIcon,
  },
  {
    id: 'website_design',
    name: 'Дизайн многостраничного сайта',
    description: 'Дизайн до 5 ключевых страниц (главная, о нас, услуги и т.д.)',
    price: 80000,
    icon: WebsiteIcon,
  },
  {
    id: 'social_media_kit',
    name: 'Оформление соцсетей',
    description: 'Аватар, обложка и 5 шаблонов для постов (для одной соцсети)',
    price: 12000,
    icon: SocialMediaIcon,
  },
  {
    id: 'presentation_design',
    name: 'Дизайн презентации',
    description: 'Разработка дизайна до 10 слайдов в едином стиле',
    price: 20000,
    icon: PresentationIcon,
  },
  {
    id: 'illustration',
    name: 'Кастомная иллюстрация',
    description: 'Создание одной уникальной векторной иллюстрации',
    price: 8000,
    icon: IllustrationIcon,
  },
];
