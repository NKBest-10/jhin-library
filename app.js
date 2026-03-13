document.addEventListener('DOMContentLoaded', () => {
    console.log("Jhin's Library is open! ☕");

    const libraryView = document.getElementById('library-view');
    const aiView = document.getElementById('ai-view');
    const mainTitle = document.getElementById('main-title');
    const mainSubtitle = document.getElementById('main-subtitle');
    const heroSection = document.getElementById('hero-section');

    window.openSubject = (subjectId) => {
        if (subjectId === 'ai') {
            libraryView.classList.add('hidden');
            aiView.classList.remove('hidden');
            mainTitle.innerText = "Jhin's AI Brew 🤖";
            mainSubtitle.innerText = "สรุปใจความสำคัญวิชาสายตรง AI เพื่อความสำเร็จของคุณเบส";
            heroSection.style.height = "50vh";
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    window.goHome = () => {
        aiView.classList.add('hidden');
        libraryView.classList.remove('hidden');
        mainTitle.innerText = "Jhin's Library ☕";
        mainSubtitle.innerText = "คาเฟ่ห้องสมุดส่วนตัวของคุณเบส เลือกวิชาที่ต้องการเริ่มติวได้เลยครับ";
        heroSection.style.height = "80vh";
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cards = document.querySelectorAll('.topic-card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const topic = card.querySelector('h2').innerText;
            alert(`กำลังเปิดดูรายละเอียดของ ${topic}... \n(ข้อมูลเนื้อหาแบบเจาะลึกกำลังถูกรวบรวมครับ!)`);
        });
    });
});
