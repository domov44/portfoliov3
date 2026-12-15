'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Title from '../ui/textual/Title';
import Stack from '../ui/wrapper/Stack';
import Section from '../ui/wrapper/Section';
import styles from './ImageTextParallax.module.css';
import Container from '../ui/wrapper/Container';
import Button from '../ui/button/Button';
import Text from '../ui/textual/Text';
import InvisibleLink from '../ui/button/InvisibleLink';

const ImageTextParallax = ({ backgroundImage, heading, button, image, link, text, direction }) => {
    const sectionRef = useRef(null);
    const imageBgRef = useRef(null);

    const bentoDivRef = useRef(null);
    const parentBentoDivRef = useRef(null);
    const parentBentoPosition = { x: 0, y: 0, rotation: 0 };
    const bentoPosition = { x: 0, y: 0, rotation: 0 };

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
    }, []);

    useEffect(() => {
        if (sectionRef.current && imageBgRef.current) {


            gsap.to(imageBgRef.current, {
                y: '10%',
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: `bottom top`,
                    scrub: true,
                },
            });


        }
    }, []);

    useEffect(() => {
        const parentBentoDiv = parentBentoDivRef.current;
        const bentoDiv = bentoDivRef.current;
        const section = sectionRef.current;

        const scrollTween = gsap.to(parentBentoDiv, {
            rotation: -10,
            x: 10,
            y: -200,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                onUpdate: (self) => {
                    parentBentoPosition.x = Number(gsap.getProperty(parentBentoDiv, "x") || 0);
                    parentBentoPosition.y = Number(gsap.getProperty(parentBentoDiv, "y") || 0);
                    parentBentoPosition.rotation = Number(gsap.getProperty(parentBentoDiv, "rotation") || 0);
                },
            },
        });

        const handleMouseMove = (e) => {
            const { width, height, top, left } = bentoDiv.getBoundingClientRect();
            const x = e.clientX - left - width / 2;
            const y = e.clientY - top - height / 2;

            gsap.to(bentoDiv, {
                x: bentoPosition.x + x * 0.1,
                y: bentoPosition.y + y * 0.1,
                rotation: bentoPosition.rotation,
                duration: 0.8,
                ease: "power3.out",
            });
        };

        const handleMouseLeave = () => {
            gsap.to(bentoDiv, {
                x: bentoPosition.x,
                y: bentoPosition.y,
                rotation: bentoPosition.rotation,
                duration: 0.8,
                ease: "power3.out",
            });
        };

        bentoDiv.addEventListener('mousemove', handleMouseMove);
        bentoDiv.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            bentoDiv.removeEventListener('mousemove', handleMouseMove);
            bentoDiv.removeEventListener('mouseleave', handleMouseLeave);
            scrollTween.kill();
        };
    }, []);

    return (

        <section className={styles.section} ref={sectionRef}>
            <div className={styles.scroll_section}>
                <div className={styles.global_wrapper}>
                    <Stack width="100%" justify="center">
                        <Title level={2} className="colored font8vw text_align_center w70vw ln0_8">
                            {heading}
                        </Title>
                    </Stack>
                    <div className={styles.container + ' ' + (direction ? styles.container_row_reverse : styles.container_row)}>
                        <div className={styles.content_wrapper}>
                            <div className="flex directionColumn spacing_sm txt_group" dangerouslySetInnerHTML={{ __html: text }} />
                            {button && (
                                <Button
                                    className={"step-1"}
                                    variant={"primary"}
                                    href={button.url}
                                    target={button.target || undefined}
                                    transition={button.target !== '_blank' && !button.url.startsWith('http')}
                                >
                                    {button.title}
                                </Button>
                            )}
                        </div>
                        <div className={styles.image_wrapper}>
                            <div ref={parentBentoDivRef} className={styles.bentoParentDiv}>
                                <figure ref={bentoDivRef} className={styles.bentoDiv}>
                                    <img src={image.sourceUrl} alt={image.altText} className={styles.image} />
                                    < Stack >
                                        <Text>{link.title}</Text>
                                    </Stack>
                                    {link && (
                                        <InvisibleLink lineheight={"0"} href={link.url} target={link.target || undefined}>{link.title}</InvisibleLink>
                                    )}
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>
                <figure className={styles.image_section}>
                    <img className={styles.image_bg} ref={imageBgRef} src={backgroundImage.sourceUrl} alt={backgroundImage.altText} />
                </figure>
            </div>
        </section>

    );
};

export default ImageTextParallax;