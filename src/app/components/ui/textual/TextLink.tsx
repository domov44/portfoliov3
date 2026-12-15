"use client"
import React from 'react';
import Link from 'next/link';
import { useInstantUrlTransition } from '../../../utils/useInstantUrlTransition';
import styles from './TextLink.module.css';

type TextLinkProps = React.PropsWithChildren<{
  href: string;
  className?: string;
  target?: React.HTMLAttributeAnchorTarget;
  transition?: boolean;
  delay?: number;
}>;

const TextLink = ({ href, children, className, target, transition = false, delay = 5000 }: TextLinkProps) => {
    const handleTransition = useInstantUrlTransition(delay);
    const openInNewTab = target === '_blank';
    const Component = openInNewTab ? 'a' : Link;

    return (
        <Component
            href={href}
            {...(href && { target })}
            {...(target === '_blank' && { rel: 'noopener noreferrer' })}
            className={`${styles.text_link} ${className}`}
            onClick={transition ? (event) => handleTransition(href, event) : undefined}
            onMouseDown={transition ? (event) => event.preventDefault() : undefined}
        >
            {children}
        </Component>
    );
};

export default TextLink;
