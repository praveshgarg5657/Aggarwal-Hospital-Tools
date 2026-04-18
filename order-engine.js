/**
 * Order Engine for Aggarwal Hospital
 * Handles state, rendering, and interactions for Purchase Orders
 */
import { generatePDF, saveToLocal, loadFromLocal } from './utils.js';

export class OrderEngine {
    constructor(vendorConfig) {
        this.vendor = vendorConfig;
        this.items = this.loadInitialState();
        this.init();
    }

    loadInitialState() {
        // Try to load from localStorage first for "Auto-Save" feature
        const saved = loadFromLocal(`order_${this.vendor.id}`);
        if (saved) return saved;
        
        // Default to deep copy of default items
        return JSON.parse(JSON.stringify(this.vendor.defaultItems));
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            // Set default date
            const dateInput = document.getElementById('input-date');
            if (dateInput) {
                dateInput.value = new Date().toISOString().split('T')[0];
                dateInput.addEventListener('input', () => this.updatePreview());
            }

            const refInput = document.getElementById('input-ref');
            if (refInput) {
                refInput.addEventListener('input', () => this.updatePreview());
            }

            this.renderFormItems();
            this.updatePreview();
            
            // Expose global methods for inline HTML calls (backwards compatibility)
            window.adjustQty = (idx, amt) => this.adjustQty(idx, amt);
            window.addCustomMedicine = () => this.addCustomMedicine();
            window.downloadPDF = () => this.downloadPDF();
        });
    }

    adjustQty(index, amount) {
        this.items[index].qty = Math.max(0, (this.items[index].qty || 0) + amount);
        this.saveState();
        this.renderFormItems();
        this.updatePreview();
    }

    addCustomMedicine() {
        this.items.push({
            name: "New Medicine",
            composition: "Composition...",
            qty: 100,
            packing: "10*10",
            isCustom: true
        });
        this.saveState();
        this.renderFormItems();
        this.updatePreview();
    }

    saveState() {
        saveToLocal(`order_${this.vendor.id}`, this.items);
    }

    renderFormItems() {
        const container = document.getElementById('dynamic-items');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.items.forEach((item, index) => {
            const row = document.createElement('div');
            row.className = 'item-row';
            
            let headerHTML = `
                <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--brand-teal);">${index + 1}. ${item.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 0.5rem;">${item.composition} (${item.packing})</div>
            `;
            
            if (item.isCustom) {
                headerHTML = `
                    <div style="font-weight: 600; margin-bottom: 0.5rem; display: flex; gap: 0.5rem;">
                       ${index + 1}. <input type="text" class="form-control item-input" data-idx="${index}" data-key="name" value="${item.name}" placeholder="Name">
                    </div>
                    <div style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem;">
                       <input type="text" class="form-control item-input" data-idx="${index}" data-key="composition" value="${item.composition}" placeholder="Composition">
                       <input type="text" class="form-control item-input" data-idx="${index}" data-key="packing" value="${item.packing}" style="width: 80px;" placeholder="Pack">
                    </div>
                `;
            }

            row.innerHTML = `
                ${headerHTML}
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <label class="form-label" style="font-size: 0.75rem; margin: 0; width: 100px;">Quantity (Boxes):</label>
                    <div style="display: flex; gap: 0.25rem;">
                        <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, -10)">-10</button>
                        <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, -1)">-</button>
                        <input type="number" class="form-control item-qty-input" data-idx="${index}" value="${item.qty}" style="width: 70px; text-align: center; padding: 0.4rem;">
                        <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, 1)">+</button>
                        <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, 10)">+10</button>
                    </div>
                </div>
            `;
            container.appendChild(row);
        });

        // Event listeners for inputs
        container.querySelectorAll('.item-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const { idx, key } = e.target.dataset;
                this.items[idx][key] = e.target.value;
                this.saveState();
                this.updatePreview();
            });
        });

        container.querySelectorAll('.item-qty-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const { idx } = e.target.dataset;
                this.items[idx].qty = Math.max(0, parseInt(e.target.value) || 0);
                this.saveState();
                this.updatePreview();
            });
        });
    }

    updatePreview() {
        const refVal = document.getElementById('input-ref')?.value || "________________";
        const dateVal = document.getElementById('input-date')?.value;
        const formattedDate = dateVal ? new Date(dateVal).toLocaleDateString('en-GB') : "________________";

        // Update basic info
        const previewRef = document.getElementById('preview-ref');
        const previewDate = document.getElementById('preview-date');
        if (previewRef) previewRef.innerText = refVal;
        if (previewDate) previewDate.innerText = formattedDate;

        // Update products table
        const tbody = document.getElementById('preview-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            this.items.filter(item => item.qty > 0).forEach((item, index) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td>${item.composition}</td>
                    <td>${item.qty}</td>
                    <td>${item.packing}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    }

    downloadPDF() {
        const date = document.getElementById('input-date')?.value || 'order';
        generatePDF('pdf-wrapper', `${this.vendor.id.toUpperCase()}_Order_${date}.pdf`);
    }
}
