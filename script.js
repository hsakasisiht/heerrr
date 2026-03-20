document.addEventListener('DOMContentLoaded', () => {
    // Generate dreamy floating background shapes
    const bgContainer = document.getElementById('bgContainer');
    const colors = [
        'rgba(244, 63, 94, 0.15)',  // Rose
        'rgba(167, 139, 250, 0.15)', // Purple
        'rgba(56, 189, 248, 0.15)',  // Sky Blue
        'rgba(236, 72, 153, 0.15)'   // Pink
    ];

    for (let i = 0; i < 6; i++) {
        const shape = document.createElement('div');
        shape.classList.add('floating-shape');
        
        const size = Math.random() * 300 + 150;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 15 + 20;
        const delay = Math.random() * 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        shape.style.width = `${size}px`;
        shape.style.height = `${size}px`;
        shape.style.left = `${posX}%`;
        shape.style.top = `${posY}%`;
        shape.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        shape.style.animationDuration = `${duration}s`;
        shape.style.animationDelay = `${delay}s`;
        
        bgContainer.appendChild(shape);
    }

    // Envelope Screen Logic
    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    const envelopeScreen = document.getElementById('envelopeScreen');
    const mainContent = document.getElementById('mainContent');

    envelopeWrapper.addEventListener('click', () => {
        // Play envelope open animation
        envelopeScreen.classList.add('fadeOut');
        
        setTimeout(() => {
            envelopeScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            // Give it a small delay so display block registers before animating opacity
            setTimeout(() => {
                mainContent.classList.add('appear');
            }, 50);
        }, 800);
    });

    // Slide navigation logic
    const slides = document.querySelectorAll('.slide:not(.success-slide)');
    const progressFill = document.getElementById('progressFill');
    let currentSlideIndex = 0;

    updateProgress();

    // Next buttons logic
    const nextBtns = document.querySelectorAll('.next-btn');
    window.isFinalSlide = false;

    // Prevent manual touch scrolling on mobile for the final slide
    document.addEventListener('touchmove', (e) => {
        if (window.isFinalSlide) {
            e.preventDefault();
        }
    }, { passive: false });

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentSlideIndex < slides.length - 1) {
                const prevSlide = slides[currentSlideIndex];
                prevSlide.classList.remove('active');
                
                // Hide the long letter slide after transition to shrink container height natively
                setTimeout(() => {
                    if (prevSlide.classList.contains('letter-slide')) {
                        prevSlide.style.display = 'none';
                    }
                }, 600);

                currentSlideIndex++;
                slides[currentSlideIndex].classList.add('active');
                updateProgress();

                // Lock scrolling completely on the final interactive slide
                if (currentSlideIndex === slides.length - 1) {
                    document.body.classList.add('lock-scroll');
                    window.isFinalSlide = true;
                }
            }
        });
    });

    function updateProgress() {
        const percentage = ((currentSlideIndex + 1) / slides.length) * 100;
        progressFill.style.width = `${percentage}%`;
    }

    // No Button Interaction (Shake and change text)
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    let noClickCount = 0;
    
    // Trigger on both mobile touches and clicks
    noBtn.addEventListener('click', handleNoBtn);

    function handleNoBtn(e) {
        e.preventDefault();
        
        noClickCount++;
        
        // After 5 clicks, trigger the yes action
        if (noClickCount >= 5) {
            yesBtn.click();
            return;
        }
        
        // Play shake animation (forces CSS animation restart)
        noBtn.classList.remove('shake-anim');
        void noBtn.offsetWidth; 
        noBtn.classList.add('shake-anim');
        
        // Progressive texts to coax her
        const texts = [
            "Still mad? 😢", 
            "Maan jao na please! 😭", 
            "Meri queen, please? 🥺", 
            "Okay fine... Yes! ❤️"
        ];
        
        noBtn.textContent = texts[Math.min(noClickCount - 1, texts.length - 1)];
        
        // At the 4th click, immediately change the button's style 
        // to match the Yes button so she knows she's forced to say Yes on the 5th tap!
        if (noClickCount === 4) {
            noBtn.style.background = 'linear-gradient(135deg, #10b981, #047857)';
            noBtn.style.boxShadow = '0 10px 25px -5px rgba(16, 185, 129, 0.5)';
            noBtn.style.color = 'white';
        }
    }

    // Yes Button Interaction
    const successSlide = document.getElementById('successSlide');
    
    yesBtn.addEventListener('click', () => {
        slides[currentSlideIndex].classList.remove('active');
        document.querySelector('.progress-bar').style.display = 'none';
        
        // Small delay before showing success for dramatic effect
        setTimeout(() => {
            successSlide.classList.add('active');
            createConfetti();
        }, 300);
    });

    // Punishment Submission Logic (Sent to your Email!)
    // IMPORTANT: Put your actual email address below! The first time you try to send a punishment to test it, 
    // you will get an email asking you to "Activate" the form. Click activate, and then all future punishments will go straight to your inbox!
    const YOUR_EMAIL = "shakyaakash1324@gmail.com"; 
    
    const submitPunishmentBtn = document.getElementById('submitPunishmentBtn');
    const punishmentText = document.getElementById('punishmentText');
    const punishmentBox = document.getElementById('punishmentBox');
    const punishmentSuccess = document.getElementById('punishmentSuccess');

    submitPunishmentBtn.addEventListener('click', async () => {
        const text = punishmentText.value.trim();
        if (!text) return;
        
        if (YOUR_EMAIL === "ENTER_YOUR_EMAIL_HERE@gmail.com") {
            alert("Please open script.js and put your real email address at the very bottom!");
            return;
        }

        const originalText = submitPunishmentBtn.textContent;
        submitPunishmentBtn.textContent = 'Sending...';
        
        try {
            // Sends the punishment anonymously to your email using FormSubmit API
            const response = await fetch(`https://formsubmit.co/ajax/${YOUR_EMAIL}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: "New Punishment from Bestie! 💌",
                    Punishment: text
                })
            });
            
            if (response.ok) {
                punishmentBox.style.display = 'none';
                punishmentSuccess.classList.remove('hidden');
                punishmentSuccess.style.display = 'block';
            } else {
                throw new Error('Server error');
            }
        } catch (e) {
            console.log(e);
            submitPunishmentBtn.textContent = 'Error! Try again 😭';
            setTimeout(() => {
                submitPunishmentBtn.textContent = originalText;
            }, 2000);
        }
    });

    // Confetti effect
    function createConfetti() {
        const colors = ['#f43f5e', '#a78bfa', '#38bdf8', '#10b981', '#fcd34d'];
        
        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const size = Math.random() * 8 + 6;
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;
            
            confetti.style.position = 'fixed';
            confetti.style.top = '-20px';
            confetti.style.left = `${left}vw`;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = `fall ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), (duration + delay) * 1000);
        }
        
        if (!document.getElementById('confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes fall {
                    0% { transform: translateY(-20px) rotate(0deg) scale(1); opacity: 1; }
                    50% { transform: translateY(50vh) rotate(360deg) scale(1.2); }
                    100% { transform: translateY(110vh) rotate(720deg) scale(0.8); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
});
