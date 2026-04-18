/**
 * Letter Engine for Aggarwal Hospital
 * Handles state, rendering, and interactions for Appointment and Joining Letters
 */
import { generatePDF, saveToLocal, loadFromLocal } from './utils.js';

export class LetterEngine {
    constructor(type, config) {
        this.type = type;
        this.config = config; // { fields: [], onUpdate: fn }
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            // Load saved state if any
            this.loadState();

            // Set up listeners for all named inputs
            this.config.fields.forEach(fieldId => {
                const el = document.getElementById(fieldId);
                if (el) {
                    el.addEventListener('input', () => {
                        this.saveState();
                        this.updatePreview();
                    });
                }
            });

            // Initial Update
            this.updatePreview();

            // Expose global methods
            window.downloadPDF = () => this.downloadPDF();
        });
    }

    saveState() {
        const data = {};
        this.config.fields.forEach(id => {
            const el = document.getElementById(id);
            if (el) data[id] = el.value;
        });
        saveToLocal(`letter_${this.type}`, data);
    }

    loadState() {
        const saved = loadFromLocal(`letter_${this.type}`);
        if (saved) {
            Object.keys(saved).forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = saved[id];
            });
        }
    }

    updatePreview() {
        const values = {};
        this.config.fields.forEach(id => {
            const el = document.getElementById(id);
            values[id] = el ? el.value : "";
        });

        // Basic direct mappings (if preview id exists matching input id but with 'preview-' prefix)
        this.config.fields.forEach(id => {
            const previewId = id.replace('input-', 'preview-');
            const previewEl = document.getElementById(previewId);
            if (previewEl) {
                previewEl.innerText = values[id] || this.getPlaceholder(id);
            }
        });

        // Run custom logic
        if (this.config.onUpdate) {
            this.config.onUpdate(values);
        }
    }

    getPlaceholder(id) {
        if (id.includes('name')) return "___________";
        if (id.includes('date')) return "__/__/____";
        return "___________";
    }

    downloadPDF() {
        const nameEl = document.getElementById('input-doctor-name');
        const fileNameBase = nameEl?.value ? nameEl.value.replace(/[^a-z0-9]/gi, '_').toLowerCase() : 'letter';
        generatePDF('pdf-wrapper', `${this.type}_Letter_${fileNameBase}.pdf`);
    }
}
