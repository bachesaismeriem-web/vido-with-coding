const scenes = document.querySelectorAll('.scene');
const audio = document.getElementById('mainAudio');
const overlay = document.getElementById('play-overlay');
let currentIdx = 0;

function startReel() {
    // إخفاء طبقة البدء وتشغيل الصوت
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 500);
    audio.play();

    // دورة تبديل المشاهد (كل 6 ثوانٍ)
    setInterval(() => {
        const nextIdx = (currentIdx + 1) % scenes.length;
        
        // تفعيل المشهد التالي أولاً ليظهر فوق الحالي (يمنع السواد)
        scenes[nextIdx].classList.add('active');

        // إزالة "النشاط" عن المشهد القديم بعد بدء الانتقال
        setTimeout(() => {
            scenes[currentIdx].classList.remove('active');
            currentIdx = nextIdx;
        }, 1200); // هذا الوقت يتطابق مع transition في CSS

    }, 6000); 
}

overlay.addEventListener('click', startReel);

// تحسين العرض على الكمبيوتر والجوال
window.addEventListener('resize', () => {
    document.body.style.height = window.innerHeight + 'px';
});