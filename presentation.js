// Presentation Slider
class PresentationSlider {
    constructor() {
        this.currentIndex = 0;
        this.totalSlides = 10;
        this.slider = document.querySelector('.slider');
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.progress = document.getElementById('progress');
        this.slideCounter = document.getElementById('slideCounter');
        
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.isAnimating = false;
        
        this.init();
    }

    init() {
        this.createProgressDots();
        this.bindEvents();
        this.updateUI();
        this.bindScrollListener();
    }

    createProgressDots() {
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = 'progress-dot';
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(i));
            this.progress.appendChild(dot);
        }
    }

    bindEvents() {
        // Button clicks
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                this.prevSlide();
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
                e.preventDefault();
                this.nextSlide();
            } else if (e.key === 'Home') {
                e.preventDefault();
                this.goToSlide(0);
            } else if (e.key === 'End') {
                e.preventDefault();
                this.goToSlide(this.totalSlides - 1);
            }
        });

        // Touch events
        document.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });

        // Mouse wheel
        let wheelTimeout;
        document.addEventListener('wheel', (e) => {
            clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
                const scrollTop = this.slider.scrollTop;
                const slideHeight = window.innerHeight;
                const newIndex = Math.round(scrollTop / slideHeight);
                
                if (newIndex !== this.currentIndex && newIndex >= 0 && newIndex < this.totalSlides) {
                    this.currentIndex = newIndex;
                    this.updateUI();
                }
            }, 100);
        }, { passive: true });
    }

    bindScrollListener() {
        this.slider.addEventListener('scroll', () => {
            if (this.isAnimating) return;
            
            const scrollTop = this.slider.scrollTop;
            const slideHeight = window.innerHeight;
            const newIndex = Math.round(scrollTop / slideHeight);
            
            if (newIndex !== this.currentIndex && newIndex >= 0 && newIndex < this.totalSlides) {
                this.currentIndex = newIndex;
                this.updateUI();
            }
        }, { passive: true });
    }

    handleSwipe() {
        const threshold = 50;
        const diff = this.touchStartX - this.touchEndX;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
        }
    }

    prevSlide() {
        if (this.isAnimating) return;
        if (this.currentIndex > 0) {
            this.goToSlide(this.currentIndex - 1);
        }
    }

    nextSlide() {
        if (this.isAnimating) return;
        if (this.currentIndex < this.totalSlides - 1) {
            this.goToSlide(this.currentIndex + 1);
        }
    }

    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides || index === this.currentIndex) return;
        
        this.isAnimating = true;
        this.currentIndex = index;
        
        this.slides[index].scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start',
            inline: 'start'
        });
        
        this.updateUI();
        
        setTimeout(() => {
            this.isAnimating = false;
        }, 800);
    }

    updateUI() {
        // Update progress dots
        const dots = this.progress.querySelectorAll('.progress-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });

        // Update slide counter
        const currentNum = String(this.currentIndex + 1).padStart(2, '0');
        const totalNum = String(this.totalSlides).padStart(2, '0');
        this.slideCounter.innerHTML = `<span class="current">${currentNum}</span><span class="separator">/</span><span class="total">${totalNum}</span>`;

        // Update button states
        this.prevBtn.style.opacity = this.currentIndex === 0 ? '0.3' : '1';
        this.nextBtn.style.opacity = this.currentIndex === this.totalSlides - 1 ? '0.3' : '1';
        
        // Update total in counter
        this.slideCounter.querySelector('.total').textContent = totalNum;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new PresentationSlider();
});
