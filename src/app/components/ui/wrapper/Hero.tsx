import React from 'react';

type HeroProps = React.PropsWithChildren<{
    padding?: string;
    spacing?: string;
    maxWidth?: string;
}>;

const Hero = React.forwardRef<HTMLElement, HeroProps>(({ children, padding, spacing, maxWidth }, ref) => (
    <section
        ref={ref}
        style={{
            maxWidth: maxWidth || '',
            display: 'flex',
            overflow: 'hidden',
            position: 'relative',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            minHeight: '100vh',
            width: '100%',
            gap: spacing || '30px',
            padding: padding || '0px 30px',
        }}
    >
        {children}
    </section>
));

export default Hero;
