// تحسين تحميل الصور وإضافة lazy loading
document.addEventListener('DOMContentLoaded', function() {
    // إضافة lazy loading للصور
    const images = document.querySelectorAll('.product-image');
    
    // إنشاء Intersection Observer لتحميل الصور عند الحاجة
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                loadImage(img);
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.1
    });

    // مراقبة جميع الصور
    images.forEach(img => {
        img.setAttribute('data-loaded', 'false');
        imageObserver.observe(img);
    });

    // وظيفة تحميل الصورة مع معالجة الأخطاء
    function loadImage(img) {
        const src = img.getAttribute('src');
        if (!src) return;

        // إنشاء صورة جديدة للتحميل المسبق
        const newImg = new Image();
        
        newImg.onload = function() {
            img.setAttribute('data-loaded', 'true');
            img.style.opacity = '1';
            img.classList.add('loaded');
        };
        
        newImg.onerror = function() {
            // في حالة فشل تحميل الصورة، عرض صورة بديلة
            img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xMjUgNzVMMTc1IDEyNUgxMjVWNzVaIiBmaWxsPSIjRDFEOUUwIi8+CjxwYXRoIGQ9Ik0xNzUgNzVMMjI1IDEyNUgxNzVWNzVaIiBmaWxsPSIjRDFEOUUwIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iMTAiIGZpbGw9IiNEMUQ5RTAiLz4KPC9zdmc+';
            img.setAttribute('data-loaded', 'true');
            img.style.opacity = '1';
        };
        
        newImg.src = src;
    }

    // تحسين الأداء العام
    optimizePerformance();
});

// وظيفة تحسين الأداء العام
function optimizePerformance() {
    // تأخير تحميل الخطوط غير الأساسية
    const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
    fontLinks.forEach(link => {
        link.setAttribute('rel', 'preload');
        link.setAttribute('as', 'style');
        link.setAttribute('onload', "this.onload=null;this.rel='stylesheet'");
    });

    // تحسين التمرير السلس
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // إضافة مؤشر تحميل للصور
    addLoadingIndicators();
}

// إضافة مؤشرات التحميل
function addLoadingIndicators() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const img = card.querySelector('.product-image');
        if (img && !img.complete) {
            // إضافة مؤشر تحميل
            const loadingDiv = document.createElement('div');
            loadingDiv.className = 'image-loading';
            loadingDiv.innerHTML = '<div class="loading-spinner"></div>';
            
            img.parentNode.insertBefore(loadingDiv, img);
            
            img.addEventListener('load', () => {
                loadingDiv.remove();
            });
            
            img.addEventListener('error', () => {
                loadingDiv.remove();
            });
        }
    });
}

// تحسين استجابة الأزرار
document.addEventListener('click', function(e) {
    if (e.target.matches('.product-btn, .contact-btn, .btn')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});

// تحسين الأداء على الأجهزة المحمولة
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // يمكن إضافة service worker هنا لاحقاً لتحسين الأداء
    });
}

// معالجة تغيير حجم الشاشة
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // إعادة حساب التخطيط عند تغيير حجم الشاشة
        const images = document.querySelectorAll('.product-image[data-loaded="true"]');
        images.forEach(img => {
            img.style.height = 'auto';
        });
    }, 250);
});

// تحسين الأداء للأجهزة البطيئة
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
    // تقليل عدد الصور المحملة في نفس الوقت للأجهزة البطيئة
    document.documentElement.style.setProperty('--image-transition-duration', '0.1s');
}

// إضافة دعم للمس على الأجهزة المحمولة
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // تحسين استجابة اللمس
    const touchElements = document.querySelectorAll('.product-card, .service-card, .nav-item');
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
        });
        
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 150);
        });
    });
}

