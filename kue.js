document.addEventListener('DOMContentLoaded', () => {
    const mentors = {
        kristina: {
            name: 'Kristina',
            image: 'kue.jpeg',
            imageAlt: 'Kreasi kue berry karya Kristina',
            bio: 'Kenalan dengan Kristina, koki kue kami dengan pengalaman lebih dari 5 tahun. Ia terus memperdalam keahliannya melalui berbagai kursus pastry, termasuk kualifikasi dari institusi ternama Le Cordon Bleu.',
            certificates: [
                {
                    institution: 'LE CORDON BLEU',
                    title: 'SERTIFIKAT KEUNGGULAN',
                    subtitle: 'DIBERIKAN KEPADA KRISTINA ATAS KEBERHASILANNYA MENYELESAIKAN MASTERCLASS BENTO CAKE'
                },
                {
                    institution: 'LONDON PASTRY ACADEMY',
                    title: 'DIPLOMA LANJUTAN',
                    subtitle: 'PENGHARGAAN UNTUK KRISTINA ATAS PENGUASAAN DEKORASI & TEKSTUR KRIM MODERN'
                },
                {
                    institution: 'INTERNATIONAL CAKE GUILD',
                    title: 'AKREDITASI MASTER CHEF',
                    subtitle: 'PENGAKUAN KETERAMPILAN UNGGUL DALAM DESAIN KONFEKSI KONTEMPORER'
                },
                {
                    institution: 'RUSSIAN PASTRY SCHOOL',
                    title: 'DIPLOMA KEHORMATAN',
                    subtitle: 'ATAS DEDIKASI DALAM SENI BENTO CAKE DAN BIMBINGAN PELATIHAN'
                }
            ]
        },
        milana: {
            name: 'Milana',
            image: 'liana.jpeg',
            imageAlt: 'Milana di studio pembuatan kue',
            bio: 'Milana berfokus pada perpaduan rasa klasik Eropa Timur dan estetika bento cake minimalis. Ia membantu peserta menguasai keseimbangan sponge, isian buah segar, dan sapuan palet warna lembut.',
            certificates: [
                {
                    institution: 'LONDON CAKE ATELIER',
                    title: 'SERTIFIKAT SENI DEKORASI',
                    subtitle: 'DIBERIKAN KEPADA MILANA ATAS KEAHLIAN KOMPOSISI WARNA & PALETTE KNIFE'
                },
                {
                    institution: 'EUROPEAN PATISSERIE GUILD',
                    title: 'SPESIALIS BENTO CAKE',
                    subtitle: 'PENGAKUAN DALAM FORMULASI SPONGE RINGAN DAN ISIAN BUAH MUSIMAN'
                },
                {
                    institution: 'RUSSIAN PASTRY SCHOOL',
                    title: 'MENTOR TERBAIK',
                    subtitle: 'DIANUGERAHKAN ATAS METODE PENGAJARAN PRAKTIS UNTUK PESERTA PEMULA'
                }
            ]
        }
    };

    let activeMentorKey = 'kristina';
    let currentCertIndex = 0;

    const mentorButtons = document.querySelectorAll('.mentor-thumb-card');
    const mentorDetail = document.getElementById('mentorDetail');
    const mentorImage = document.getElementById('mentorImage');
    const mentorName = document.getElementById('mentorName');
    const mentorBio = document.getElementById('mentorBio');

    const certDisplay = document.getElementById('certificateDisplay');
    const certInstitution = document.getElementById('certInstitution');
    const certTitle = document.getElementById('certTitle');
    const certSubtitle = document.getElementById('certSubtitle');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('dotsContainer');

    function renderDots(total, activeIdx) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < total; i += 1) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = i === activeIdx ? 'dot active' : 'dot';
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-selected', String(i === activeIdx));
            dot.setAttribute('aria-label', `Sertifikat ${i + 1}`);
            dot.addEventListener('click', () => {
                currentCertIndex = i;
                updateCertificate(currentCertIndex);
            });
            dotsContainer.appendChild(dot);
        }
    }

    function updateCertificate(index, immediate = false) {
        const list = mentors[activeMentorKey].certificates;
        const item = list[index];

        const applyContent = () => {
            certInstitution.textContent = item.institution;
            certTitle.textContent = item.title;
            certSubtitle.textContent = item.subtitle;
            renderDots(list.length, index);
            certDisplay.classList.remove('is-switching');
        };

        if (immediate) {
            applyContent();
            return;
        }

        certDisplay.classList.add('is-switching');
        window.setTimeout(applyContent, 150);
    }

    function selectMentor(key) {
        if (!mentors[key] || key === activeMentorKey) return;
        activeMentorKey = key;
        currentCertIndex = 0;

        mentorButtons.forEach((btn) => {
            const selected = btn.dataset.mentor === key;
            btn.classList.toggle('is-active', selected);
            btn.setAttribute('aria-selected', String(selected));
        });

        mentorDetail.classList.add('is-switching');
        window.setTimeout(() => {
            const data = mentors[key];
            mentorImage.src = data.image;
            mentorImage.alt = data.imageAlt;
            mentorName.textContent = data.name;
            mentorBio.textContent = data.bio;
            mentorDetail.classList.remove('is-switching');
            updateCertificate(0, true);
        }, 150);
    }

    mentorButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            selectMentor(btn.dataset.mentor);
        });
    });

    prevBtn.addEventListener('click', () => {
        const total = mentors[activeMentorKey].certificates.length;
        currentCertIndex = currentCertIndex === 0 ? total - 1 : currentCertIndex - 1;
        updateCertificate(currentCertIndex);
    });

    nextBtn.addEventListener('click', () => {
        const total = mentors[activeMentorKey].certificates.length;
        currentCertIndex = currentCertIndex === total - 1 ? 0 : currentCertIndex + 1;
        updateCertificate(currentCertIndex);
    });

    // Modal handling for register & contact actions
    const modal = document.getElementById('actionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalEyebrow = document.getElementById('modalEyebrow');
    const mentorSelectField = document.getElementById('mentorSelectField');
    const preferredMentor = document.getElementById('preferredMentor');
    const messageField = document.getElementById('messageField');
    const submitModalBtn = document.getElementById('submitModalBtn');
    const modalForm = document.getElementById('modalForm');
    const modalFeedback = document.getElementById('modalFeedback');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');
    const visitorNameInput = document.getElementById('visitorName');

    let lastFocusedElement = null;

    function openModal(mode) {
        lastFocusedElement = document.activeElement;
        const isRegister = mode === 'register';

        modalEyebrow.textContent = isRegister ? 'Pendaftaran Kelas' : 'Informasi & Jadwal';
        modalTitle.textContent = isRegister ? 'Daftar Masterclass' : 'Hubungi Kami';
        mentorSelectField.hidden = !isRegister;
        messageField.hidden = isRegister;
        submitModalBtn.textContent = isRegister ? 'Kirim Pendaftaran' : 'Kirim Pesan';

        if (isRegister) {
            preferredMentor.value = mentors[activeMentorKey].name;
        }

        modalFeedback.hidden = true;
        modalFeedback.textContent = '';
        modal.hidden = false;
        modal.setAttribute('aria-hidden', 'false');
        visitorNameInput.focus();
    }

    function closeModal() {
        modal.hidden = true;
        modal.setAttribute('aria-hidden', 'true');
        modalForm.reset();
        modalFeedback.hidden = true;
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            openModal(trigger.dataset.openModal);
        });
    });

    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });

    modalForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = visitorNameInput.value.trim();
        const isRegister = !mentorSelectField.hidden;

        modalFeedback.textContent = isRegister
            ? `Terima kasih, ${name}. Permintaan pendaftaran dengan mentor ${preferredMentor.value} telah dicatat.`
            : `Terima kasih, ${name}. Pesan Anda telah diterima dan tim kami akan segera membalas.`;
        modalFeedback.hidden = false;
    });

    renderDots(mentors[activeMentorKey].certificates.length, currentCertIndex);
});
