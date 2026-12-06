const additionalDirections = [
  {
    id: 'spindle', name: 'Spindle', note: 'Warm lacquer',
    sheetLead: ['cards', 'commands'],
    mix: [44, 32, 77], color: '#b55b37',
    description: 'An oval print sits in a warm lacquer mount. Collection metrics and commands share the space beside it.',
    tuning: {bend:12, zoom:27, response:75, opacity: 79, content: 90, blur: 16, tint: 35, gloss: 58, rim: 67, bevel: 2, lift: 19, radius: 23, buttonRadius: 14, frame: 5, hit: 30, inset: 15, gap: 11, type: 28, weight: 500}
  },
  {
    id: 'relay', name: 'Relay', note: 'Numbered key bank',
    sheetLead: ['commands', 'tabs'],
    mix: [58, 66, 49], color: '#14775f',
    description: 'Numbered command keys sit beside an inset status display. A green lamp marks the selected row.',
    tuning: {bend:9, zoom:4, response:32, opacity: 58, content: 98, blur: 11, tint: 56, gloss: 36, rim: 72, bevel: 3, lift: 13, radius: 11, buttonRadius: 4, frame: 3, hit: 30, inset: 12, gap: 7, type: 25, weight: 650}
  }
];

const aeroGlassDirections = [
  {
    id:'tidal', family:'glass', name:'Tidal', note:'Balanced', mix:[0,50,50], color:'#188fa7',
    sheetLead: ['commands', 'cards'],
    description:'A sea-glass caption and a dock of commands sit beside the reading panel. The cards have a solid backing.',
    tuning:{bend:8, zoom:13, response:48, opacity:48, content:95, blur:18, tint:25, gloss:27, rim:56, bevel:1, lift:18, radius:19, buttonRadius:13, frame:5, hit:36, inset:16, gap:12, type:25, weight:550}
  },
  {
    id:'iris', family:'glass', name:'Iris', note:'Gallery shelf',
    sheetLead: ['commands', 'cards'],
    cabinetLayout:'grid', mix:[0,35,65], color:'#675bdc',
    description:'Solid gallery cards sit beneath a floating glass toolbar. Violet glass marks the selected tab.',
    tuning:{bend:9, zoom:16, response:60, opacity:43, content:100, blur:18, tint:22, gloss:44, rim:78, bevel:1, lift:18, radius:17, buttonRadius:9, frame:2, hit:38, inset:20, gap:16, type:30, weight:800}
  },
  {
    id:'ledger', family:'glass', name:'Ledger', note:'Blue command bar',
    sheetLead: ['table', 'commands'],
    cabinetLayout:'list', mix:[0,75,25], color:'#245b9e',
    description:'A sapphire glass frame surrounds a light, banded register. A luminous caption and lower glass strip enclose the rows.',
    tuning:{bend:5, zoom:4, response:20, opacity:70, content:100, blur:12, tint:30, gloss:56, rim:55, bevel:1, lift:8, radius:8, buttonRadius:5, frame:7, hit:30, inset:12, gap:8, type:24, weight:700}
  }
];
