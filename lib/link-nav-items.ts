import { BookMarked, type LucideIcon } from 'lucide-react';

export type LinkNavItem = {
  title: string;
  href: string;
  description: string;
  icon: LucideIcon;
  gridClass?: string;
};

export const linkNavItems: LinkNavItem[] = [
  {
    title: '微信读书划线随览',
    href: '/weread/highlights.html',
    description: '浏览、筛选与随机翻阅微信读书划线记录。',
    icon: BookMarked,
    gridClass: 'lg:col-start-2 lg:row-start-2',
  },
];
