import { LetterEngine } from './letter-engine.js';

const config = {
    fields: [
        'input-doctor-name',
        'input-qualifications',
        'input-reg-no',
        'input-position',
        'input-category',
        'input-duration',
        'input-effective-date',
        'input-letter-date'
    ],
    onUpdate: (values) => {
        const {
            'input-doctor-name': doctorName,
            'input-category': category,
            'input-duration': duration,
            'input-qualifications': qualifications
        } = values;

        // Custom Toggle Logic
        const durationGroup = document.getElementById('group-duration');
        if (durationGroup) {
            durationGroup.style.display = category === 'Locum' ? 'block' : 'none';
        }

        // Custom Mapping Logic
        const firstName = doctorName ? doctorName.split(' ')[0] : "___________";
        document.getElementById('preview-salutation-name').innerText = firstName;
        
        // Qualification in list
        const qualList = document.getElementById('preview-qualifications-list');
        if (qualList) qualList.innerText = qualifications || "___________";

        // Category Strings
        let subjectCategory = "___________";
        let bodyCategory = "___________";
        
        if (category === 'Locum') {
            subjectCategory = "As Locum";
            bodyCategory = `as Locum for ${duration || "___________"}`;
        } else if (category === 'Permanent') {
            subjectCategory = "on Permanent Basis";
            bodyCategory = "on a Permanent basis";
        }

        document.getElementById('preview-category-subject').innerText = subjectCategory;
        document.getElementById('preview-category-body').innerText = bodyCategory;
    }
};

new LetterEngine('Appointment', config);
