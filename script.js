document.addEventListener('DOMContentLoaded', () => {
    // --- VARIABLES & SELECTORS ---
    const backgroundMusic = document.getElementById('backgroundMusic');
    const startButton = document.getElementById('startButton');
    const envelopeContainer = document.getElementById('envelopeContainer');
    const unfoldButton = document.getElementById('unfoldButton');
    const finalGreetingElement = document.getElementById('finalGreeting');
    const candleFlame = document.getElementById('candleFlame');
    const wishText = document.getElementById('wishText');
    const toStep5Button = document.getElementById('toStep5Button'); // Tombol baru ke step 5

    const messageGreeting = "Happy Birthday,";

    // --- FUNGSI TRANSISI ANTAR STEP ---
    function transitionToStep(stepId) {
        // Sembunyikan semua step
        document.querySelectorAll('.step').forEach(s => {
            s.style.display = 'none';
            s.classList.remove('active');
        });
        
        // Tampilkan step tujuan
        const target = document.getElementById(stepId);
        if (target) {
            target.style.display = 'flex';
            setTimeout(() => target.classList.add('active'), 50);
        }
    }

    // --- EVENT LISTENERS ---

    // 1. Step 1 -> 2 (Mulai & Play Music)
    startButton.addEventListener('click', () => {
        // Coba play musik (browser policy kadang butuh interaksi user dulu)
        backgroundMusic.play().catch(error => console.log("Audio play deferred or blocked", error));
        transitionToStep('step2');
    });

    // 2. Step 2 -> 3 (Buka Amplop)
    envelopeContainer.addEventListener('click', () => {
        envelopeContainer.classList.add('open');
        
        // Tunggu animasi amplop terbuka, baru pindah ke surat
        setTimeout(() => {
            transitionToStep('step3');
            // Efek surat muncul perlahan
            setTimeout(() => {
                const letterContainer = document.getElementById('letterContainer');
                if(letterContainer) letterContainer.classList.add('show');
            }, 200);
        }, 800);
    });

    // 3. Step 3 -> 4 (Buka Celebration)
    unfoldButton.addEventListener('click', () => {
        transitionToStep('step4');
        startCelebration();
    });

    // 4. TIUP LILIN (Logic Updated + Auto Scroll)
    candleFlame.addEventListener('click', () => {
        // Matikan api
        candleFlame.style.display = 'none';
        
        // Ganti teks
        wishText.innerHTML = "Yeay! Semoga semua harapanmu terkabul ✨";
        wishText.style.color = "#fff";
        
        // Ledakan confetti tambahan
        createConfetti(50);

        // Tampilkan tombol ke Step 5 setelah jeda 1 detik
        setTimeout(() => {
            if(toStep5Button) {
                toStep5Button.style.display = 'block';
                
                // Animasi fade in tombol
                requestAnimationFrame(() => {
                    toStep5Button.style.opacity = '1';
                });

                // --- LOGIKA AUTO SCROLL DI SINI ---
                const card = document.querySelector('.celebration-card');
                if (card) {
                    // Scroll container kartu ke paling bawah dengan mulus
                    card.scrollTo({
                        top: card.scrollHeight,
                        behavior: 'smooth'
                    });
                }
            }
        }, 1000);
    });

    // 5. Step 4 -> 5 (Pesan Terakhir)
    if(toStep5Button) {
        toStep5Button.addEventListener('click', () => {
            transitionToStep('step5');
        });
    }

    // --- FUNGSI ANIMASI ---

    function startCelebration() {
        // Efek Mengetik "Happy Birthday,"
        let i = 0;
        const speed = 100;
        finalGreetingElement.innerHTML = ""; // Reset dulu
        
        function typeWriter() {
            if (i < messageGreeting.length) {
                finalGreetingElement.innerHTML += messageGreeting.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            } else {
                // Hapus cursor border setelah selesai ngetik (opsional style)
                finalGreetingElement.style.borderRight = "none";
            }
        }
        typeWriter();

        // Mulai animasi balon & confetti looping
        setInterval(() => createBalloon(), 1500); // Balon muncul tiap 1.5 detik
        createConfetti(100); // Confetti awal
    }

    // Fungsi Membuat Balon
    function createBalloon() {
        const container = document.querySelector('.balloons-container');
        if (!container) return; // Safety check
        
        const b = document.createElement('div');
        b.className = 'balloon';
        const colors = ['#e94560', '#f0e68c', '#48dbfb', '#ff9f43'];
        b.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        b.style.left = Math.random() * 90 + 'vw'; // Random posisi horizontal
        
        container.appendChild(b);
        
        // Hapus elemen setelah animasi selesai (8 detik) biar gak berat
        setTimeout(() => b.remove(), 8000);
    }

    // Fungsi Membuat Confetti
    function createConfetti(count) {
        const container = document.querySelector('.confetti-cannon-container');
        if (!container) return;

        for (let i = 0; i < count; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
            c.style.left = Math.random() * 100 + 'vw';
            c.style.top = '-10px';
            
            // Random durasi jatuh
            c.style.animationDuration = (Math.random() * 2 + 2) + 's';
            c.style.opacity = Math.random();
            
            container.appendChild(c);
            
            // Hapus setelah selesai
            setTimeout(() => c.remove(), 4000);
        }
    }
});