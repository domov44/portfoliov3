import React from 'react';
import Link from 'next/link';
import styles from './InvisibleLink.module.css';
import { useInstantUrlTransition } from '../../../utils/useInstantUrlTransition';

type InvisibleLinkProps = React.PropsWithChildren<{
  href?: string;
  lineheight?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  transition?: boolean;
  target?: React.HTMLAttributeAnchorTarget;
}>;

const InvisibleLink = ({ href, children, lineheight, onClick, transition = false, target }: InvisibleLinkProps) => {
    const handleTransition = useInstantUrlTransition();
    const openInNewTab = target === '_blank';
    const isInternalLink = href?.startsWith('/') && !openInNewTab;
    const effectiveTransition = transition || isInternalLink;
    const Component = href && !openInNewTab ? Link : href ? 'a' : 'button';

    const handleClick = (event) => {
        if (onClick) {
            onClick(event);
        }

        if (href && effectiveTransition) {
            handleTransition(href, event);
        }
    };

    return (
        <Component
            {...(href && { href, target })}
            {...(target === '_blank' && { rel: 'noopener noreferrer' })}
            onClick={handleClick}
            onMouseDown={effectiveTransition ? (event) => event.preventDefault() : undefined}
            className={styles.linkButton}
            style={{ lineHeight: lineheight || 'normal' }}
        >
            {children}
        </Component>
    );
};

export default InvisibleLink;
