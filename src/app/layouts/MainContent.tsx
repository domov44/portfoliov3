'use client';
import { ReactLenis, useLenis } from 'lenis/react'
import Main from '../components/ui/main/Main';

export default function MainContent({ children }) {
    const lenis = useLenis(({ scroll }) => {
        // called every scroll
    })
    return (
        <>
            <ReactLenis root>
                <Main>{children}</Main>
            </ReactLenis>
        </>
    );
}
