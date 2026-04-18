/**
 * Vendor configurations for Aggarwal Hospital Order Forms
 */
export const VENDORS = {
    ethicare: {
        id: 'ethicare',
        name: 'Ethicare Pharmaceuticals Pvt. Ltd.',
        address: '307 GIDC, POR Distt. Vadodar (391243)',
        undertakingAddress: '307 GIDC, Por, Distt. Vadodara (391243), Gujarat',
        defaultItems: [
            { name: "Buset Plus", composition: "2 mg Buprenorphine + 0.5 mg Naloxone", qty: 100, packing: "10*10" },
            { name: "Buset N lite", composition: "1 mg Buprenorphine + 0.25 mg Naloxone", qty: 100, packing: "10*10" },
            { name: "Acblack N", composition: "2 mg Buprenorphine + 0.5 mg Naloxone", qty: 100, packing: "10*10" },
            { name: "Acblack", composition: "0.4 mg Buprenorphine + 0.1 mg Naloxone", qty: 100, packing: "20*10" }
        ]
    },
    vega: {
        id: 'vega',
        name: 'Vega Biotech Pvt. Ltd.',
        address: '23, Sahajanand Industrial Estate, Mujmahuda, Vadodara (390020)',
        undertakingAddress: '23, Sahajanand Industrial Estate, Mujmahuda, Vadodara (390020)',
        defaultItems: [
            { name: "Vegnok N", composition: "2 mg Buprenorphine + 0.5 mg Naloxone", qty: 100, packing: "10*10" },
            { name: "Vegnok LS", composition: "0.4 mg Buprenorphine + 0.1 mg Naloxone", qty: 100, packing: "10*10" },
            { name: "Veganok N", composition: "2 mg Buprenorphine + 0.5 mg Naloxone", qty: 100, packing: "10*10" },
            { name: "Veganok LS", composition: "0.4 mg Buprenorphine + 0.1 mg Naloxone", qty: 100, packing: "10*10" }
        ]
    },
    mindwave: {
        id: 'mindwave',
        name: 'Mindwave Healthcare Pvt. Ltd.',
        address: 'A-37 Mangol Puri Industrial Area, Phase-2, New Delhi',
        undertakingAddress: 'A-37 Mangol Puri Industrial Area, Phase-2, New Delhi',
        defaultItems: [
            { name: "Mindwave N", composition: "2 mg Buprenorphine + 0.5 mg Naloxone", qty: 100, packing: "10*10" },
            { name: "Mindwave LS", composition: "0.4 mg Buprenorphine + 0.1 mg Naloxone", qty: 100, packing: "10*10" }
        ]
    }
};
