import { LetterEngine } from './letter-engine.js';

const config = {
    fields: [
        'input-doctor-name',
        'input-qualifications',
        'input-position',
        'input-interview-date',
        'input-joining-date',
        'input-locum'
    ],
    onUpdate: (values) => {
        const {
            'input-position': position,
            'input-locum': locum
        } = values;

        // Subject utilizes the exact position selected
        const subjectPosition = document.getElementById('preview-subject-position');
        if (subjectPosition) subjectPosition.innerText = position || "___________";
        
        const locumEl = document.getElementById('preview-locum');
        if (locumEl) locumEl.innerText = locum || "";
    }
};

new LetterEngine('Joining', config);
