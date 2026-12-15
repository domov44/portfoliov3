"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import TextLink from "../textual/TextLink";
import Stack from "../wrapper/Stack";
import MegaMenuItem from "./MegaMenuItem";
import styles from "./MegaMenu.module.css";

function MegaMenu({ isopen, toggleMenu, isAnimating, setIsAnimating, menuItems, socialLinks = [] }) {
  const asideRef = useRef(null);
  const overlayRef = useRef(null);
  const timelineRef = useRef(null);
  const navItemsRef = useRef(null);
  const socialItemsRef = useRef(null);
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    if (!asideRef.current || !overlayRef.current) return;

    timelineRef.current?.kill();

    if (isopen === "open") {
      setMenuVisible(true);

      gsap.set(overlayRef.current, { visibility: "visible", opacity: 0 });
      gsap.set(navItemsRef.current?.children || [], { opacity: 0, y: 25 });
      gsap.set(socialItemsRef.current?.children || [], { opacity: 0, y: 25 });

      timelineRef.current = gsap.timeline({
        onComplete: () => setIsAnimating(false),
      })
        .set(asideRef.current, { y: "-100%" })
        .to(overlayRef.current, {
          opacity: 1,
          duration: 0.5,
          ease: "power4.out",
        }, 0)
        .to(asideRef.current, {
          y: "20px",
          duration: 0.8,
          ease: "power4.out",
        }, 0.35)
        .to(navItemsRef.current?.children || [], {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: "power3.out",
        }, 0.75)
        .to(socialItemsRef.current?.children || [], {
          opacity: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: "power3.out",
        }, 0.82);
    } else {
      timelineRef.current = gsap.timeline({
        onComplete: () => {
          setMenuVisible(false);
          gsap.set(overlayRef.current, { visibility: "hidden", opacity: 0 });
          setIsAnimating(false);
        },
      })
        .to(overlayRef.current, {
          opacity: 0,
          duration: 0.35,
          ease: "power4.in",
        }, 0)
        .to(asideRef.current, {
          y: "-100%",
          duration: 0.5,
          ease: "power4.in",
        }, 0);
    }

    return () => {
      timelineRef.current?.kill();
    };
  }, [isopen, setIsAnimating]);

  return (
    <div
      style={{ display: menuVisible ? "block" : "none" }}
      className={styles.menu_root}
    >
      <div
        ref={overlayRef}
        onClick={toggleMenu}
        className={`${styles.aside_overlay} ${
          isopen === "open" ? "visible" : "hidden"
        }`}
      />
      <aside ref={asideRef} className={styles.aside_menu}>
        <div className={styles.aside_content}>
          <div className={styles.megamenu_wrapper}>
            <div className={styles.megamenu_asset}></div>
            <nav ref={navItemsRef} className={styles.megamenu_nav}>
              {menuItems?.map(({ node }) => {
  if (!node?.uri) return null;
  return (
    <MegaMenuItem
      key={node.id}
      href={node.uri}
      transition
      onClick={toggleMenu}
    >
      {node.label ?? "Sans titre"}
    </MegaMenuItem>
  );
})}

            </nav>
          </div>

          <nav ref={socialItemsRef} className={styles.menu_social}>
            {socialLinks.map((link, index) => (
              <div className={styles.menu_social_item} key={`${link.title}-${link.url}-${index}`}>
                <TextLink href={link.url} className="step-2" target={link.target || undefined}>
                  {link.title}
                </TextLink>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}

export default MegaMenu;