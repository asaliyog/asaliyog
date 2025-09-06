import { useState } from "react";
import { Link } from "wouter";
import { BlogConfig, SiteConfig } from "@shared/schema";
import MobileMenu from "./mobile-menu";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  config?: BlogConfig;
  siteConfig?: SiteConfig;
}

export default function Header({ config, siteConfig }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="boxy-title text-2xl text-medium-primary">
              <Link href="/" className="hover:text-medium-secondary transition-colors" data-testid="link-home">
                {siteConfig?.name || config?.title || "My Portfolio"}
              </Link>
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm text-medium-secondary hover:text-medium-primary transition-colors font-bold uppercase tracking-wide" style={{ fontFamily: 'Inter' }} data-testid="link-nav-home">
              Home
            </Link>
            <Link href="/portfolio" className="text-sm text-medium-secondary hover:text-medium-primary transition-colors font-bold uppercase tracking-wide" style={{ fontFamily: 'Inter' }} data-testid="link-nav-portfolio">
              Portfolio
            </Link>
            <Link href="/resume" className="text-sm text-medium-secondary hover:text-medium-primary transition-colors font-bold uppercase tracking-wide" style={{ fontFamily: 'Inter' }} data-testid="link-nav-resume">
              Resume
            </Link>
            <Link href="/writings" className="text-sm text-medium-secondary hover:text-medium-primary transition-colors font-bold uppercase tracking-wide" style={{ fontFamily: 'Inter' }} data-testid="link-nav-writings">
              Writings
            </Link>
          </nav>
          
          <Button 
            variant="ghost" 
            size="sm"
            className="md:hidden p-2" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {isMobileMenuOpen && (
          <MobileMenu 
            config={config}
            siteConfig={siteConfig}
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        )}
      </div>
    </header>
  );
}
