"use client";

import React, { useEffect } from 'react';
import styles from './Modal.module.css';
import Image from 'next/image';

interface ModalProps {
  imageNum: number | null;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ imageNum, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    if (imageNum !== null) {
      document.body.style.overflow = 'hidden'; // Prevent scrolling
      window.addEventListener('keydown', handleKeyDown);
    }
    
    return () => {
      document.body.style.overflow = ''; // Restore scrolling
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [imageNum, onClose]);

  if (imageNum === null) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Using standard img tag nicely handles arbitrary dimensions without layout shift issues if we don't know exact implementation. 
            However, for Next.js consistency, we can use <Image>. 
            Since we don't know the dimensions of 'large' images, standard <img> or <Image> with styles is tricky.
            We'll use standard <img> for the "full size" effect without constraint, or <Image> with 'sizes'.
            Given these are local images, Next.js can determine width/height if we import them... ANYWAY, 
            since there are 200, we can't import them all statically easily.
            So we use path strings: '/images/large_X.jpg'. 
            In this case, next/image requires width/height. We don't have them.
            So we must use <img /> or <Image fill />. <Image fill /> wants a parent with fixed size.
            The Modal styles set max-width/height.
            Best bet: <img /> for the modal to allow natural size up to constraints, or <Image width={1200} height={800} ... /> generic.
            Let's use <img /> for simplicity and correct aspect ratio without complication.
        */}
        <img 
          src={`/images/large_${imageNum}.jpg`} 
          alt={`Full view ${imageNum}`} 
          className={styles.fullImage} 
        />
      </div>
    </div>
  );
};

export default Modal;
