// Centralized Site Configuration & Dynamic Content Layer
// All text, links, media, rates, and contact details are managed dynamically here.

export const siteConfig = {
  brand: {
    name: "LUMIÈRE",
    fullName: "Lumière Studios & Cinema",
    tagline: "Fine Art Wedding & Editorial Photography",
    subtitle: "Studios & Cinema",
    fullSubtitle: "Studios & Fine Art Cinema",
    mission: "Artisanal wedding, reception, pre-wedding, and baby photography. Creating emotional, timeless heirlooms preserved across generations.",
    logoText: "LUMIÈRE",
    logoSubtext: "Studios & Cinema",
    availabilityNotice: "Available for 2025–2026 dates",
    copyright: "© 2025–2026 Lumière Studios LLC. All Rights Reserved.",
    colors: {
      terracotta: '#C86D51',
      terracottaHover: '#B85D43',
      dark: '#1C1917',
      sand: '#FAF8F5'
    }
  },

  contact: {
    whatsappNumber: "+1 (800) 555-0199",
    whatsappRaw: "18005550199",
    email: "hello@lumierestudios.co",
    phone: "+1 (800) 555-0199",
    directLine: "+1 (800) 555-0199",
    hours: "9 AM – 8 PM EST",
    supportTitle: "Instant WhatsApp Support",
    inquiriesTitle: "Studio Inquiries",
    responseTime: "within 4 hours",
    directPerks: [
      "48-Hour Highlight Sneak Peek Gallery",
      "No hidden travel surcharge for major destination hubs",
      "Comprehensive 10-Year Cloud Archive Guarantee"
    ],
    socials: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
      email: "mailto:hello@lumierestudios.co"
    },
    concierge: {
      name: "Lumière Concierge",
      status: "Online",
      replyTime: "Replies in ~15 mins",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      greeting: "Hello! 👋 Are you planning a wedding, pre-wedding romance, or baby shoot? Click below to chat directly with our lead artist on WhatsApp.",
      quickPrompts: [
        {
          label: "💍 Wedding Pricing & Brochure",
          text: "Hi! I need pricing for a full-day wedding in 2025/2026."
        },
        {
          label: "🌅 Pre-Wedding Shoot Availability",
          text: "Hi! I want to check availability for a pre-wedding destination shoot."
        }
      ]
    }
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Films', href: '#films' },
    { label: 'About', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Blog', href: '#blog' }
  ],

  heroSlides: [
    {
      id: 1,
      title: "Timeless Moments, Artfully Captured",
      subtitle: "Artisanal Wedding & Destination Cinematography",
      location: "Lake Como, Italy & Rajasthan, India",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85",
      tags: ["Destination Wedding", "Fine Art", "Vogue Featured"]
    },
    {
      id: 2,
      title: "Where Raw Emotion Meets Cinematic Light",
      subtitle: "Pre-Wedding Romance & Editorial Elegance",
      location: "Cappadocia, Turkey & Udaipur Palace",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=85",
      tags: ["Pre-Wedding", "Golden Hour", "Editorial"]
    },
    {
      id: 3,
      title: "Grand Receptions & Royal Celebrations",
      subtitle: "Spectacular Evenings of Love, Dance & Wonder",
      location: "Taj Lake Palace, Udaipur",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2000&q=85",
      tags: ["Royal Receptions", "Candid Moments", "4K Drone"]
    },
    {
      id: 4,
      title: "Tender Beginnings & Pure Innocence",
      subtitle: "Maternity, Newborn & Warm Family Chronicles",
      location: "Natural Light Studio & Botanical Gardens",
      image: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=2000&q=85",
      tags: ["Baby Shoots", "Maternity", "Gentle Portraits"]
    },
    {
      id: 5,
      title: "Intimate Elopements & Soulful Vows",
      subtitle: "Quiet Whispers in Mountain Serenity",
      location: "Swiss Alps & Scottish Highlands",
      image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=2000&q=85",
      tags: ["Elopement", "Mountains", "Documentary"]
    }
  ],

  services: [
    {
      id: 'weddings',
      category: 'Weddings',
      title: 'Luxury Wedding Stories',
      description: 'Complete multi-day wedding documentation with cinematic lenses, dual photographers, candid capture, and signature editorial color tones.',
      price: 'Starting from $3,200',
      deliverables: [
        'Full Day 10-12 hrs Coverage',
        '600+ Color-Graded High-Res Photos',
        'Handcrafted Fine-Art Leather Album',
        'Drone Aeriel Cinematography',
        'Online Cloud Gallery with 10-yr Backup'
      ],
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      popular: true,
      galleryFilter: 'Weddings'
    },
    {
      id: 'receptions',
      category: 'Reception',
      title: 'Grand Reception Soirées',
      description: 'High-energy dance floors, royal stage entrances, emotional champagne toasts, and dynamic ambient flash lighting.',
      price: 'Starting from $1,800',
      deliverables: [
        '6-8 Hours Evening Coverage',
        '350+ Retouched Masterpieces',
        'Fast 48-Hour Highlight Teaser',
        'Ambient Low-Light Creative Portraits',
        'Same-Night Sneak Peek Drive'
      ],
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      popular: false,
      galleryFilter: 'Receptions'
    },
    {
      id: 'pre-wedding',
      category: 'Pre-Wedding',
      title: 'Pre-Wedding & Love Stories',
      description: 'Styled destination shoots at sunset, romantic beaches, heritage palaces, or intimate coffee shops capturing your unique chemistry.',
      price: 'Starting from $1,400',
      deliverables: [
        '4-6 Hours Creative Session',
        '3 Outfit & Location Changes',
        '80+ Magazine Retouched Photos',
        'Cinematic 90-second Love Film',
        'Save-The-Date Digital Invite Set'
      ],
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      popular: true,
      galleryFilter: 'Pre-Wedding'
    },
    {
      id: 'baby-shoots',
      category: 'Baby Shoots',
      title: 'Newborn & Gentle Baby Shoots',
      description: 'Safety-first newborn studio sessions, cake smash milestones, and organic maternity portraits bathed in soft, natural window light.',
      price: 'Starting from $850',
      deliverables: [
        '2-3 Hours Relaxed Studio Session',
        'Props & Swaddles Provided',
        '45+ Artistically Finished Photos',
        'Mini Keepsake Accordion Album',
        'Full Family Portrait Inclusions'
      ],
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=80',
      popular: false,
      galleryFilter: 'Baby Shoots'
    },
    {
      id: 'editorial',
      category: 'Editorial',
      title: 'Fashion & Bridal Editorial',
      description: 'Couture designer showcases, bridal lookbooks, and high-fashion magazine styling with bespoke creative direction and lighting.',
      price: 'Starting from $2,100',
      deliverables: [
        'Concept Moodboarding & Creative Direction',
        'Full Studio & On-Location Lighting',
        'High-End Beauty Skin Retouching',
        'Commercial Licensing Package',
        'Digital Catalog & Print Tiffs'
      ],
      image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80',
      popular: false,
      galleryFilter: 'Editorial'
    },
    {
      id: 'elopement',
      category: 'Elopement',
      title: 'Intimate Elopements',
      description: 'Just the two of you in breathtaking natural wonders—mountain peaks, coastal cliffs, or secluded forest chapels.',
      price: 'Starting from $2,400',
      deliverables: [
        'Custom Location Scouting & Guide',
        'Up to 8 Hours Intimate Documentation',
        'Vow Ceremony & Adventure Hike',
        '300+ Fine-Art Photos',
        'Express 1-Week Delivery'
      ],
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80',
      popular: false,
      galleryFilter: 'Weddings'
    }
  ],

  gallery: [
    {
      id: 1,
      category: 'Weddings',
      title: 'The Royal Courtyard Vows',
      couple: 'Aria & Kabir',
      location: 'Udaipur, India',
      date: 'Autumn 2025',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
      aspect: 'tall',
      description: 'An ethereal sunset ceremony framed by thousands of marigolds and glowing candlelit palace lanterns.',
      camera: 'Sony A1 • 50mm f/1.2 GM'
    },
    {
      id: 2,
      category: 'Pre-Wedding',
      title: 'Golden Sunset at the Coast',
      couple: 'Elena & Matteo',
      location: 'Amalfi Coast, Italy',
      date: 'Summer 2025',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85',
      aspect: 'wide',
      description: 'Wandering cobblestone cliffs with vintage Vespa rides and warm Mediterranean sea breezes.',
      camera: 'Leica SL2 • 35mm f/1.4'
    },
    {
      id: 3,
      category: 'Receptions',
      title: 'Midnight Sparkler Finale',
      couple: 'Sophie & Liam',
      location: 'Château de Chantilly, France',
      date: 'Spring 2025',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
      aspect: 'standard',
      description: 'An unforgettable grand exit under a glittering archway of celebratory sparklers and champagne laughter.',
      camera: 'Canon R5 • 85mm f/1.2L'
    },
    {
      id: 4,
      category: 'Baby Shoots',
      title: 'Gentle Sunlight Newborn',
      couple: 'Baby Oliver & Parents',
      location: 'Lumière Studio A',
      date: 'Winter 2025',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1600&q=85',
      aspect: 'tall',
      description: 'Pure, organic moments of a two-week-old newborn resting serenely against handcrafted linen and wool.',
      camera: 'Sony A7R V • 50mm Macro'
    },
    {
      id: 5,
      category: 'Weddings',
      title: 'Intimate Greenhouse Vows',
      couple: 'Charlotte & James',
      location: 'Cotswolds, UK',
      date: 'Autumn 2025',
      image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=85',
      aspect: 'standard',
      description: 'Surrounded by rare botanical flora and antique stained glass in a historic Victorian glasshouse.',
      camera: 'Fujifilm GFX 100S • 63mm f/2.8'
    },
    {
      id: 6,
      category: 'Editorial',
      title: 'Couture Veil & Pearls',
      couple: 'Maya Sen',
      location: 'Paris Fashion Week',
      date: 'Fall 2025',
      image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1600&q=85',
      aspect: 'tall',
      description: 'Editorial bridal campaign highlighting intricately hand-embroidered veil textures in architectural shadows.',
      camera: 'Hasselblad X2D 100C • 80mm'
    },
    {
      id: 7,
      category: 'Pre-Wedding',
      title: 'Whispers in Sand Dunes',
      couple: 'Zara & Farhan',
      location: 'Dubai Desert Reserve',
      date: 'Winter 2025',
      image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1600&q=85',
      aspect: 'wide',
      description: 'Dramatic silk drapes fluttering in twilight winds across crimson desert sand dunes.',
      camera: 'Sony A1 • 70-200mm f/2.8 GM II'
    },
    {
      id: 8,
      category: 'Receptions',
      title: 'First Dance Under Starlight',
      couple: 'Natasha & Dev',
      location: 'The Oberoi Rajvilas, Jaipur',
      date: 'Spring 2025',
      image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=85',
      aspect: 'tall',
      description: 'A magical waltz amidst low fog pyrotechnics, crystal chandeliers, and acoustic violin melodies.',
      camera: 'Nikon Z9 • 58mm f/0.95 Noct'
    },
    {
      id: 9,
      category: 'Weddings',
      title: 'Tears of Joy & First Looks',
      couple: 'Hannah & David',
      location: 'Napa Valley, California',
      date: 'Summer 2025',
      image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1600&q=85',
      aspect: 'wide',
      description: 'An unscripted, breathtaking first look beneath centuries-old olive trees overlooking the sunlit vineyards.',
      camera: 'Sony A7 IV • 35mm f/1.4 GM'
    },
    {
      id: 10,
      category: 'Baby Shoots',
      title: 'Maternity Bloom in Lavender',
      couple: 'Serena & Neil',
      location: 'Provence Lavender Fields',
      date: 'Summer 2025',
      image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1600&q=85',
      aspect: 'tall',
      description: 'Golden light cascading over delicate floral lace in full lavender blossom season.',
      camera: 'Canon R5 • 85mm f/1.2'
    },
    {
      id: 11,
      category: 'Editorial',
      title: 'Monochrome Royal Elegance',
      couple: 'Priyanka & Arjun',
      location: 'Palace of Fine Arts',
      date: 'Winter 2025',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1600&q=85',
      aspect: 'wide',
      description: 'Timeless high-contrast black and white study in silhouette, emotion, and architectural geometry.',
      camera: 'Leica M11 Monochrom • 50mm Summilux'
    },
    {
      id: 12,
      category: 'Weddings',
      title: 'Sunset Beachfront Vows',
      couple: 'Chloe & Noah',
      location: 'Bali, Indonesia',
      date: 'Spring 2025',
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=85',
      aspect: 'tall',
      description: 'Barefoot by the Indian Ocean as pink and violet dusk painted the horizon behind their bamboo arbor.',
      camera: 'Sony A1 • 24-70mm f/2.8 GM II'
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
      resolution: '4K Cinema HDR',
      thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      description: 'From an exhilarating Riva wooden boat arrival to poignant vows exchanged under the ancient cypress trees.',
      music: 'Original Cinematic Orchestral Suite',
      featured: true
    },
    {
      id: 'film-2',
      category: 'Pre-Wedding',
      title: 'Chasing the Nordic Auroras',
      couple: 'Tanya & Siddharth',
      location: 'Tromsø, Norway',
      duration: '3:18 min',
      resolution: '4K Ultra HD',
      thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      description: 'Snowmobiling across frozen fjords and dancing under the glowing green ribbons of the Northern Lights.',
      music: 'Atmospheric Indie Acoustic',
      featured: false
    },
    {
      id: 'film-3',
      category: 'Reception',
      title: 'The Maharaja Palace Extravaganza',
      couple: 'Meera & Raghav',
      location: 'Umaid Bhawan Palace, Jodhpur',
      duration: '5:24 min',
      resolution: '4K Cinema HDR',
      thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      description: 'Over 400 guests, live royal dhol players, synchronized fireworks, and an electric first dance.',
      music: 'Royal Fusion & Electronic Beats',
      featured: true
    },
    {
      id: 'film-4',
      category: 'Baby Shower',
      title: 'Waiting for Little Oliver',
      couple: 'Jessica & Marcus',
      location: 'Greenhouse Orangerie, London',
      duration: '2:45 min',
      resolution: '4K Ultra HD',
      thumbnail: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      description: 'Heartwarming letters written by grandparents and friends in a soft sun-drenched floral setting.',
      music: 'Warm Piano & Cello Duet',
      featured: false
    },
    {
      id: 'film-5',
      category: 'Weddings',
      title: 'The High Cliff Santorini Promise',
      couple: 'Alena & Christian',
      location: 'Oia, Santorini, Greece',
      duration: '3:50 min',
      resolution: '4K Cinema HDR',
      thumbnail: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      description: 'White caldera architecture, blue Aegean seas, and heartfelt promises whispered at twilight.',
      music: 'Modern Strings Quartet',
      featured: false
    },
    {
      id: 'film-6',
      category: 'Pre-Wedding',
      title: 'Autumn Love in Kyoto',
      couple: 'Rin & Tyler',
      location: 'Arashiyama & Gion, Japan',
      duration: '3:30 min',
      resolution: '4K Ultra HD',
      thumbnail: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
      description: 'Crimson maple leaves, historic stone bridges, and tranquil tea house reflections.',
      music: 'Koto & Lo-Fi Acoustic Harmony',
      featured: false
    }
  ],

  aboutStats: [
    { value: "10+", label: "Years of Fine Art Craft", suffix: "Yrs" },
    { value: "480+", label: "Weddings & Stories Captured", suffix: "Events" },
    { value: "28", label: "Countries Traveled", suffix: "Global" },
    { value: "99.8%", label: "Client Love & 5-Star Rating", suffix: "★" }
  ],

  about: {
    badge: "The Studio Narrative",
    headlineMain: "We don’t just take photographs.",
    headlineHighlight: "We bottle timeless human emotion.",
    director: {
      name: "Arjun & Valerie Laurent",
      role: "Founder & Creative Director",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
      awardTitle: "Vogue & Harper’s Bazaar",
      awardSubtitle: "Named Top 10 Wedding Artists Worldwide"
    },
    paragraphs: [
      "Founded over a decade ago, Lumière Studios began with a singular obsession: to banish stiff, robotic poses and honor the spontaneous, messy, breathtaking honesty of true connection.",
      "Whether documenting a 400-guest royal palace wedding in Rajasthan, an intimate mountain elopement in the Swiss Alps, or a newborn’s first yawn in our sunlit studio, we work with quiet grace and cinematic intuition."
    ],
    pillars: [
      {
        title: "Documentary & Natural Light",
        description: "No flash blinding your intimate moments unless the midnight dance floor calls for celebration."
      },
      {
        title: "Triple-Redundant Archival",
        description: "Dual SD card recording + encrypted on-site and cloud backups ensure your heirloom memories never vanish."
      }
    ],
    ctaText: "Read Our Full Story & Reserve Dates"
  },

  testimonials: [
    {
      id: 1,
      quote: "Lumière Studios didn't just photograph our wedding; they bottled up the electric energy, the tears in my father's eyes, and the sheer magic of that evening into an heirloom we treasure every single day.",
      author: "Natasha & Kabir Mehta",
      event: "Destination Wedding in Udaipur",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Bride & Groom"
    },
    {
      id: 2,
      quote: "Their team worked like invisible storytellers. None of the stiff, awkward poses—just pure laughter and authentic connection. Looking through our album feels like reliving our wedding in 4K poetry.",
      author: "Elena & Matteo Rossi",
      event: "Villa Vows in Tuscany",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Destination Couple"
    },
    {
      id: 3,
      quote: "From our pre-wedding shoot in Cappadocia to the final reception fireworks, their calm professionalism and artistic eye blew everyone away. Even our guests couldn't stop praising how courteous the crew was.",
      author: "Zara & Farhan Al-Mansoor",
      event: "Royal Celebration in Dubai",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Couple"
    },
    {
      id: 4,
      quote: "The newborn session for our baby girl Maya was so calm and stress-free. The photographer handled our two-week-old with such gentle care. The portraits hanging in our nursery bring us to happy tears.",
      author: "Dr. Ananya & Rohit Sen",
      event: "Newborn & Family Session",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      verified: "Verified Family Client"
    }
  ],

  blogPosts: [
    {
      id: 1,
      title: "10 Timeless Posing Tips for Camera-Shy Couples",
      readTime: "4 min read",
      date: "Feb 2026",
      category: "Guides",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
      excerpt: "How to relax, forget the lenses, and let your natural chemistry shine under soft golden hour light."
    },
    {
      id: 2,
      title: "Why Color Grading is the Soul of Modern Wedding Cinema",
      readTime: "6 min read",
      date: "Jan 2026",
      category: "Behind The Scenes",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      excerpt: "Discover the artisanal color science behind our warm terracotta skin tones and timeless film emulations."
    },
    {
      id: 3,
      title: "Destination Wedding Checklist: Planning from Across Continents",
      readTime: "5 min read",
      date: "Jan 2026",
      category: "Inspiration",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
      excerpt: "Essential gear permits, golden hour scheduling, and luggage logistics for seamless international vows."
    }
  ],

  faqs: [
    {
      question: "How far in advance should we book our wedding date?",
      answer: "Most couples secure our team 8 to 14 months in advance, especially for popular peak autumn and spring wedding weekends. We accept a strictly limited number of 30 weddings per year to give every love story our full artistic dedication."
    },
    {
      question: "Do you travel for destination weddings & pre-weddings?",
      answer: "Yes! Over 60% of our weddings take place across Italy, Greece, France, UAE, Thailand, and scenic destinations worldwide. All travel logistics and equipment carnets are managed seamlessly by our in-house studio coordinator."
    },
    {
      question: "When and how do we receive our photos and films?",
      answer: "You will receive a curated 50-photo 'Sneak Peek' gallery within 48 to 72 hours of your wedding. Your complete high-resolution color-graded gallery and 4K cinema films are delivered within 6 to 8 weeks via a private cloud portal with lifetime archive."
    },
    {
      question: "Can we customize our photography & videography package?",
      answer: "Every love story is unique. We provide bespoke modular collections including extra cinematographer days, drone footage, luxury heirloom Italian leather albums, and vintage 35mm film rolls."
    }
  ],

  footerLocations: [
    {
      id: 'nyc',
      title: "Flagship Studio NYC",
      address: "420 5th Avenue, Suite 18B, New York, NY 10018"
    },
    {
      id: 'destination',
      title: "Destination Studio",
      address: "The Heritage Atrium, Udaipur & Mumbai, India"
    }
  ],

  newsletter: {
    title: "VIP Lookbook",
    description: "Receive our annual printed lookbook, secret destination guides, and prime wedding date release alerts.",
    placeholder: "Enter your email address",
    successMessage: "📩 Subscribed! Look out for our monthly editorial lookbook."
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
