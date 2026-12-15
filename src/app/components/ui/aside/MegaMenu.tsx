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
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    if (isopen === "open") {
      setMenuVisible(true);

      gsap.fromTo(
        asideRef.current,
        { y: "-100%" },
        {
          delay: 0.6,
          y: "20px",
          duration: 1,
          ease: "power4.out",
          onComplete: () => setIsAnimating(false),
        }
      );

      gsap.to(overlayRef.current, {
        opacity: 1,
        delay: 0.6,
        duration: 0.6,
        ease: "power4.out",
        visibility: "visible",
      });
    } else {
      gsap.to(asideRef.current, {
        y: "-100%",
        duration: 0.6,
        ease: "power4.in",
        onComplete: () => {
          setMenuVisible(false);
          setIsAnimating(false);
        },
      });

      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.6,
        ease: "power4.in",
        onComplete: () => {
          overlayRef.current.style.visibility = "hidden";
        },
      });
    }
  }, [isopen]);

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
            <nav className={styles.megamenu_nav}>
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

          <nav className={styles.menu_social}>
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