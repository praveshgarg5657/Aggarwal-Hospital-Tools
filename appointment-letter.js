// Appointment Letter Form Logic

document.addEventListener('DOMContentLoaded', () => {
    // Collect all inputs
    const inputs = [
        'input-doctor-name',
        'input-qualifications',
        'input-reg-no',
        'input-position',
        'input-category',
        'input-duration',
        'input-effective-date',
        'input-letter-date'
    ];

    // Initial Render
    updatePreview();

    // Event Listeners for real-time update
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', updatePreview);
        }
    });

    // Handle Category Toggle
    const categorySelect = document.getElementById('input-category');
    categorySelect.addEventListener('change', () => {
        const durationGroup = document.getElementById('group-duration');
        if (categorySelect.value === 'Locum') {
            durationGroup.style.display = 'block';
        } else {
            durationGroup.style.display = 'none';
        }
        updatePreview();
    });
});

function updatePreview() {
    // 1. Get values
    const doctorName = document.getElementById('input-doctor-name').value || "Sumit Puri";
    const qualifications = document.getElementById('input-qualifications').value || "MBBS, MD(Psychiatry)";
    const regNo = document.getElementById('input-reg-no').value || "HN 23049";
    const position = document.getElementById('input-position').value || "Consultant Psychiatrist";
    const category = document.getElementById('input-category').value || "Locum";
    const duration = document.getElementById('input-duration').value || "12th of April 2026";
    const effectiveDate = document.getElementById('input-effective-date').value || "12th April, 2026";
    const letterDate = document.getElementById('input-letter-date').value || "11/04/2026";

    // 2. Derive logic
    const firstName = doctorName ? doctorName.split(' ')[0] : "___________";
    
    // Category text logic
    let subjectCategory = "___________";
    let bodyCategory = "___________";
    
    if (category === 'Locum') {
        subjectCategory = "As Locum";
        bodyCategory = `as Locum for ${duration || "___________"}`;
    } else if (category === 'Permanent') {
        subjectCategory = "on Permanent Basis";
        bodyCategory = "on a Permanent basis";
    }

    // 3. Update Preview Nodes
    document.getElementById('preview-doctor-name').innerText = doctorName || "___________";
    document.getElementById('preview-qualifications').innerText = qualifications || "___________";
    document.getElementById('preview-qualifications-list').innerText = qualifications || "___________";
    document.getElementById('preview-reg-no').innerText = regNo || "___________";
    
    document.getElementById('preview-position-subject').innerText = position || "___________";
    document.getElementById('preview-category-subject').innerText = subjectCategory;
    document.getElementById('preview-letter-date').innerText = letterDate || "__/__/____";
    
    document.getElementById('preview-salutation-name').innerText = firstName;
    
    document.getElementById('preview-position-body').innerText = position || "___________";
    document.getElementById('preview-category-body').innerText = bodyCategory;
    document.getElementById('preview-effective-date').innerText = effectiveDate || "___________";
}

// PDF Generation via html2pdf library
function downloadPDF() {
    const element = document.getElementById('pdf-wrapper');
    const doctorNameValue = document.getElementById('input-doctor-name').value;
    const doctorName = doctorNameValue ? doctorNameValue.replace(/[^a-z0-9]/gi, '_').toLowerCase() : 'appointment';
    const opt = {
        margin: 0,
        filename: `Appointment_Letter_${doctorName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
}
