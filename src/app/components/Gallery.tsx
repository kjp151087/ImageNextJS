"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';
import Modal from './Modal';

const Gallery: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    // Generate array [1, ..., 200]
    const images = Array.from({ length: 200 }, (_, i) => i + 1);

    return (
        <>
            <div className={styles.galleryGrid}>
                {images.map((id) => (
                    <div
                        key={id}
                        className={styles.card}
                        onClick={() => setSelectedImage(id)}
                    >
                        <div className={styles.imageContainer}>
                            <Image
                                src={`/images/thumb_${id}.jpg`}
                                alt={`Thumbnail ${id}`}
                                fill
                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                                className={styles.thumbnail}
                                quality={50} // Optimizing thumbnail size
                            />
                            <div className={styles.overlay}>
                                <span className={styles.caption}>Image {id}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedImage && (
                <Modal
                    imageNum={selectedImage}
                    onClose={() => setSelectedImage(null)}
                />
            )}
        </>
    );
};

export default Gallery;
