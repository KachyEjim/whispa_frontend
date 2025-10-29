/**
 * Accessible Link Component
 * Enhanced link with proper ARIA attributes
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface AccessibleLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaCurrent?: boolean;
}

export const AccessibleLink: React.FC<AccessibleLinkProps> = ({
  href,
  children,
  className = '',
  ariaCurrent = false,
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={className}
      aria-current={ariaCurrent && isActive ? 'page' : undefined}
    >
      {children}
    </Link>
  );
};
