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

    const isInternalLink = href?.startsWith('/') && target !== '_blank';
    const effectiveTransition = transition || isInternalLink;

    return (
        <Component
            href={href}
            {...(href && { target })}
            {...(target === '_blank' && { rel: 'noopener noreferrer' })}
            className={`${styles.text_link} ${className}`}
            onClick={effectiveTransition ? (event) => handleTransition(href, event) : undefined}
            onMouseDown={effectiveTransition ? (event) => event.preventDefault() : undefined}
        >
            {children}
        </Component>
    );
};

export default TextLink;
