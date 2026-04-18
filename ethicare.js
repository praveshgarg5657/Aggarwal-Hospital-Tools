// Ethicare Order Form Logic

document.addEventListener('DOMContentLoaded', () => {
    // Current date default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('input-date').value = today;
    
    // Default Items based on the prompt document
    const items = [
        { name: "Buset Plus", composition: "2 mg Buprenorphine + 0.5 mg Naloxone", qty: 100, packing: "10*10" },
        { name: "Buset N lite", composition: "1 mg Buprenorphine + 0.25 mg Naloxone", qty: 100, packing: "10*10" },
        { name: "Acblack N", composition: "2 mg Buprenorphine + 0.5 mg Naloxone", qty: 100, packing: "10*10" },
        { name: "Acblack", composition: "0.4 mg Buprenorphine + 0.1 mg Naloxone", qty: 100, packing: "20*10" }
    ];

    // Expose items to global scope for easy inline DOM callbacks
    window.ethicareItems = items;

    renderFormItems(items);
    updatePreview(items);

    // Event Listeners for direct text inputs
    document.getElementById('input-ref').addEventListener('input', () => updatePreview(items));
    document.getElementById('input-date').addEventListener('input', () => updatePreview(items));
});

function adjustQty(index, amount) {
    const items = window.ethicareItems;
    items[index].qty = Math.max(0, items[index].qty + amount); // Prevent negative quantity
    renderFormItems(items);
    updatePreview(items);
}

function addCustomMedicine() {
    window.ethicareItems.push({
        name: "New Medicine",
        composition: "Composition...",
        qty: 100,
        packing: "10*10",
        isCustom: true
    });
    renderFormItems(window.ethicareItems);
    updatePreview(window.ethicareItems);
}

function renderFormItems(items) {
    const container = document.getElementById('dynamic-items');
    container.innerHTML = '';
    
    items.forEach((item, index) => {
        let headersHTML = `
            <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--brand-teal);">${index + 1}. ${item.name}</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 0.5rem;">${item.composition} (${item.packing})</div>
        `;
        
        if (item.isCustom) {
            headersHTML = `
                <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--brand-teal); display: flex; gap: 0.5rem; align-items: center;">
                   ${index + 1}. <input type="text" class="form-control item-name-input" data-index="${index}" value="${item.name}" style="padding:0.25rem 0.5rem;" placeholder="Medicine Name">
                </div>
                <div style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 0.5rem; display: flex; gap: 0.5rem;">
                   <input type="text" class="form-control item-comp-input" data-index="${index}" value="${item.composition}" style="padding:0.25rem 0.5rem;" placeholder="Composition">
                   <input type="text" class="form-control item-pack-input" data-index="${index}" value="${item.packing}" style="padding:0.25rem 0.5rem; width: 80px;" title="Packing format (e.g. 10*10)" placeholder="Pack">
                </div>
            `;
        }

        const itemHtml = `
            <div class="item-row">
                ${headersHTML}
                
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                    <label class="form-label" style="font-size: 0.75rem; margin: 0; width: 100px;">Quantity (Boxes):</label>
                    <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, -10)">-10</button>
                    <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, -1)">-</button>
                    <input type="number" class="form-control item-qty" data-index="${index}" value="${item.qty}" style="width: 80px; text-align: center; padding: 0.5rem;">
                    <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, 1)">+</button>
                    <button type="button" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; width: 36px;" onclick="adjustQty(${index}, 10)">+10</button>
                </div>
                <div style="font-size: 0.7rem; color: #94a3b8; margin-top: 0.5rem;">
                    * Set quantity to 0 to exclude this medicine from the PO.
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', itemHtml);
    });

    // Add listeners to numeric quantity inputs
    document.querySelectorAll('.item-qty').forEach(input => {
        input.addEventListener('change', (e) => {
            const idx = parseInt(e.target.getAttribute('data-index'));
            window.ethicareItems[idx].qty = Math.max(0, parseInt(e.target.value) || 0);
            renderFormItems(window.ethicareItems); 
            updatePreview(window.ethicareItems);
        });
    });

    // Add listeners to custom string inputs
    const listenStr = (selector, key) => {
        document.querySelectorAll(selector).forEach(input => {
            input.addEventListener('input', (e) => {
                const idx = parseInt(e.target.getAttribute('data-index'));
                window.ethicareItems[idx][key] = e.target.value;
                updatePreview(window.ethicareItems);
            });
        });
    };
    
    listenStr('.item-name-input', 'name');
    listenStr('.item-comp-input', 'composition');
    listenStr('.item-pack-input', 'packing');
}

function updatePreview(items) {
    // 1. Update text variables
    const refVal = document.getElementById('input-ref').value;
    const dateVal = document.getElementById('input-date').value;

    const formattedDate = dateVal ? new Date(dateVal).toLocaleDateString('en-GB') : "________________";

    document.getElementById('preview-ref').innerText = refVal || "________________";
    document.getElementById('preview-date').innerText = formattedDate || "________________";

    // 2. Update table
    const tbody = document.getElementById('preview-tbody');
    tbody.innerHTML = '';

    // Filter items to exclude those with 0 quantity from the letter
    const filteredItems = items.filter(item => item.qty > 0);

    // Add items
    filteredItems.forEach((item, index) => {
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

// PDF Generation via html2pdf library
function downloadPDF() {
    const element = document.getElementById('pdf-wrapper');
    const opt = {
        margin:       0,
        filename:     `Ethicare_Order_${document.getElementById('input-date').value}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
}
