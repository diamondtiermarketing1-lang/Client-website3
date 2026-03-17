lucide.createIcons();

gsap.registerPlugin(ScrollTrigger);

const initAnimations = () => {
    const reveals = document.querySelectorAll('.gs-reveal');

    reveals.forEach((element) => {
        gsap.fromTo(element, 
            { 
                y: 40, 
                opacity: 0 
            },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });
};

const handleForm = () => {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = document.getElementById('email').value;
        const emailRegex = new RegExp('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$');
        
        if(emailRegex.test(emailInput)) {
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerText = 'Sent Successfully';
                btn.classList.replace('bg-brand-cyan', 'bg-green-500');
                btn.classList.replace('hover:bg-cyan-400', 'hover:bg-green-400');
                form.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.classList.replace('bg-green-500', 'bg-brand-cyan');
                    btn.classList.replace('hover:bg-green-400', 'hover:bg-cyan-400');
                }, 3000);
            }, 1000);
        }
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    handleForm();
});
