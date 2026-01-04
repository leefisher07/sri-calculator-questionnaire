'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FileText, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    href: '/',
    label: '首页',
    icon: Home,
  },
  {
    href: '/tests',
    label: '我的测试',
    icon: FileText,
  },
  {
    href: '/customer-service',
    label: '客服',
    icon: MessageCircle,
  },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-pink-100 bg-white/95 shadow-lg shadow-pink-100/40 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 rounded-xl px-3 py-1 text-xs font-medium transition-all duration-200',
                isActive ? 'text-pink-600' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              <span
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-all duration-200',
                  isActive
                    ? 'border-pink-200 bg-pink-50 text-pink-600 shadow-sm'
                    : 'border-transparent bg-gray-100 text-gray-500'
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
