// Joining Letter Form Logic

document.addEventListener('DOMContentLoaded', () => {
    // Collect all inputs
    const inputs = [
        'input-doctor-name',
        'input-qualifications',
        'input-position',
        'input-interview-date',
        'input-joining-date',
        'input-locum'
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
});

function updatePreview() {
    // 1. Get values
    const doctorName = document.getElementById('input-doctor-name').value;
    const qualifications = document.getElementById('input-qualifications').value;
    let position = document.getElementById('input-position').value;
    const interviewDate = document.getElementById('input-interview-date').value;
    const joiningDate = document.getElementById('input-joining-date').value;
    const locumTerms = document.getElementById('input-locum').value;

    // 2. Update Document Nodes
    document.getElementById('preview-doctor-name').innerText = doctorName || "___________";
    document.getElementById('preview-qualifications').innerText = qualifications || "___________";

    // Subject utilizes the exact position selected
    document.getElementById('preview-subject-position').innerText = position || "___________";

    document.getElementById('preview-position').innerText = position || "___________";
    document.getElementById('preview-interview-date').innerText = interviewDate || "___________";
    document.getElementById('preview-joining-date').innerText = joiningDate || "___________";
    document.getElementById('preview-locum').innerText = locumTerms || "";
}

// PDF Generation via html2pdf library
function downloadPDF() {
    const element = document.getElementById('pdf-wrapper');
    const doctorName = document.getElementById('input-doctor-name').value.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const opt = {
        margin: 0,
        filename: `Joining_Letter_${doctorName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
}
