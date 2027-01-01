"use client";
import { useRef, useState } from 'react';
import styles from './SingleVideoSection.module.css';

function SingleVideoSection({ video }: { video: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlayback = () => {
        const player = videoRef.current;
        if (!player) return;

        if (player.paused) {
            player.play().catch((error) => {
                console.error('Unable to play work video:', error);
            });
        } else {
            player.pause();
        }
    };

    return (
        <section className={styles.section}>
            <div
                className={styles.player}
                role="button"
                tabIndex={0}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                aria-pressed={isPlaying}
                onClick={togglePlayback}
                onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        togglePlayback();
                    }
                }}
            >
                <video
                    className={styles.video}
                    ref={videoRef}
                    src={video}
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                />
                {!isPlaying && (
                    <div className={styles.pauseOverlay} aria-hidden="true">
                        <span className={styles.playIcon}>
                            <svg viewBox="0 0 24 24" focusable="false">
                                <path d="M8 5.5v13l10-6.5z" />
                            </svg>
                        </span>
                    </div>
                )}
            </div>
        </section>
    );
}

export default SingleVideoSection;