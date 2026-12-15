'use client'
import { useState, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import MegaMenu from '../components/ui/aside/MegaMenu';
import Header from '../components/ui/aside/Header';
import Footer from '../components/ui/aside/Footer';
import TransitionProvider from '../components/ui/transition/TransitionProvider';

const noFooterPaths = ['/gallery', '/work'];

export default function LayoutStructure({ children, menuItems, logo, city, socialLinks, footerLink }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const pathname = usePathname();

    const toggleMenu = () => {
        if (isAnimating && !menuOpen) return;
        setIsAnimating(true);
        setMenuOpen(prev => !prev);
    };

    const noFooterPage = useMemo(() => noFooterPaths.includes(pathname), [pathname]);

    return (
        <TransitionProvider>
            <Header toggleMenu={toggleMenu} isopen={menuOpen ? 'open' : 'close'} isAnimating={isAnimating} logo={logo} city={city}/>
            <MegaMenu
                menuItems={menuItems}
                socialLinks={socialLinks}
                toggleMenu={toggleMenu}
                isopen={menuOpen ? 'open' : 'close'}
                isAnimating={isAnimating}
                setIsAnimating={setIsAnimating}
            />
            {children}
            {!noFooterPage && (
                <Footer footerLink={footerLink} />
            )}
        </TransitionProvider>
    );
}
