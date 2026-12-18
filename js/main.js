/* =========================================================
   EKATHA FARMS — Interactive Functionality
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Cinematic Opening Logo Splash
  const introSplash = document.getElementById('introSplash');
  const skipIntroBtn = document.getElementById('skipIntroBtn');
  let introDismissed = false;
  let introObserversStarted = false;

  const startPageAnimations = () => {
    if (introObserversStarted) return;
    introObserversStarted = true;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const duration = 1400;
        const startTime = performance.now();

        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(eased * target);
          el.textContent = value.toLocaleString('en-IN');
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target.toLocaleString('en-IN');
          }
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach((c) => counterObserver.observe(c));
  };

  const dismissIntro = () => {
    if (introDismissed) return;
    introDismissed = true;
    document.body.classList.remove('intro-active');
    if (introSplash) {
      introSplash.classList.add('is-leaving');
      setTimeout(() => {
        introSplash.remove();
      }, 780);
    }
    startPageAnimations();
  };

  if (introSplash) {
    document.body.classList.add('intro-active');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const autoDelay = prefersReduced ? 900 : 2550;
    const introTimer = setTimeout(dismissIntro, autoDelay);

    if (skipIntroBtn) {
      skipIntroBtn.addEventListener('click', () => {
        clearTimeout(introTimer);
        dismissIntro();
      });
    }
  } else {
    startPageAnimations();
  }

  // 1. Dynamic Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Sticky Header Shadow, Scroll Spy & Mobile Menu
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll('a')) : [];
  const fabConnect = document.querySelector('.fab-connect');

  const updateScrollState = () => {
    const y = window.scrollY;
    if (y > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    if (fabConnect) {
      fabConnect.classList.toggle('is-hidden-top', y < 340);
    }
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });

  if (mobileToggle && navLinks) {
    const closeMobileMenu = () => {
      navLinks.classList.remove('mobile-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = navLinks.classList.toggle('mobile-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    navAnchors.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    navLinks.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('mobile-open') && !header.contains(e.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080) closeMobileMenu();
    });
  }

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navAnchors.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  document.querySelectorAll('main section[id]').forEach((sec) => spyObserver.observe(sec));

  // 3. Interactive Kerala Clusters Explorer
  const clusterData = {
    wayanad: {
      title: 'Wayanad Highlands Hub',
      badge: 'Foundation HQ • Reg. WYD',
      desc: 'Our flagship cluster across Sulthan Bathery, Mananthavady, and Kalpetta—home to multi-tier spice estates, aromatic Gandhakasala rice valleys, and solar-powered grading hubs under Ekatha Foundation.',
      growers: '540+',
      hubs: '8 Hubs',
      acres: '1,650 Acres',
      crops: 'Karimunda Black Pepper, Golden Turmeric, Shade-Grown Coffee, Nendran Bananas & Gandhakasala Rice'
    },
    idukki: {
      title: 'Idukki Spice Canopy Cluster',
      badge: 'High-Range Spices',
      desc: 'High-altitude grower groups in Kattappana and Kumily practicing rainfed canopy cultivation of bold aromatic green cardamom, black pepper, and native forest honey.',
      growers: '260+',
      hubs: '4 Hubs',
      acres: '820 Acres',
      crops: '8mm Bold Green Cardamom, Highland Pepper, Cloves & Raw Forest Honey'
    },
    palakkad: {
      title: 'Palakkad Valley & Paddy Cluster',
      badge: 'Food Bowl Collective',
      desc: 'Smallholder collectives across Chittur and Attappady cultivating traditional red matta rice, millets, vegetables, and fresh Nendran bananas with bio-compost nutrition.',
      growers: '210+',
      hubs: '3 Hubs',
      acres: '680 Acres',
      crops: 'Palakkadan Matta Rice, Nendran Bananas, Fresh Vegetables & Millets'
    },
    thrissur: {
      title: 'Thrissur Homestead & Coconut Hub',
      badge: 'Value-Addition Unit',
      desc: 'Women-led Self Help Groups and homestead farmers turning mature Kerala coconuts, jackfruit, and bananas into cold-pressed virgin coconut oil and natural preserves.',
      growers: '140+',
      hubs: '2 Hubs',
      acres: '390 Acres',
      crops: 'Cold-Pressed Virgin Coconut Oil, Nutmeg, Jackfruit Value-Added Packs'
    },
    kozhikode: {
      title: 'Kozhikode Malabar Coast Cluster',
      badge: 'Coastal & Foothill Link',
      desc: 'Bridging Malabar foothill spice farms with coastal processing and domestic dispatch corridors for fast farm-to-table fulfillment across Kerala.',
      growers: '100+',
      hubs: '1 Hub',
      acres: '260 Acres',
      crops: 'Malabar Coconuts, Ginger, Banana Chips & Spice Blends'
    }
  };

  const clusterBtns = document.querySelectorAll('.cluster-btn');
  const mapNodes = document.querySelectorAll('.map-node');

  const selectCluster = (key) => {
    const info = clusterData[key];
    if (!info) return;

    clusterBtns.forEach((b) => b.classList.toggle('active', b.dataset.cluster === key));
    mapNodes.forEach((n) => n.classList.toggle('active', n.dataset.cluster === key));

    document.getElementById('clusterTitle').textContent = info.title;
    document.getElementById('clusterBadge').textContent = info.badge;
    document.getElementById('clusterDesc').textContent = info.desc;
    document.getElementById('clusterGrowers').textContent = info.growers;
    document.getElementById('clusterHubs').textContent = info.hubs;
    document.getElementById('clusterAcres').textContent = info.acres;
    document.getElementById('clusterCrops').textContent = info.crops;
  };

  clusterBtns.forEach((btn) => btn.addEventListener('click', () => selectCluster(btn.dataset.cluster)));
  mapNodes.forEach((node) => node.addEventListener('click', () => selectCluster(node.dataset.cluster)));

  // 4. Farm-to-Fork Value Chain Interactive Stepper
  const stages = [
    {
      img: 'assets/intergenerational-farming.jpg',
      alt: 'Senior farmer grandfather mentoring next-generation grower beside a healthy black pepper vine',
      tag: 'Stage 01 • Soil & Seed Foundation',
      title: 'Soil Health & Bio-Input Advisory',
      desc: 'Every harvest begins with thriving soil. Our community agronomy teams conduct seasonal soil carbon and micronutrient testing across member plots, supplying Trichoderma-enriched compost, disease-free pepper cuttings, and bio-fertilizers at collective-negotiated rates.',
      metrics: [
        '<strong>35%</strong> Lower Input Cost',
        '<strong>100%</strong> Bio-Enriched Nurseries',
        '<strong>Seasonal</strong> Soil Health Cards'
      ]
    },
    {
      img: 'assets/gallery-farmers-walk.jpg',
      alt: 'Senior Kerala farmers carrying woven harvest baskets through lush Wayanad plantation',
      tag: 'Stage 02 • Regenerative Field Support',
      title: 'Guided Sustainable Cultivation',
      desc: 'Agronomists and senior farmer mentors visit cluster farms weekly, guiding integrated multi-tier cropping (pepper, coffee, cardamom, and bananas), biological pest control, and monsoon water conservation so smallholders maximize yield per acre safely.',
      metrics: [
        '<strong>Zero</strong> Banned Chemicals',
        '<strong>Weekly</strong> Cluster Field Clinics',
        '<strong>3-Tier</strong> Agroforestry Design'
      ]
    },
    {
      img: 'assets/village-collection-market.jpg',
      alt: 'Village verandah collection and digital weighing with senior Kerala farmers',
      tag: 'Stage 03 • Village Collection Centers',
      title: 'Village Collection & Fair Grading',
      desc: 'Farmers bring freshly harvested produce to the nearest Ekatha village hub—cutting transport losses. Digital scales and transparent quality parameters ensure fair spot pricing with direct bank transfers, bypassing middlemen.',
      metrics: [
        '<strong>18</strong> Local Cluster Hubs',
        '<strong>48-Hr</strong> Direct Bank Payout',
        '<strong>&lt; 4%</strong> Post-Harvest Loss'
      ]
    },
    {
      img: 'assets/produce-spices.jpg',
      alt: 'Sun-dried Wayanad black peppercorns and emerald green cardamom pods',
      tag: 'Stage 04 • Clean Processing & Value Addition',
      title: 'Hygienic Packhouse & Value Addition',
      desc: 'Inside our clean packhouses, harvests are sorted, solar-dried, or cold-pressed into virgin coconut oil, ground spices, and vacuum-packed Nendran chips—multiplying farmer returns through local women-led value-addition units.',
      metrics: [
        '<strong>Solar</strong> Spice Drying Units',
        '<strong>Women SHG</strong> Packaging Teams',
        '<strong>Food-Grade</strong> Traceable Packs'
      ]
    },
    {
      img: 'assets/gallery-wayanad-sunrise.jpg',
      alt: 'Wayanad Western Ghats terraced farm landscape at sunrise',
      tag: 'Stage 05 • Transparent Farm-to-Fork',
      title: 'Direct Market & QR Traceability',
      desc: 'Every bulk crate and consumer pack carries an Ekatha batch ID connecting kitchens directly to Kerala’s farming clusters—building lifelong trust between conscious consumers and the families who grow their food.',
      metrics: [
        '<strong>84%</strong> Farmer Value Share',
        '<strong>100%</strong> Cluster Traceable',
        '<strong>Direct</strong> Retail & Export Links'
      ]
    }
  ];

  const stepButtons = document.querySelectorAll('.chain-step-btn');
  const previewImg = document.getElementById('chainPreviewImg');
  const previewTag = document.getElementById('chainPreviewTag');
  const previewTitle = document.getElementById('chainPreviewTitle');
  const previewDesc = document.getElementById('chainPreviewDesc');
  const previewMetrics = document.getElementById('chainPreviewMetrics');

  stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.stage || 0);
      const stage = stages[idx];
      if (!stage) return;

      stepButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      previewImg.src = stage.img;
      previewImg.alt = stage.alt;
      previewTag.textContent = stage.tag;
      previewTitle.textContent = stage.title;
      previewDesc.textContent = stage.desc;
      previewMetrics.innerHTML = stage.metrics
        .map((m) => `<div class="chain-metric">${m}</div>`)
        .join('');
    });
  });

  // 5. Produce Category Filter
  const filterPills = document.querySelectorAll('.filter-pill');
  const produceCards = document.querySelectorAll('.produce-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      produceCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 6. Interactive Traceability Lookup
  const batchDatabase = {
    'EKF-WYD-2026-041': {
      status: '✓ Residue-Free Verified',
      crop: 'Karimunda Black Pepper (Sun-Dried)',
      cluster: 'Sulthan Bathery Cluster, Wayanad (24 Growers)',
      hub: 'Ekatha Packhouse #02 — Meenangadi',
      date: '14 Feb 2026 • Grade A Bold',
      method: 'Multi-Tier Shade Agroforestry',
      share: '84% Returned to Farmers'
    },
    'EKF-IDK-2026-108': {
      status: '✓ Export Grade Verified',
      crop: '8mm Bold Green Cardamom',
      cluster: 'Kattappana Highland Collective (19 Growers)',
      hub: 'Ekatha Spice Hub #05 — Idukki',
      date: '22 Jan 2026 • Aromatic Super Bold',
      method: 'Rainfed Canopy Cultivation',
      share: '86% Returned to Farmers'
    },
    'EKF-PKD-2026-029': {
      status: '✓ Natural Harvest Certified',
      crop: 'Nendran Bananas & Heirloom Red Rice',
      cluster: 'Chittur Valley Farmers Group (31 Growers)',
      hub: 'Ekatha Collection Hub #09 — Palakkad',
      date: '03 Mar 2026 • Fresh Farm Lot',
      method: 'Panchagavya & Bio-Compost Farming',
      share: '82% Returned to Farmers'
    }
  };

  const traceForm = document.getElementById('traceForm');
  const traceInput = document.getElementById('traceInput');
  const traceChips = document.querySelectorAll('.trace-chip');

  const renderBatch = (code) => {
    const clean = code.trim().toUpperCase();
    const record = batchDatabase[clean];
    const batchCodeEl = document.getElementById('traceBatchCode');
    const statusEl = document.getElementById('traceStatus');

    if (record) {
      batchCodeEl.textContent = clean;
      statusEl.textContent = record.status;
      statusEl.style.background = 'var(--green-mint)';
      statusEl.style.color = 'var(--green-deep)';
      document.getElementById('traceCrop').textContent = record.crop;
      document.getElementById('traceCluster').textContent = record.cluster;
      document.getElementById('traceHub').textContent = record.hub;
      document.getElementById('traceDate').textContent = record.date;
      document.getElementById('traceMethod').textContent = record.method;
      document.getElementById('traceShare').textContent = record.share;
    } else {
      batchCodeEl.textContent = clean || 'UNKNOWN';
      statusEl.textContent = 'Sample Demo Code Not Found';
      statusEl.style.background = '#fff3cd';
      statusEl.style.color = '#7a5200';
      document.getElementById('traceCrop').textContent = 'Try EKF-WYD-2026-041, EKF-IDK-2026-108, or EKF-PKD-2026-029';
      document.getElementById('traceCluster').textContent = 'Ekatha Kerala Cluster Network';
      document.getElementById('traceHub').textContent = 'Wayanad Central Hub';
      document.getElementById('traceDate').textContent = '—';
      document.getElementById('traceMethod').textContent = '—';
      document.getElementById('traceShare').textContent = '—';
    }
  };

  if (traceForm) {
    traceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      renderBatch(traceInput.value || 'EKF-WYD-2026-041');
    });
  }

  traceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const code = chip.dataset.batch;
      traceInput.value = code;
      renderBatch(code);
    });
  });

  // 7. Bilingual English / Malayalam Accent Toggle
  const langToggle = document.getElementById('langToggle');
  const langToggleText = document.getElementById('langToggleText');
  let isMalayalam = false;

  const translations = {
    en: {
      heroEyebrow: 'Of the Farmers • By the Farmers • For the Farmers — Kerala',
      heroTitle: 'Empowering Kerala’s Farmers.<br /><span>Cultivating Unity</span> from Soil to Market.',
      heroSub: 'Ekatha Farms is a grassroots farming community under <strong>Ekatha Foundation</strong>, uniting smallholder growers across Wayanad and Kerala to eliminate middlemen, encourage youth &amp; family farming, and bring traceable Kerala harvests straight to every table.',
      storyEyebrow: 'Our Story & Purpose',
      storyTitle: 'Born from Unity. Built to Make Farming Dignified & Profitable.',
      clustersTitle: 'Explore Our Kerala Farming Clusters',
      chainTitle: 'Our End-to-End Farm-to-Fork Value Chain',
      produceTitle: 'Authentic Kerala Produce, Spices & Value-Added Foods',
      sustainTitle: 'Nurturing Soil, Water & Biodiversity for Tomorrow',
      communityTitle: 'Voices from Our Farming Families'
    },
    ml: {
      heroEyebrow: 'കർഷകരുടെ • കർഷകർക്കുവേണ്ടി • കർഷകരാൽ — ഏകത ഫാംസ് കേരളം',
      heroTitle: 'കേരളത്തിലെ കർഷകർക്ക് ശക്തി.<br /><span>മണ്ണിൽ നിന്ന് വിപണിയിലേക്ക്</span> ഒരുമയുടെ വിളവ്.',
      heroSub: 'ഏകത ഫൗണ്ടേഷന്റെ കീഴിൽ വയനാട്ടിലും കേരളത്തിലുടനീളമുള്ള ചെറുകിട കർഷകരെ ഒന്നിപ്പിക്കുന്ന കർഷക കൂട്ടായ്മയാണ് <strong>ഏകത ഫാംസ്</strong>. ഇടനിലക്കാരില്ലാതെ ന്യായവിലയും സുസ്ഥിര കൃഷിയും ഉറപ്പാക്കുന്നു.',
      storyEyebrow: 'ഞങ്ങളുടെ കഥയും ലക്ഷ്യവും',
      storyTitle: 'ഒരുമയിൽ നിന്ന് പിറന്ന കർഷക ശാക്തീകരണ പ്രസ്ഥാനം.',
      clustersTitle: 'കേരളത്തിലെ ഞങ്ങളുടെ കർഷക ക്ലസ്റ്ററുകൾ',
      chainTitle: 'മണ്ണിൽ നിന്ന് തീൻമേശയിലേക്ക് — സമ്പൂർണ്ണ കൃഷി ശൃംഖല',
      produceTitle: 'കേരളത്തിന്റെ തനത് സുഗന്ധവ്യഞ്ജനങ്ങളും കാർഷിക വിഭവങ്ങളും',
      sustainTitle: 'നാളെയുടെ മണ്ണും ജലവും ജൈവവൈവിധ്യവും സംരക്ഷിക്കുന്നു',
      communityTitle: 'ഞങ്ങളുടെ കർഷക കുടുംബങ്ങളുടെ അനുഭവങ്ങൾ'
    }
  };

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      isMalayalam = !isMalayalam;
      const dict = isMalayalam ? translations.ml : translations.en;
      langToggleText.textContent = isMalayalam ? 'മലയാളം / EN' : 'EN / മലയാളം';

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) {
          if (key === 'heroTitle' || key === 'heroSub') {
            el.innerHTML = dict[key];
          } else {
            el.textContent = dict[key];
          }
          el.classList.toggle('ml-text', isMalayalam);
        }
      });
    });
  }

  // 8. Membership / Buyer Modal
  const modal = document.getElementById('membershipModal');
  const modalClose = document.getElementById('modalClose');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const mInterestLabel = document.getElementById('mInterestLabel');
  const mInterest = document.getElementById('mInterest');
  const modalForm = document.getElementById('modalForm');
  const modalStatus = document.getElementById('modalStatus');

  const openModal = (mode, prefill = '') => {
    modalStatus.classList.remove('show');
    modalStatus.textContent = '';

    if (mode === 'buyer') {
      modalEyebrow.textContent = 'Wholesale & Retail Partnerships';
      modalTitle.textContent = 'Source from Ekatha Farms';
      modalDesc.textContent = 'Connect directly with our Wayanad & Kerala farmer hubs for traceable spices, fruits, and value-added products.';
      mInterestLabel.textContent = 'Products & Estimated Quantity Needed *';
      mInterest.placeholder = 'e.g., Wayanad Black Pepper (200 kg), Nendran Bananas';
    } else {
      modalEyebrow.textContent = 'Ekatha Farms Farmer Network';
      modalTitle.textContent = 'Join as a Member Farmer';
      modalDesc.textContent = 'Register your interest to connect with your nearest Ekatha village collection hub and agronomy team.';
      mInterestLabel.textContent = 'Primary Crops & Farm Acreage *';
      mInterest.placeholder = 'e.g., Black Pepper, Cardamom, Banana (1.5 acres)';
    }

    mInterest.value = prefill || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger.dataset.openModal);
    });
  });

  document.querySelectorAll('[data-inquire]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal('buyer', `Interested in bulk/retail supply: ${btn.dataset.inquire}`);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // 9. Gallery Lightbox Modal
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  document.querySelectorAll('[data-lightbox]').forEach((tile) => {
    tile.addEventListener('click', () => {
      lightboxImg.src = tile.dataset.lightbox;
      lightboxImg.alt = tile.dataset.caption || '';
      lightboxCaption.textContent = tile.dataset.caption || '';
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('open')) closeModal();
      if (lightboxModal && lightboxModal.classList.contains('open')) closeLightbox();
    }
  });

  // 10. Form Submissions
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('mName').value.trim();
      const place = document.getElementById('mPlace').value.trim();
      modalStatus.textContent = `Thank you, ${name}! Your Ekatha Farms request from ${place} has been recorded. Our Wayanad cluster coordinator will contact you shortly.`;
      modalStatus.classList.add('show');
      modalForm.reset();
    });
  }

  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const role = document.getElementById('cRole').value;
      contactStatus.textContent = `Thank you, ${name}! Your message (${role}) has been received by the Ekatha Farms & Ekatha Foundation desk.`;
      contactStatus.classList.add('show');
      contactForm.reset();
    });
  }
});
