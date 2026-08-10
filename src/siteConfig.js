// Centralized Site Configuration & Dynamic Content Layer
// All text, links, media, rates, and contact details are managed dynamically here.

export const siteConfig = {
  brand: {
    name: "GURPhoto",
    fullName: "GURPhoto & Cinema",
    tagline: "Fine Art Wedding, Reception & Fashion Cinematography",
    subtitle: "Modern Luxury Visual Atelier",
    fullSubtitle: "GURPhoto & Cinema Atelier",
    mission: "Artisanal wedding, reception, pre-wedding, and high-fashion editorial cinematography. Crafting emotionally charged, timeless visual heirlooms preserved across generations.",
    logoText: "GURPhoto",
    logoSubtext: "Cinema & Fine Art",
    availabilityNotice: "Accepting strictly 28 commissions for 2025–2026",
    establishedYear: "2014",
    copyright: "© 2025–2026 GURPhoto & Cinema Atelier. All Rights Reserved.",
    colors: {
      obsidian: '#0b0b0b',
      gold: '#D4AF37',
      champagne: '#F3E5AB',
      brushedGold: '#DFBA73',
      dark: '#121214',
      white: '#FFFFFF'
    }
  },

  contact: {
    whatsappNumber: "+1 (800) 555-0199",
    whatsappRaw: "18005550199",
    email: "concierge@gurphoto.atelier",
    phone: "+1 (800) 555-0199",
    directLine: "+1 (800) 555-0199",
    hours: "10 AM – 7 PM EST (Worldwide Travel)",
    supportTitle: "VIP WhatsApp Concierge",
    inquiriesTitle: "Atelier Commissions & Reservations",
    responseTime: "within 2 hours",
    directPerks: [
      "48-Hour Signature Sneak Peek Editorial Gallery",
      "No hidden travel surcharges for major international wedding hubs",
      "10-Year Encrypted Cloud Archive with Master RAW preservation",
      "Dedicated On-Site Lead Director & Master Lighting Specialist"
    ],
    socials: {
      instagram: "https://instagram.com",
      vimeo: "https://vimeo.com",
      youtube: "https://youtube.com",
      email: "mailto:concierge@gurphoto.atelier"
    },
    concierge: {
      name: "Valerie • Studio Director",
      status: "Available Online",
      replyTime: "Replies in ~10 mins",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      greeting: "Greetings! 👋 Welcome to GURPhoto & Cinema. Are you envisioning a destination wedding, palace reception, pre-wedding romance, or bespoke editorial session? Click below for instant VIP assistance on WhatsApp.",
      quickPrompts: [
        {
          label: "💍 2025/2026 Wedding Brochure & Dates",
          text: "Hi! I would like to inquire about full-day wedding & cinema coverage availability for 2025/2026."
        },
        {
          label: "🌅 Pre-Wedding Destination Shoot",
          text: "Hi! We are planning a pre-wedding love story shoot and would love to review your global destination dates."
        },
        {
          label: "👑 Royal Reception & Cinema Package",
          text: "Hi! I'm interested in reception evening documentation and 4K cinema drone highlights."
        }
      ]
    }
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#gallery' },
    { label: 'Films', href: '#films' },
    { label: 'The Atelier', href: '#about' },
    { label: 'Love Stories', href: '#testimonials' },
    { label: 'Investment', href: '#investment' },
    { label: 'Journal', href: '#blog' }
  ],

  heroSlides: [
    {
      id: 1,
      title: "Timeless Romance, Captured in Light",
      subtitle: "Artisanal Wedding & Destination Cinematography",
      location: "Villa Balbianello • Lake Como, Italy",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=90",
      tags: ["Destination Wedding", "Fine Art", "Vogue Featured"],
      quote: "Where quiet glances turn into eternal poetry."
    },
    {
      id: 2,
      title: "Where Raw Emotion Meets Cinematic Light",
      subtitle: "Pre-Wedding Romance & Haute Couture Elegance",
      location: "Cappadocia, Turkey & Udaipur Royal Palace",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2400&q=90",
      tags: ["Pre-Wedding", "Golden Hour", "Editorial Masterpiece"],
      quote: "Breathtaking landscapes framing unforgettable love."
    },
    {
      id: 3,
      title: "Grand Receptions & Royal Soirées",
      subtitle: "Spectacular Evenings of Love, Dance & Wonder",
      location: "Taj Lake Palace • Rajasthan, India",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2400&q=90",
      tags: ["Royal Receptions", "Candid Energy", "4K Drone Cinema"],
      quote: "Midnight celebrations illuminated by fireworks and laughter."
    },
    {
      id: 4,
      title: "Tender Beginnings & Pure Innocence",
      subtitle: "Maternity, Newborn & Heirloom Family Chronicles",
      location: "Natural Light Studio & Botanical Glasshouse",
      image: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=2400&q=90",
      tags: ["Baby & Maternity", "Natural Light", "Generational Heirloom"],
      quote: "Soft whispers of life's most precious beginnings."
    },
    {
      id: 5,
      title: "Intimate Elopements in Wild Serenity",
      subtitle: "Quiet Whispers in Mountain Majesty",
      location: "Swiss Alps & Scottish Highlands",
      image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=2400&q=90",
      tags: ["Elopement", "Alpine Vows", "Documentary Art"],
      quote: "Two souls against an infinite horizon."
    }
  ],

  services: [
    {
      id: 'weddings',
      category: 'Weddings',
      bentoSpan: 'col-span-12 lg:col-span-8',
      title: 'Haute Couture Wedding Documentation',
      tagline: 'Multi-Day Celebrations & International Destinations',
      description: 'Comprehensive multi-day wedding coverage with dual master photographers, 4K cinema lenses, discreet candid documentation, and signature editorial color grading.',
      price: 'From $4,200',
      priceRaw: 4200,
      highlightBadge: 'Signature Atelier Collection',
      deliverables: [
        'Full Day 10–14 hrs Dual-Master Lead Coverage',
        '800+ Hand-Curated, High-Resolution Master Photos',
        'Handcrafted Italian Leather Master Album (30x40cm)',
        '4K Drone Aerial Cinematography & Lighting Rig',
        'Lifetime Private Cloud Vault with 10-Year Security Guarantee'
      ],
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85',
      popular: true,
      galleryFilter: 'Weddings'
    },
    {
      id: 'pre-wedding',
      category: 'Pre-Wedding',
      bentoSpan: 'col-span-12 lg:col-span-4',
      title: 'Editorial Pre-Wedding Romance',
      tagline: 'Golden Hour & Cinematic Landscapes',
      description: 'Styled destination shoots at sunset, romantic cliffs, historic palaces, or European cobblestone alleys capturing authentic connection.',
      price: 'From $1,800',
      priceRaw: 1800,
      highlightBadge: 'Most Romantic',
      deliverables: [
        '5–6 Hours Golden Hour Creative Session',
        '3 Couture Outfit & Location Transitions',
        '120+ Magazine-Grade Retouched Masterpieces',
        'Cinematic 90-second 4K Teaser Film',
        'Custom Save-The-Date Luxury Digital Suite'
      ],
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
      popular: false,
      galleryFilter: 'Pre-Wedding'
    },
    {
      id: 'receptions',
      category: 'Reception',
      bentoSpan: 'col-span-12 md:col-span-6 lg:col-span-4',
      title: 'Grand Reception & Soirées',
      tagline: 'High-Energy Euphoria & Midnight Elegance',
      description: 'Royal stage entrances, heartfelt champagne toasts, and dynamic ambient low-light flash capture on high-energy dance floors.',
      price: 'From $2,200',
      priceRaw: 2200,
      highlightBadge: 'Dynamic Ambient Flash',
      deliverables: [
        '6–8 Hours Evening & Midnight Coverage',
        '450+ Color-Graded Dynamic Stills',
        'Rapid 48-Hour Sneak Peek Teaser',
        'Low-Light Creative Ambient Portraits',
        'Same-Night Highlight Reel Projection'
      ],
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      popular: false,
      galleryFilter: 'Receptions'
    },
    {
      id: 'editorial',
      category: 'Editorial',
      bentoSpan: 'col-span-12 md:col-span-6 lg:col-span-4',
      title: 'Bridal Couture & Editorial',
      tagline: 'High-Fashion Concept & Lookbooks',
      description: 'Bridal designer showcases, jewelry campaigns, and high-fashion editorial styling with bespoke art direction and architectural shadows.',
      price: 'From $2,600',
      priceRaw: 2600,
      highlightBadge: 'Vogue Style',
      deliverables: [
        'Concept Moodboard & Creative Art Direction',
        'Full Studio & On-Location Lighting Rig',
        'Magazine-Grade Micro-Skin Retouching',
        'Full Commercial & High-Res Print Licensing',
        'Tiff Archival Delivery for Publications'
      ],
      image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=85',
      popular: false,
      galleryFilter: 'Editorial'
    },
    {
      id: 'baby-shoots',
      category: 'Baby Shoots',
      bentoSpan: 'col-span-12 lg:col-span-4',
      title: 'Newborn & Gentle Maternity',
      tagline: 'Pure Light & Generational Love',
      description: 'Calm, safety-first newborn sessions and organic maternity portraits bathed in soft window light and organic linen textures.',
      price: 'From $950',
      priceRaw: 950,
      highlightBadge: 'Natural Light',
      deliverables: [
        '3 Hours Gentle, Unhurried Studio Session',
        'Handcrafted Organic Linen Props & Swaddles',
        '60+ Artistically Finished High-Res Photos',
        'Mini Keepsake Accordion Heirloom Album',
        'Complete Family & Sibling Portrait Inclusions'
      ],
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=85',
      popular: false,
      galleryFilter: 'Baby Shoots'
    }
  ],

  gallery: [
    {
      id: 1,
      category: 'Weddings',
      title: 'The Royal Courtyard Vows',
      couple: 'Aria & Kabir',
      location: 'Udaipur Palace, India',
      date: 'Autumn 2025',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90',
      aspect: 'tall',
      description: 'An ethereal sunset ceremony framed by thousands of marigolds and glowing candlelit palace lanterns overlooking the lake.',
      camera: 'Sony A1 • 50mm f/1.2 GM',
      exif: {
        shutter: '1/1600s',
        aperture: 'f/1.2',
        iso: 'ISO 100',
        lens: 'FE 50mm F1.2 G Master',
        profile: 'Cinematic Gold Pro 400H'
      },
      likes: 342
    },
    {
      id: 2,
      category: 'Pre-Wedding',
      title: 'Golden Sunset at the Amalfi Coast',
      couple: 'Elena & Matteo',
      location: 'Positano, Italy',
      date: 'Summer 2025',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1800&q=90',
      aspect: 'wide',
      description: 'Wandering cobblestone cliffs with vintage wooden boats and warm Mediterranean sea breezes.',
      camera: 'Leica SL2 • 35mm f/1.4 Summilux',
      exif: {
        shutter: '1/2000s',
        aperture: 'f/1.4',
        iso: 'ISO 50',
        lens: 'Leica Summilux-SL 35mm',
        profile: 'Kodak Portra 160 Sim'
      },
      likes: 489
    },
    {
      id: 3,
      category: 'Receptions',
      title: 'Midnight Sparkler Grand Finale',
      couple: 'Sophie & Liam',
      location: 'Château de Chantilly, France',
      date: 'Spring 2025',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=90',
      aspect: 'standard',
      description: 'An unforgettable grand exit under a glittering archway of celebratory sparklers and vintage champagne toasts.',
      camera: 'Canon R5 • 85mm f/1.2L USM',
      exif: {
        shutter: '1/320s',
        aperture: 'f/1.2',
        iso: 'ISO 800',
        lens: 'Canon RF 85mm f/1.2L',
        profile: 'Warm Ambient Film Tone'
      },
      likes: 278
    },
    {
      id: 4,
      category: 'Baby Shoots',
      title: 'Gentle Sunlight Newborn Serenity',
      couple: 'Baby Oliver & Parents',
      location: 'Lumière Natural Light Studio',
      date: 'Winter 2025',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1800&q=90',
      aspect: 'tall',
      description: 'Pure, organic moments of a two-week-old newborn resting serenely in soft handcrafted linen and wool.',
      camera: 'Sony A7R V • 50mm Macro GM',
      exif: {
        shutter: '1/400s',
        aperture: 'f/2.0',
        iso: 'ISO 200',
        lens: 'FE 50mm F2.8 Macro',
        profile: 'Organic Soft Silk'
      },
      likes: 312
    },
    {
      id: 5,
      category: 'Weddings',
      title: 'Intimate Greenhouse Botanical Vows',
      couple: 'Charlotte & James',
      location: 'Cotswolds, United Kingdom',
      date: 'Autumn 2025',
      image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1800&q=90',
      aspect: 'standard',
      description: 'Surrounded by rare botanical flora and antique stained glass in a historic Victorian glasshouse.',
      camera: 'Fujifilm GFX 100S • 63mm f/2.8',
      exif: {
        shutter: '1/800s',
        aperture: 'f/2.8',
        iso: 'ISO 160',
        lens: 'GF 63mm f/2.8 R WR',
        profile: 'Fujichrome Classic Chrome'
      },
      likes: 421
    },
    {
      id: 6,
      category: 'Editorial',
      title: 'Couture Veil & Architectural Shadows',
      couple: 'Maya Sen • Vogue Editorial',
      location: 'Paris Fashion Week',
      date: 'Fall 2025',
      image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1800&q=90',
      aspect: 'tall',
      description: 'Editorial bridal campaign highlighting intricately hand-embroidered veil textures against neoclassical marble pillars.',
      camera: 'Hasselblad X2D 100C • 80mm f/1.9',
      exif: {
        shutter: '1/1250s',
        aperture: 'f/1.9',
        iso: 'ISO 64',
        lens: 'XCD 80mm f/1.9',
        profile: 'Hasselblad Natural Color'
      },
      likes: 615
    },
    {
      id: 7,
      category: 'Pre-Wedding',
      title: 'Whispers Across Desert Dunes',
      couple: 'Zara & Farhan',
      location: 'Dubai Desert Reserve',
      date: 'Winter 2025',
      image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1800&q=90',
      aspect: 'wide',
      description: 'Dramatic silk drapes fluttering in twilight winds across crimson desert sand dunes under the first stars.',
      camera: 'Sony A1 • 70-200mm f/2.8 GM II',
      exif: {
        shutter: '1/1000s',
        aperture: 'f/2.8',
        iso: 'ISO 100',
        lens: 'FE 70-200mm F2.8 GM OSS II',
        profile: 'Warm Sunset Glow LUT'
      },
      likes: 388
    },
    {
      id: 8,
      category: 'Receptions',
      title: 'First Waltz Under Starlight & Fog',
      couple: 'Natasha & Dev',
      location: 'The Oberoi Rajvilas, Jaipur',
      date: 'Spring 2025',
      image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1800&q=90',
      aspect: 'tall',
      description: 'A magical waltz amidst dry ice fog pyrotechnics, crystal chandeliers, and acoustic violin melodies.',
      camera: 'Nikon Z9 • 58mm f/0.95 Noct',
      exif: {
        shutter: '1/500s',
        aperture: 'f/0.95',
        iso: 'ISO 400',
        lens: 'NIKKOR Z 58mm f/0.95 S Noct',
        profile: 'Dreamy Noct Lux'
      },
      likes: 540
    },
    {
      id: 9,
      category: 'Weddings',
      title: 'Tears of Joy & First Look Revelation',
      couple: 'Hannah & David',
      location: 'Napa Valley Olive Groves, CA',
      date: 'Summer 2025',
      image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1800&q=90',
      aspect: 'wide',
      description: 'An unscripted, breathtaking first look beneath centuries-old olive trees overlooking sunlit vineyards.',
      camera: 'Sony A7 IV • 35mm f/1.4 GM',
      exif: {
        shutter: '1/2500s',
        aperture: 'f/1.4',
        iso: 'ISO 100',
        lens: 'FE 35mm F1.4 GM',
        profile: 'Editorial Sunlit Gold'
      },
      likes: 310
    },
    {
      id: 10,
      category: 'Baby Shoots',
      title: 'Maternity Bloom in Provence Lavender',
      couple: 'Serena & Neil',
      location: 'Valensole Lavender Fields, France',
      date: 'Summer 2025',
      image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1800&q=90',
      aspect: 'tall',
      description: 'Golden hour light cascading over delicate floral lace in full lavender blossom season.',
      camera: 'Canon R5 • 85mm f/1.2L',
      exif: {
        shutter: '1/1600s',
        aperture: 'f/1.2',
        iso: 'ISO 100',
        lens: 'Canon RF 85mm f/1.2L',
        profile: 'Pastel Lilac Film'
      },
      likes: 295
    },
    {
      id: 11,
      category: 'Editorial',
      title: 'Monochrome Royal Silhouette',
      couple: 'Priyanka & Arjun',
      location: 'Palace of Fine Arts, SF',
      date: 'Winter 2025',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1800&q=90',
      aspect: 'wide',
      description: 'Timeless high-contrast black and white study in silhouette, emotion, and neoclassical geometry.',
      camera: 'Leica M11 Monochrom • 50mm f/1.4',
      exif: {
        shutter: '1/3200s',
        aperture: 'f/1.4',
        iso: 'ISO 125',
        lens: 'Summilux-M 50mm f/1.4 ASPH',
        profile: 'True Silver Gelatin B&W'
      },
      likes: 512
    },
    {
      id: 12,
      category: 'Weddings',
      title: 'Sunset Beachfront Vows in Bali',
      couple: 'Chloe & Noah',
      location: 'Uluwatu Cliffs, Bali',
      date: 'Spring 2025',
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1800&q=90',
      aspect: 'tall',
      description: 'Barefoot by the Indian Ocean as pink and violet dusk painted the sky behind their floral bamboo altar.',
      camera: 'Sony A1 • 24-70mm f/2.8 GM II',
      exif: {
        shutter: '1/1250s',
        aperture: 'f/2.8',
        iso: 'ISO 100',
        lens: 'FE 24-70mm F2.8 GM II',
        profile: 'Tropical Twilight 3D LUT'
      },
      likes: 460
    }
  ],

  films: [
    {
      id: 'film-1',
      category: 'Weddings',
      title: 'A Symphony of Vows in Lake Como',
      couple: 'Isabella & Rafael',
      location: 'Villa Balbianello, Italy',
      duration: '4:42 min',
      resolution: '4K Cinema HDR • 120fps',
      thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      description: 'From an exhilarating mahogany Riva speedboat arrival to poignant Italian vows exchanged beneath ancient weeping cypresses.',
      music: 'Original Cinematic Orchestral Suite (London Symphony Strings)',
      directorNote: 'Mastered in anamorphic 2.39:1 aspect ratio with ARRI Alexa Mini LF and Cooke Anamorphic/i Full Frame Plus lenses.',
      featured: true
    },
    {
      id: 'film-2',
      category: 'Pre-Wedding',
      title: 'Chasing the Nordic Auroras',
      couple: 'Tanya & Siddharth',
      location: 'Tromsø & Lyngen Alps, Norway',
      duration: '3:18 min',
      resolution: '4K Cinema Ultra HD',
      thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      description: 'Snowmobiling across frozen fjords and dancing under glowing emerald ribbons of the Northern Lights.',
      music: 'Atmospheric Indie Acoustic & Cello',
      directorNote: 'Shot in sub-zero alpine conditions utilizing Sony FX6 dual native ISO 12,800 low-light cinema sensor.',
      featured: false
    },
    {
      id: 'film-3',
      category: 'Reception',
      title: 'The Maharaja Palace Extravaganza',
      couple: 'Meera & Raghav',
      location: 'Umaid Bhawan Palace, Jodhpur',
      duration: '5:24 min',
      resolution: '4K Cinema HDR Dolby Vision',
      thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      description: 'Over 500 global guests, live royal dhol master drummers, synchronized midnight fireworks, and an electric first dance.',
      music: 'Royal Fusion & Electronic Orchestral Symphony',
      directorNote: 'Four-camera synchronized production with Ronin 4D gimbal and heavy-lift cinema drone.',
      featured: true
    },
    {
      id: 'film-4',
      category: 'Baby Shower',
      title: 'Waiting for Little Oliver',
      couple: 'Jessica & Marcus',
      location: 'Historic Glasshouse Orangerie, London',
      duration: '2:45 min',
      resolution: '4K Cinema Ultra HD',
      thumbnail: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1600&q=85',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      description: 'Heartwarming letters written by grandparents and dearest friends in a soft, sun-drenched floral garden setting.',
      music: 'Warm Piano & Acoustic Fingerstyle Duet',
      directorNote: 'Captured exclusively in pure natural window light with Leica Summicron-C cinema primes.',
      featured: false
    },
    {
      id: 'film-5',
      category: 'Weddings',
      title: 'The Caldera Cliffside Promise',
      couple: 'Alena & Christian',
      location: 'Oia Cliffs • Santorini, Greece',
      duration: '3:50 min',
      resolution: '4K Cinema HDR',
      thumbnail: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=85',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      description: 'White whitewashed architecture, azure Aegean seas, and heartfelt promises whispered at sunset twilight.',
      music: 'Modern Strings & Ethereal Vocals',
      directorNote: 'Warm golden hour chromatic grade custom tailored to Greek limestone reflections.',
      featured: false
    },
    {
      id: 'film-6',
      category: 'Pre-Wedding',
      title: 'Autumn Melody in Ancient Kyoto',
      couple: 'Rin & Tyler',
      location: 'Arashiyama Bamboo & Gion, Japan',
      duration: '3:30 min',
      resolution: '4K Cinema Ultra HD',
      thumbnail: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1600&q=85',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
      description: 'Crimson Japanese maple leaves, historic stone bridges, and tranquil tea house reflections.',
      music: 'Koto & Modern Lo-Fi Orchestral Harmony',
      directorNote: 'Shot on vintage anamorphic glass to create oval bokeh and gentle organic lens flaring.',
      featured: false
    }
  ],

  aboutStats: [
    { value: "11+", label: "Years of Fine Art Mastery", suffix: "Yrs" },
    { value: "520+", label: "Celebrations & Love Stories", suffix: "Stories" },
    { value: "32", label: "Countries & Continents Traveled", suffix: "Nations" },
    { value: "100%", label: "5-Star Editorial Acclaim", suffix: "★" }
  ],

  about: {
    badge: "The Atelier & Philosophy",
    headlineMain: "We do not simply record events.",
    headlineHighlight: "We bottle fleeting human emotion into eternal art.",
    director: {
      name: "Valerie & Arjun Laurent",
      role: "Founders & Master Cinematographers",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
      awardTitle: "Vogue & Harper’s Bazaar",
      awardSubtitle: "Ranked Among the Top 10 Wedding Artists Worldwide",
      quote: "A great photograph does not demand your attention; it quietly steals your breath and returns you to a heartbeat you thought was gone forever."
    },
    paragraphs: [
      "Founded over a decade ago with studios in New York, Paris, and Rajasthan, GURPhoto & Cinema was born from an uncompromising passion: to reject stiff, robotic posing in favor of raw, honest, breathtaking human intimacy.",
      "Whether documenting a 600-guest royal palace wedding in Udaipur, an intimate cliffside elopement in Santorini, or an editorial fashion campaign during Paris Fashion Week, our team moves with invisible grace, quiet intuition, and cinematic finesse."
    ],
    pillars: [
      {
        title: "Discreet Documentary Intuition",
        description: "No intrusive camera rigs or aggressive staging. We honor the organic flow of your day so you can remain deeply present in every embrace."
      },
      {
        title: "Fine Art Color Chemistry",
        description: "Every frame undergoes bespoke color science calibration—producing luminous, organic skin tones and velvety black shadows reminiscent of analog 35mm film stock."
      },
      {
        title: "Triple-Redundant Master Archival",
        description: "Simultaneous dual-card recording plus on-site mirrored SSDs and enterprise cloud encryption guarantee your priceless heirlooms endure forever."
      }
    ],
    gearShowcase: [
      { name: "ARRI Alexa Mini LF", role: "Primary 4K Cinema Camera" },
      { name: "Leica M11 & SL2", role: "Discreet Rangefinder Stills" },
      { name: "Hasselblad X2D 100C", role: "100MP Medium Format Portraits" },
      { name: "Cooke Anamorphic /i", role: "Signature Hollywood Bokeh Lenses" }
    ],
    ctaText: "Explore Our Full Archive & Reserve Dates"
  },

  testimonials: [
    {
      id: 1,
      quote: "GURPhoto didn't just photograph our wedding; they bottled up the electric energy, the tears in my father's eyes, and the sheer magic of that evening into an heirloom our families will treasure for generations.",
      author: "Natasha & Kabir Mehta",
      event: "Palace Wedding • Udaipur, India",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Couple • Vogue Featured",
      audioPreviewSnippet: "Preview Bride Audio Note"
    },
    {
      id: 2,
      quote: "Their team moved through our Tuscany wedding like invisible poets. Zero awkward posing—just pure laughter, stolen kisses, and authentic joy. Watching our cinema film feels like viewing a Hollywood masterpiece.",
      author: "Elena & Matteo Rossi",
      event: "Villa Vows • Florence, Italy",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Couple • Harper's Bazaar",
      audioPreviewSnippet: "Preview Groom Audio Note"
    },
    {
      id: 3,
      quote: "From our sunrise pre-wedding session in Cappadocia to the final midnight fireworks in Dubai, their artistic vision and warm, calming presence made us feel completely relaxed in front of the lens.",
      author: "Zara & Farhan Al-Mansoor",
      event: "Destination Celebration • Dubai & Turkey",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Couple • Elle Wedding",
      audioPreviewSnippet: "Preview Client Audio Note"
    },
    {
      id: 4,
      quote: "The newborn session for our daughter was so tranquil and gentle. The master portraits now hanging in our home bring tears of joy to every single guest who enters our living room.",
      author: "Dr. Ananya & Rohit Sen",
      event: "Heirloom Newborn & Family Session",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Family Client",
      audioPreviewSnippet: "Preview Mother Audio Note"
    }
  ],

  investmentCalculator: {
    title: "Interactive Investment & Package Concierge",
    subtitle: "Customize your bespoke coverage and calculate an estimated studio investment with instant VIP WhatsApp confirmation.",
    basePackages: [
      { id: 'wedding-full', name: 'Haute Couture Wedding (Full Day 12h)', basePrice: 4200, category: 'Weddings' },
      { id: 'wedding-intimate', name: 'Intimate Wedding / Elopement (6h)', basePrice: 2800, category: 'Weddings' },
      { id: 'pre-wedding', name: 'Pre-Wedding Destination Shoot (5h)', basePrice: 1800, category: 'Pre-Wedding' },
      { id: 'reception', name: 'Grand Reception & Soirée (7h)', basePrice: 2200, category: 'Receptions' },
      { id: 'editorial', name: 'Fashion & Bridal Editorial (6h)', basePrice: 2600, category: 'Editorial' },
      { id: 'baby-maternity', name: 'Newborn & Gentle Maternity (3h)', basePrice: 950, category: 'Baby Shoots' }
    ],
    destinations: [
      { id: 'local', name: 'New York / Tri-State Area', surcharge: 0 },
      { id: 'europe', name: 'Lake Como / Paris / Amalfi / Santorini', surcharge: 800 },
      { id: 'asia', name: 'Udaipur / Mumbai / Bali / Kyoto', surcharge: 950 },
      { id: 'other', name: 'Other International Destination', surcharge: 1100 }
    ],
    addons: [
      { id: 'cinema-film', name: '4K Cinema Teaser & 15-min Feature Film', price: 1400 },
      { id: 'drone', name: 'Licensed Dual-Operator 4K Drone Aerials', price: 600 },
      { id: 'leather-album', name: 'Handcrafted 30x40cm Italian Leather Album', price: 900 },
      { id: 'analog-film', name: 'Vintage 35mm & 120 Medium Format Film Rolls', price: 650 },
      { id: 'express-sneak', name: '24-Hour Express 100-Photo Sneak Peek Drive', price: 450 }
    ]
  },

  blogPosts: [
    {
      id: 1,
      title: "10 Timeless Posing Secrets for Camera-Shy Couples",
      readTime: "4 min read",
      date: "Feb 2026",
      category: "Mastery & Guides",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80",
      excerpt: "How to let go of self-consciousness, forget the presence of lenses, and let natural intimacy breathe under soft golden light."
    },
    {
      id: 2,
      title: "Why Color Science is the True Soul of Modern Wedding Cinema",
      readTime: "6 min read",
      date: "Jan 2026",
      category: "Behind The Scenes",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
      excerpt: "Discover the artisanal color calibration behind our luminous skin tones, warm champagne highlights, and velvety black shadows."
    },
    {
      id: 3,
      title: "Destination Wedding Logistics: Planning Seamless International Vows",
      readTime: "5 min read",
      date: "Jan 2026",
      category: "Destination Atelier",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80",
      excerpt: "Essential gear permits, sunset timing charts, and luggage logistics for flawless celebrations across Europe and Asia."
    }
  ],

  faqs: [
    {
      question: "How far in advance should we secure our wedding date?",
      answer: "Most couples reserve their date 8 to 14 months in advance, particularly for peak spring and autumn destination dates. We strictly limit our calendar to 28 commissions per year to ensure each couple receives our full artistic devotion."
    },
    {
      question: "Do you travel internationally for destination weddings & love stories?",
      answer: "Yes. Over 65% of our commissions take place across Lake Como, Paris, the Amalfi Coast, Santorini, Dubai, Rajasthan, Bali, and Japan. All flight and customs logistics are coordinated directly by our in-house studio travel manager."
    },
    {
      question: "When and how do we receive our completed galleries and films?",
      answer: "You will receive a curated 60+ photo 'Signature Sneak Peek' gallery within 48 to 72 hours of your celebration. Your complete high-resolution color-graded master gallery and 4K cinema films are delivered within 6 to 8 weeks via a secure private cloud vault with a 10-year backup guarantee."
    },
    {
      question: "Can we customize our photography and cinematography collection?",
      answer: "Absolutely. Every love story is distinct. We offer modular collections that can include extra cinematography days, licensed drone footage, fine art Italian leather albums, and vintage analog 35mm film rolls."
    },
    {
      question: "How do we officially reserve our date?",
      answer: "Following an initial consultation via video or WhatsApp, a 30% retainer along with an electronic agreement formally secures your exclusive date on our calendar."
    }
  ],

  footerLocations: [
    {
      id: 'nyc',
      city: "New York",
      title: "Flagship Atelier NYC",
      address: "420 5th Avenue, Suite 18B, New York, NY 10018",
      timeZone: "America/New_York"
    },
    {
      id: 'paris',
      city: "Paris",
      title: "European Studio",
      address: "28 Place Vendôme, 75001 Paris, France",
      timeZone: "Europe/Paris"
    },
    {
      id: 'destination',
      city: "Udaipur / Mumbai",
      title: "Heritage Atelier",
      address: "The Heritage Atrium, Lake Pichola, Udaipur, India",
      timeZone: "Asia/Kolkata"
    }
  ],

  newsletter: {
    title: "VIP Lookbook & Date Release",
    description: "Receive our annual printed lookbook, private destination guides, and advance notification of new calendar openings.",
    placeholder: "Enter your email for private lookbook...",
    successMessage: "✨ Welcome to the GURPhoto Inner Circle. Your VIP Lookbook has been dispatched."
  }
};

// Aliases and Named Exports for direct component consumption
export const brand = siteConfig.brand;
export const contact = siteConfig.contact;
export const navLinks = siteConfig.navLinks;
export const heroSlides = siteConfig.heroSlides;
export const services = siteConfig.services;
export const gallery = siteConfig.gallery;
export const films = siteConfig.films;
export const aboutStats = siteConfig.aboutStats;
export const about = siteConfig.about;
export const testimonials = siteConfig.testimonials;
export const investmentCalculator = siteConfig.investmentCalculator;
export const blogPosts = siteConfig.blogPosts;
export const faqs = siteConfig.faqs;
export const footerLocations = siteConfig.footerLocations;
export const newsletter = siteConfig.newsletter;

// Backwards compatibility aliases
export const HERO_SLIDES = siteConfig.heroSlides;
export const SERVICES = siteConfig.services;
export const GALLERY_ITEMS = siteConfig.gallery;
export const FILMS = siteConfig.films;
export const TESTIMONIALS = siteConfig.testimonials;
export const STUDIO_STATS = siteConfig.aboutStats;
export const BLOG_POSTS = siteConfig.blogPosts;
export const FAQS = siteConfig.faqs;

export default siteConfig;
