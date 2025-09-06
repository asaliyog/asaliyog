import { Link } from "wouter";
import { BlogConfig, SiteConfig } from "@shared/schema";

interface MobileMenuProps {
  config?: BlogConfig;
  siteConfig?: SiteConfig;
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ config, siteConfig, isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden bg-white border-b border-gray-200" data-testid="mobile-menu">
      <div className="px-4 py-2 space-y-1">
        <Link 
          href="/" 
          className="block px-3 py-2 text-medium-secondary hover:text-medium-primary font-bold uppercase tracking-wide text-sm"
          style={{ fontFamily: 'Inter' }}
          onClick={onClose}
          data-testid="link-mobile-home"
        >
          Home
        </Link>
        <Link 
          href="/portfolio" 
          className="block px-3 py-2 text-medium-secondary hover:text-medium-primary font-bold uppercase tracking-wide text-sm"
          style={{ fontFamily: 'Inter' }}
          onClick={onClose}
          data-testid="link-mobile-portfolio"
        >
          Portfolio
        </Link>
        <Link 
          href="/resume" 
          className="block px-3 py-2 text-medium-secondary hover:text-medium-primary font-bold uppercase tracking-wide text-sm"
          style={{ fontFamily: 'Inter' }}
          onClick={onClose}
          data-testid="link-mobile-resume"
        >
          Resume
        </Link>
        <Link 
          href="/writings" 
          className="block px-3 py-2 text-medium-secondary hover:text-medium-primary font-bold uppercase tracking-wide text-sm"
          style={{ fontFamily: 'Inter' }}
          onClick={onClose}
          data-testid="link-mobile-writings"
        >
          Writings
        </Link>
      </div>
    </div>
  );
}
