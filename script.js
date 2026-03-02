document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menú Móvil
    const mobileMenu = document.getElementById('mobile-menu');
    const navContent = document.getElementById('nav-content');
    const navLinks = document.querySelectorAll('.nav-menu li a');

    if (mobileMenu && navContent) {
        // Abrir/Cerrar al tocar el botón
        mobileMenu.addEventListener('click', (e) => {
            // e.stopPropagation() evita que el clic "suba" al documento
            // y dispare el cierre automático inmediatamente
            e.stopPropagation(); 
            navContent.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });

        // CERRAR AL HACER CLIC FUERA DEL MENÚ
        document.addEventListener('click', (e) => {
            // Si el menú está abierto y el clic NO fue dentro del menú ni en el botón
            if (navContent.classList.contains('active')) {
                if (!navContent.contains(e.target) && !mobileMenu.contains(e.target)) {
                    navContent.classList.remove('active');
                    mobileMenu.classList.remove('open');
                }
            }
        });
    }

    // Cerrar menú al tocar un enlace (Mejora la navegación)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navContent.classList.remove('active');
            mobileMenu.classList.remove('open');
        });
    });

    // 2. Lógica de Acordeones Suaves
    // 2. Lógica de Acordeones Suaves con Autodesplazamiento
    const details = document.querySelectorAll('.acordeon');
    
    details.forEach((targetDetail) => {
        const summary = targetDetail.querySelector('summary');
        
        summary.addEventListener('click', (e) => {
            // Caso: El acordeón se va a CERRAR
            if (targetDetail.hasAttribute('open')) {
                e.preventDefault();
                targetDetail.classList.add('closing');

                // --- PAUSAR VIDEO SI EL ACORDEÓN SE CIERRA ---
                const video = targetDetail.querySelector('video');
                if (video) {
                    video.pause();
                }
                
                setTimeout(() => {
                    targetDetail.removeAttribute('open');
                    targetDetail.classList.remove('closing');
                }, 500);
            } 
            // Caso: El acordeón se va a ABRIR
            else {
                // Cerramos otros acordeones abiertos para limpieza (Opcional)
                details.forEach(detail => {
                    if (detail !== targetDetail && detail.hasAttribute('open')) {
                        detail.removeAttribute('open');
                        
                        // Pausar videos de los otros acordeones que se cierran
                        const otherVideo = detail.querySelector('video');
                        if (otherVideo) {
                            otherVideo.pause();
                        }
                    }
                });
                // Pequeño delay para esperar que el navegador procese la apertura
                setTimeout(() => {
                    targetDetail.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'start' // Lo alinea a la parte superior de la pantalla
                    });
                }, 100); // 100ms es suficiente para que el scroll sea natural
            }
        });
    });
});