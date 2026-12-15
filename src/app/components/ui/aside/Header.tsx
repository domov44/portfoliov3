'use client';
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import DynamicHour from '../../../utils/DynamicHour';
import InvisibleLink from '../button/InvisibleLink';
import styles from './Header.module.css';

function Header({ isopen, toggleMenu, isAnimating, logo, city }) {
    const buttonRef = useRef(null);
    const menuTextRef = useRef(null);
    const closeTextRef = useRef(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const menuSpan = menuTextRef.current;
        const closeSpan = closeTextRef.current;

        gsap.killTweensOf([menuSpan, closeSpan]);
        gsap.set(menuSpan, { yPercent: 0, visibility: 'visible' });
        gsap.set(closeSpan, { yPercent: 200, visibility: 'visible' });
        setIsReady(true);

        return () => {
            gsap.killTweensOf([menuSpan, closeSpan]);
        };
    }, []);

    useEffect(() => {
        if (!isReady) return;

        gsap.killTweensOf([menuTextRef.current, closeTextRef.current]);

        if (isopen === 'open') {
            gsap.to(menuTextRef.current, {
                yPercent: -200,
                duration: 0.8,
                ease: 'power2.inOut',
            });
            gsap.to(closeTextRef.current, {
                yPercent: 0,
                duration: 0.8,
                ease: 'power2.inOut',
            });
        } else {
            gsap.to(menuTextRef.current, {
                yPercent: 0,
                duration: 0.8,
                ease: 'power2.inOut',
            });
            gsap.to(closeTextRef.current, {
                yPercent: 200,
                duration: 0.8,
                ease: 'power2.inOut',
            });
        }
    }, [isopen, isReady]);

    const handleClick = () => {
        if (!isReady) return;
        toggleMenu();
    };

    const handleLogoClick = () => {
        if (isopen === 'open') {
            toggleMenu();
        }
    };

    return (
        <header className={styles.header}>
            <div className={styles.header_wrapper}>
                <div className={styles.header_logo}>
                    <InvisibleLink href={"/"} lineheight={"0"} transition onClick={handleLogoClick}>
                        <img src={logo.sourceUrl} alt={logo.altText} width="80"></img>
                    </InvisibleLink>
                </div>
                <div className={styles.header_menu}>
                    <button
                        ref={buttonRef}
                        onClick={handleClick}
                        className={`${styles.asideButton} ${!isReady ? styles.buttonHidden : ''}`}
                        disabled={!isReady}
                    >
                        <div className={styles.buttonTextWrapper}>
                            <span ref={menuTextRef} className={styles.buttonText}>
                                menu
                            </span>
                            <span ref={closeTextRef} className={styles.buttonText}>
                                close
                            </span>
                        </div>
                    </button>
                </div>
                <div className={styles.header_time}>
                    <DynamicHour city={city} />
                </div>
            </div>
        </header>
    );
}

export default Header;