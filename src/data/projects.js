// src/data/projects.js
export const projects = [
  {
    id: 'weave-design',
    title: 'Weave Design',
    subtitle: 'Structure & rhythm in woven form',
    category: 'Textile Construction',
    year: '2024',
    color: '#2D5A3D',        // accent color per project
    tags: ['Diaper weave', 'Mock leno', "Bird's eye", 'Honeycomb twill', 'Hop sack'],
    description: `An exploration of weave structures using a table-top loom, 
      translating structural patterns like Diaper, Mock Leno, and Bird's Eye 
      into rhythmic fabric surfaces. Each intersection a harmony of control and spontaneity.`,
    specs: {
      loom: 'Table top loom',
      yarn: 'Polyester 3/20',
      epi: 14,
      ppi: 22,
    },
    thumbnail: '/images/weave1.png',
    images: [
      '/images/weave1.png',
      '/images/weave2.png',
      '/images/weave3.png',
      '/images/weave4.png',
      '/images/weave5.png',
      '/images/weave6.png',
      '/images/weave7.png',
      '/images/weave8.png',
      '/images/weave9.png',
    ],
  },
  {
    id: 'vintage-bloom',
    title: 'Vintage Bloom',
    subtitle: 'Botanical nostalgia in pastel',
    category: 'Surface Print Design',
    year: '2024',
    color: '#6B1A1A',
    tags: ['Hand-drawn motifs', 'Repeat pattern', 'Coordinates', 'Floral'],
    description: `A soft, romantic floral collection inspired by vintage botanical 
      prints. Hand-drawn rose motifs developed into master prints, coordinates, 
      and jaal patterns -suitable for home décor and feminine fashion.`,
    thumbnail: '/images/vintage1.png',
    images: [
      '/images/vintage1.png',
      '/images/vintage2.png',
      '/images/vintage3.png',
    ],
  },
  {
    id: 'petal-peel',
    title: 'Petal & Peel',
    subtitle: 'A colorful harmony of florals and fruits',
    category: 'Surface Print Design',
    year: '2024',
    color: '#B8860B',
    tags: ['Buta & Buti', 'Jaal', 'Borders', 'SS 2024–25'],
    description: `Inspired by the Spring/Summer 2024-25 trend "Petal & Peel" -
      a playful bouquet of floral and citrus prints. Features traditional Indian 
      layouts -Buta, Buti, Jaal -reinterpreted with a contemporary freshness.`,
    thumbnail: '/images/petal1.png',
    images: [
      '/images/petal1.png',
      '/images/petal2.png',
      '/images/petal3.png',
    ],
  },
  {
    id: 'the-vedas',
    title: 'The Vedas',
    subtitle: 'Ancient symbolism in contemporary textile',
    category: 'Surface Print Design',
    year: '2024',
    color: '#1A0A0A',
    tags: ['Rigveda', 'Samaveda', 'Yajurveda', 'Atharvaveda', 'Sacred geometry'],
    description: `Drawing from the four Vedas -cosmic geometry, rhythmic sound, 
      ritual precision, and organic healing forms -translated into a collection 
      of deeply meaningful surface patterns for home and fashion.`,
    thumbnail: '/images/vedic1.png',
    images: [
      '/images/vedic1.png',
      '/images/vedic%202.png',
      '/images/vedic3.png',
    ],
  },
  {
    id: 'surface-embellishment',
    title: 'Surface Embellishment',
    subtitle: 'Transforming fabric through craft',
    category: 'Embellishment & Dyeing',
    year: '2024',
    color: '#2D5A3D',
    tags: ['Tie & dye', 'Chain stitch', 'Back stitch', 'Shibori', 'Embroidery'],
    description: `Hands-on exploration of surface techniques -shibori-inspired 
      tie-dye creating geometric star patterns, chain and back-stitch embroidery 
      on dyed grounds, culminating in finished garment and cushion applications.`,
    thumbnail: '/images/embro1.png',
    images: [
      '/images/embro1.png',
      '/images/embro2.png',
      '/images/embro3.png',
      '/images/embro4.png',
      '/images/embro5.png',
      '/images/embro6.png',
      '/images/tie and dye1.png',
    ],
  },
];

export const skills = [
  { category: 'Weave & Construction', items: ['Warp/Weft Design', 'Loom Operation', 'Drafting & Denting', 'Structural Analysis'] },
  { category: 'Surface Design', items: ['Repeat Pattern', 'Hand-drawn Motifs', 'Digital Illustration', 'Adobe Illustrator'] },
  { category: 'Embellishment', items: ['Embroidery', 'Tie & Dye', 'Shibori', 'Appliqué'] },
  { category: 'Design Thinking', items: ['Mood Boarding', 'Trend Forecasting', 'Concept Development', 'Colour Theory'] },
];