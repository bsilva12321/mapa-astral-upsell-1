document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. Scroll Animations (Fade In)
    // ---------------------------------------------------------
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-el');
                entry.target.classList.remove('hidden-el');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-on-scroll, .section h2, .fade-in-up');
    fadeElements.forEach(el => {
        el.classList.add('hidden-el');
        scrollObserver.observe(el);
    });

    // ---------------------------------------------------------
    // 2. Parallax Effect for Hero Symbol
    // ---------------------------------------------------------
    const heroSymbol = document.querySelector('.astrology-symbol-decoration');
    if (heroSymbol) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;
            heroSymbol.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    // ---------------------------------------------------------
    // 3. Dynamic Sparkles
    // ---------------------------------------------------------
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');

        // Random position
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;

        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;

        // Random size and delay
        const size = Math.random() * 3 + 1;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        sparkle.style.background = '#fff';
        sparkle.style.position = 'fixed';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.boxShadow = `0 0 ${size * 2}px #fff`
        sparkle.style.opacity = '0';
        sparkle.style.animation = `twinkle-sparkle ${Math.random() * 2 + 1}s linear`;

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 3000);
    }

    // Add CSS for sparkle animation dynamically
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes twinkle-sparkle {
            0% { opacity: 0; transform: scale(0); }
            50% { opacity: 1; transform: scale(1); }
            100% { opacity: 0; transform: scale(0); }
        }
    `;
    document.head.appendChild(styleSheet);

    setInterval(createSparkle, 300);

    // ---------------------------------------------------------
    // 4. Chat Demo Simulation (The "GIF" effect)
    // ---------------------------------------------------------
    const chatBody = document.getElementById('chatDemoBody');
    const chatSection = document.querySelector('.chat-demo-section');
    let chatStarted = false;

    function createMessage(type, text) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', type);
        msgDiv.innerText = text;

        const time = document.createElement('span');
        time.classList.add('message-time');
        const now = new Date();
        time.innerText = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
        msgDiv.appendChild(time);

        return msgDiv;
    }

    function createTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('typing-indicator');
        typingDiv.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        return typingDiv;
    }

    async function runChatSimulation() {
        if (chatStarted) return;
        chatStarted = true;

        const conversation = [
            { role: 'user', text: "O que o meu mapa indica para dezembro?", waitBefore: 500 },
            { role: 'orion', text: "Vejo transformações emocionais fortes e novas oportunidades no financeiro.", waitBefore: 1000, typingTime: 2000 },
            { role: 'user', text: "Isso afeta meus relacionamentos?", waitBefore: 1500 },
            { role: 'orion', text: "Sim — há um alinhamento raro que favorece reconexões e decisões importantes.", waitBefore: 1000, typingTime: 2500 }
        ];

        for (const step of conversation) {
            await new Promise(r => setTimeout(r, step.waitBefore));

            if (step.role === 'user') {
                const msg = createMessage('user', step.text);
                chatBody.appendChild(msg);
                // Trigger flow
                void msg.offsetWidth;
                msg.classList.add('msg-in');
                chatBody.scrollTop = chatBody.scrollHeight;
            } else {
                // Orion: Show typing first
                const typing = createTyping();
                chatBody.appendChild(typing);
                chatBody.scrollTop = chatBody.scrollHeight;

                await new Promise(r => setTimeout(r, step.typingTime));

                typing.remove();
                const msg = createMessage('orion', step.text);
                chatBody.appendChild(msg);
                void msg.offsetWidth;
                msg.classList.add('msg-in');
                chatBody.scrollTop = chatBody.scrollHeight;
            }
        }
    }

    // Trigger chat when section is visible
    if (chatSection) {
        const chatObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runChatSimulation();
                    chatObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        chatObserver.observe(chatSection);
    }
});

// ---------------------------------------------------------
// 5. Downsell Logic (Toggle View)
// ---------------------------------------------------------
function showDownsell(event) {
    if (event) event.preventDefault();

    // Hide original offer
    const original = document.getElementById('original-offer');
    const downsell = document.getElementById('downsell-offer');

    if (original && downsell) {
        original.style.display = 'none';
        downsell.style.display = 'block';

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
