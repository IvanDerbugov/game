export function initCustomCursor() {
    if (window.innerWidth <= 768) {
        return;
    }

    const cursor = document.querySelector('.custom-cursor');
    
    if (!cursor) {
        return;
    }

    const mouseX = 25;
    const mouseY = 13;

    let rafId = null;
    let lastX = 0;
    let lastY = 0;
    
    document.addEventListener('mousemove', (e) => {
        if (rafId === null) {
            rafId = requestAnimationFrame(() => {
                cursor.style.left = `${lastX - mouseX}px`;
                cursor.style.top = `${lastY - mouseY}px`;
                cursor.style.opacity = '1';
                rafId = null;
            });
        }
        lastX = e.clientX;
        lastY = e.clientY;
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });

    window.addEventListener('blur', () => {
        cursor.style.opacity = '0';
    });

    window.addEventListener('focus', () => {
        cursor.style.opacity = '1';
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustomCursor);
} else {
    initCustomCursor();
}