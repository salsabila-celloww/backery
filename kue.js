document.addEventListener('DOMContentLoaded', () => {
    // Certificate Data Array
    const certificates = [{
            institution: "LE CORDON BLEU",
            title: "CERTIFICATE OF EXCELLENCE",
            subtitle: "HAS BEEN AWARDED TO KRISTINA FOR COMPLETING THE MASTERCLASS IN BENTO CAKES"
        },
        {
            institution: "LONDON PASTRY ACADEMY",
            title: "ADVANCED DIPLOMA",
            subtitle: "AWARDED TO KRISTINA FOR MASTERING HIGH-END DECORATION & TEXTURING"
        },
        {
            institution: "INTERNATIONAL CAKE GUILD",
            title: "MASTER CHEF ACCREDITATION",
            subtitle: "RECOGNIZING OUTSTANDING SKILLS IN MODERN CONFECTIONERY DESIGN"
        },
        {
            institution: "RUSSIAN PASTRY SCHOOL",
            title: "HONORARY DIPLOMA",
            subtitle: "FOR EXCELLENCE IN BENTO CAKE ARTISTRY & WORKSHOP INSTRUCTION"
        }
    ];

    let currentIndex = 0;

    const certDisplay = document.getElementById('certificateDisplay');
    const certInstitution = document.getElementById('certInstitution');
    const certTitle = document.getElementById('certTitle');
    const certSubtitle = document.getElementById('certSubtitle');

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');

    function updateCertificate(index) {
        // Fade out animation
        certDisplay.style.opacity = '0.3';

        setTimeout(() => {
            certInstitution.textContent = certificates[index].institution;
            certTitle.textContent = certificates[index].title;
            certSubtitle.textContent = certificates[index].subtitle;

            // Update dots state
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === index);
            });

            // Fade in animation
            certDisplay.style.opacity = '1';
        }, 150);
    }

    // Arrow Controls
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? certificates.length - 1 : currentIndex - 1;
        updateCertificate(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === certificates.length - 1) ? 0 : currentIndex + 1;
        updateCertificate(currentIndex);
    });

    // Dot Controls
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            currentIndex = idx;
            updateCertificate(currentIndex);
        });
    });
});