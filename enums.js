module.exports = {
    CHECKLIST_KEY: '7ddf754f-d193-4cc9-b351-99906754a03b',

    // COL-XR divides the archaea, bacteria and viruses into many kingdoms, so the domain (or root) taxon is used for these.
    KINGDOMS: [
        {name: 'Unknown', key: 'S'}, // incertae sedis
        {name: 'Animalia', key: 'N'},
        {name: 'Archaea', key: 'CRLT8'}, // Domain
        {name: 'Bacteria', key: 'CRRY6'}, // Domain
        {name: 'Chromista', key: 'C'},
        {name: 'Fungi', key: 'F'},
        {name: 'Plantae', key: 'P'},
        {name: 'Protozoa', key: 'Z'},
        {name: 'Virus', key: 'L2TCC'} // Viruses, unranked
    ],
    SELECTED_TAXONOMIC_GROUPS: [
        {name: 'mammals', key: '6224G'},
        {name: 'birds', key: 'V2'},
        {name: 'bonyfish', key: ['8VR36', '8VSMX']}, // Actinopterygii, Sarcopterygii (which excludes Tetrapoda in COL-XR)
        {name: 'amphibians', key: 'PH'},
        {name: 'insects', key: 'H6'},
        {name: 'reptiles', key: 'RP'},
        {name: 'molluscs', key: 'M2L'},
        {name: 'arachnids', key: 'CCQKT'},
        {name: 'floweringplants', key: ['MG', 'L2L']}, // Magnoliopsida, Liliopsida
        {name: 'gymnosperms', key: ['C7ZVJ', 'BT', 'CGVH9']}, // Pinopsida (includes Gnetales), Ginkgoopsida, Cycadopsida
        {name: 'ferns', key: 'GV'}, // Polypodiopsida (includes Equisetales, Marattiales, Psilotales)
        {name: 'mosses', key: 'BJ5TM'},
        {name: 'sacfungi', key: 'SM'},
        {name: 'basidiomycota', key: 'BM'}]
};
