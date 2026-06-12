// ==========================================
// CONFIGURACIÓN DE ELEMENTOS Y SELECTORES
// ==========================================
const playBtn = document.getElementById('playBtn');
const progressBar = document.querySelector('.progress-bar');
const currentTimeStamp = document.querySelector('.time-stamp:first-child');
const totalTimeStamp = document.querySelector('.time-stamp:last-child');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const mainAudio = document.getElementById('mainAudio');

// Estados del reproductor (Definidos al inicio para evitar errores de lectura)
let isPlaying = false;
let isLoopActive = false; 

// ==========================================
// FUNCIÓN PARA DAR FORMATO DE TIEMPO (0:00)
// ==========================================
function formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// ==========================================
// SINCRONIZACIÓN REAL CON EL AUDIO NATIVO
// ==========================================
if (mainAudio) {
    // 1. Al cambiar de canción y cargar metadatos
    mainAudio.addEventListener('loadedmetadata', () => {
        if (totalTimeStamp) {
            totalTimeStamp.innerText = formatTime(mainAudio.duration);
        }
    });

    // 2. Mientras avanza la canción real
    mainAudio.addEventListener('timeupdate', () => {
        if (!mainAudio.duration) return;
        if (currentTimeStamp) {
            currentTimeStamp.innerText = formatTime(mainAudio.currentTime);
        }
        if (progressBar) {
            const progressPercentage = (mainAudio.currentTime / mainAudio.duration) * 100;
            progressBar.style.width = `${progressPercentage}%`;
        }
    });

    // 3. Al terminar la canción
    mainAudio.addEventListener('ended', () => {
        if (isLoopActive) {
            mainAudio.currentTime = 0;
            mainAudio.play().catch(err => console.log("Error al repetir canción:", err));
        } else {
            isPlaying = false;
            if (playBtn) playBtn.innerText = '▶';
        }
    });
}

// ==========================================
// CONTROL DEL BOTÓN PLAY / PAUSE
// ==========================================
if (playBtn) {
    playBtn.addEventListener('click', () => {
        if (!mainAudio || !mainAudio.src || mainAudio.src === "") {
            alert("¡Elige una canción del carrusel primero! 🎵");
            return;
        }

        if (!isPlaying) {
            playBtn.innerText = '⏸';
            isPlaying = true;
            mainAudio.play().catch(error => console.log("Esperando interacción del usuario...")); 
        } else {
            playBtn.innerText = '▶';
            isPlaying = false;
            mainAudio.pause(); 
        }
    });
}

// ==========================================
// BOTÓN RETROCEDER (REINICIAR CANCIÓN)
// ==========================================
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (mainAudio && mainAudio.src) {
            mainAudio.currentTime = 0;
            if (currentTimeStamp) currentTimeStamp.innerText = "0:00";
            if (progressBar) {
                progressBar.style.transition = 'none';
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.transition = 'width 0.2s linear';
                }, 50);
            }
        }
    });
}

// ==========================================
// BOTÓN ADELANTAR (SALTAR AL FINAL)
// ==========================================
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (mainAudio && mainAudio.src && !isNaN(mainAudio.duration)) {
            mainAudio.currentTime = mainAudio.duration - 1; 
        }
    });
}

// ==========================================
// CÓDIGO DEL MENÚ HAMBURGUESA Y CIERRE EXTERNO
// ==========================================
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay'); // Capturamos la nueva capa

if (menuBtn && sidebar && sidebarOverlay) {
    // 1. Abrir o cerrar al tocar el botón de hamburguesa
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        sidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active'); // Muestra/Oculta el fondo difuminado
    });

    // 2. FUNCIÓN CLAVE: Cerrar el menú inmediatamente al tocar el otro lado de la pantalla (el overlay)
    sidebarOverlay.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    });
}
// ==========================================
// CONTROL DE LA VENTANA FLOTANTE (MODAL)
// ==========================================
const loginBtn = document.querySelector('.btn-login'); 
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');

if (loginBtn && loginModal) {
    loginBtn.addEventListener('click', () => {
        loginModal.classList.add('active');
    });
}

if (closeModal && loginModal) {
    closeModal.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });
}

if (loginModal) {
    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
    });
}

// ==========================================
// LÓGICA DE DESPLAZAMIENTO DEL CARRUSEL
// ==========================================
const carousel = document.getElementById('songsCarousel');
const prevCardBtn = document.getElementById('prevCardBtn');
const nextCardBtn = document.getElementById('nextCardBtn');
const scrollAmount = 360; 

if (nextCardBtn && carousel) {
    nextCardBtn.addEventListener('click', () => {
        carousel.scrollLeft += scrollAmount;
    });
}

if (prevCardBtn && carousel) {
    prevCardBtn.addEventListener('click', () => {
        carousel.scrollLeft -= scrollAmount;
    });
}

// ==========================================
// SELECCIÓN DE CANCIONES DE LA BIBLIOTECA
// ==========================================
const playerImg = document.querySelector('.album-cover img');
const playerTitle = document.querySelector('.song-title');
const playerArtist = document.querySelector('.song-artist');
const songCards = document.querySelectorAll('.song-card');

songCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const artist = card.getAttribute('data-artist');
        const imgSrc = card.getAttribute('data-img');
        const audioSrc = card.getAttribute('data-audio'); 

        if (playerTitle) playerTitle.innerText = title;
        if (playerArtist) playerArtist.innerText = artist;
        if (playerImg) playerImg.src = imgSrc; 

        if (audioSrc && mainAudio) {
            mainAudio.src = audioSrc; 
            
            if (currentTimeStamp) currentTimeStamp.innerText = "0:00";
            if (progressBar) progressBar.style.width = '0%';

            mainAudio.play()
                .then(() => {
                    if (playBtn) playBtn.innerText = '⏸';
                    isPlaying = true;
                })
                .catch(err => {
                    console.error("Error al reproducir el archivo. Verifica la ruta: ", err);
                });
        }
    });
});

// ==========================================
// FILTRO DE BÚSQUEDA EN TIEMPO REAL
// ==========================================
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', () => {
        const searchText = searchInput.value.toLowerCase().trim();

        songCards.forEach(card => {
            const title = card.getAttribute('data-title') ? card.getAttribute('data-title').toLowerCase() : '';
            const artist = card.getAttribute('data-artist') ? card.getAttribute('data-artist').toLowerCase() : '';

            if (title.includes(searchText) || artist.includes(searchText)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ==========================================
// REPRODUCCIÓN ALEATORIA (SHUFFLE)
// ==========================================
const shuffleBtn = document.getElementById('shuffleBtn');

if (shuffleBtn) {
    shuffleBtn.addEventListener('click', () => {
        const visibleCards = Array.from(songCards).filter(card => card.style.display !== 'none');

        if (visibleCards.length === 0) return;

        const randomIndex = Math.floor(Math.random() * visibleCards.length);
        const randomCard = visibleCards[randomIndex];

        randomCard.click();

        randomCard.style.boxShadow = '0 0 15px rgba(255, 0, 127, 0.4)';
        setTimeout(() => {
            randomCard.style.boxShadow = 'none';
        }, 600);
    });
}

// ==========================================
// LÓGICA DEL BOTÓN DE BUCLE (LOOP)
// ==========================================
const loopBtn = document.getElementById('loopBtn');

if (loopBtn) {
    loopBtn.addEventListener('click', () => {
        isLoopActive = !isLoopActive; 
        loopBtn.classList.toggle('active', isLoopActive);
    });
}