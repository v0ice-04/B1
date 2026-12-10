const PROJECTS = [
  {
    id: 'oakridge-manor',
    title: 'Oakridge Manor Residence',
    category: 'metal',
    categoryLabel: 'Standing-Seam Metal',
    location: 'Westfield, NJ',
    sqft: '4,200 sq ft',
    duration: '48 Hours',
    material: '24-Ga Matte Charcoal Kynar®',
    image: 'assets/project-metal.jpg',
    summary:
      'Full tear-off and upgrade to concealed-fastener standing-seam metal with custom snow guards and concealed ridge ventilation.',
    challenge:
      'Steep 9/12 gable intersections were prone to ice damming every winter.',
    solution:
      'Installed full-deck high-temp ice & water shield, 24-gauge standing-seam panels, and continuous baffled ridge vents.'
  },
  {
    id: 'crestview-estate',
    title: 'Crestview Estate & Copper Chimney',
    category: 'shingle',
    categoryLabel: 'Architectural Shingle',
    location: 'Summit, NJ',
    sqft: '3,600 sq ft',
    duration: '1 Day',
    material: 'GAF Timberline® HDZ Slate',
    image: 'assets/project-shingle.jpg',
    summary:
      'High-definition slate-gray architectural shingles paired with hand-soldered 16oz copper chimney flashing and valley metal.',
    challenge:
      'Aging 20-year 3-tab shingles had wind uplift and leaking stone chimney step-flashing.',
    solution:
      'Stripped to bare plywood, replaced 4 damaged sheathing boards, and installed GAF Master Elite® 50-year system.'
  },
  {
    id: 'highland-storm',
    title: 'Highland Ridge Hail Restoration',
    category: 'storm',
    categoryLabel: 'Storm Restoration',
    location: 'Morristown, NJ',
    sqft: '2,850 sq ft',
    duration: '1 Day',
    material: 'Owens Corning Flex® Class 4',
    image: 'assets/hero-roof.jpg',
    summary:
      'Insurance-approved Class 4 impact-resistant roof replacement following severe spring hail damage, saving the homeowner 26% on annual premiums.',
    challenge:
      'Initial insurance scope missed soft-metal gutter and ridge cap hail fractures.',
    solution:
      'Provided drone thermal & macro photography in Xactimate® format, securing 100% full-replacement approval.'
  },
  {
    id: 'cedar-hollow',
    title: 'Cedar Hollow Craftsman',
    category: 'shingle',
    categoryLabel: 'Architectural Shingle',
    location: 'Chatham, NJ',
    sqft: '2,400 sq ft',
    duration: '1 Day',
    material: 'CertainTeed Landmark® Pro',
    image: 'assets/hero-roof.jpg',
    summary:
      'Precision craftsman roof replacement with VELUX® solar-powered skylights and upgraded soffit-to-ridge airflow.',
    challenge:
      'Attic temperatures exceeded 145°F in summer due to blocked soffit intake.',
    solution:
      'Added intake baffles and continuous ridge ventilation, lowering attic peak temps by 28°F.'
  },
  {
    id: 'liberty-modern',
    title: 'Skyline Modern Gable',
    category: 'metal',
    categoryLabel: 'Standing-Seam Metal',
    location: 'Princeton, NJ',
    sqft: '3,100 sq ft',
    duration: '3 Days',
    material: 'Belden Matte Black Aluminum',
    image: 'assets/project-metal.jpg',
    summary:
      'Architectural standing-seam aluminum roof engineered for solar clamp mounting with zero roof penetrations.',
    challenge:
      'Homeowner planned a 14kW solar array and wanted zero exposed fasteners.',
    solution:
      'Installed double-lock standing seam panels compatible with S-5! non-penetrating solar clamps.'
  },
  {
    id: 'maple-storm',
    title: 'Maple Creek Wind Recovery',
    category: 'storm',
    categoryLabel: 'Storm Restoration',
    location: 'Madison, NJ',
    sqft: '2,950 sq ft',
    duration: '1 Day',
    material: 'GAF ArmorShield™ II Class 4',
    image: 'assets/project-shingle.jpg',
    summary:
      'Emergency tarping within 2 hours of windstorm followed by complete 130-MPH wind-rated architectural shingle installation.',
    challenge:
      '65 MPH gusts tore off an entire south-facing slope before heavy rain.',
    solution:
      'Rapid emergency dry-in followed by full 6-nail high-wind installation and magnetic yard sweep.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initCounters();
  renderPortfolio('all');
  initPortfolioFilters();
  initEstimator();
  initProcessSteps();
  initFAQ();
  initModals();
});

function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isHidden = drawer.hasAttribute('hidden');
    if (isHidden) {
      drawer.removeAttribute('hidden');
      toggle.setAttribute('aria-expanded', 'true');
    } else {
      drawer.setAttribute('hidden', '');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  drawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      drawer.setAttribute('hidden', '');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || '';
        const duration = 1100;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(eased * target).toLocaleString();
          el.textContent = `${value}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

function renderPortfolio(filter) {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="${project.image}" alt="${project.title}" loading="lazy" />
          <span class="project-category-pill">${project.categoryLabel}</span>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${project.location}</span>
            <span class="mono">${project.sqft}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="project-specs">
            <span class="spec-chip">${project.material}</span>
            <span class="spec-chip">⏱ ${project.duration}</span>
          </div>
          <button class="project-cta" data-project-id="${project.id}">
            <span>View Case Study</span>
            <span>→</span>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.projectId));
  });
}

function initPortfolioFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderPortfolio(btn.dataset.filter);
    });
  });
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const modal = document.getElementById('projectModal');
  const body = document.getElementById('projectModalBody');
  if (!project || !modal || !body) return;

  body.innerHTML = `
    <img class="project-modal-img" src="${project.image}" alt="${project.title}" />
    <span class="section-tag">${project.categoryLabel}</span>
    <h2 id="projectModalTitle">${project.title}</h2>
    <p class="modal-sub">${project.location} • ${project.material}</p>
    <div class="project-modal-stats">
      <div><small>FOOTPRINT</small><strong>${project.sqft}</strong></div>
      <div><small>COMPLETION</small><strong>${project.duration}</strong></div>
      <div><small>WARRANTY</small><strong>50-Yr Transferable</strong></div>
    </div>
    <p style="margin-bottom:12px;"><strong>Challenge:</strong> ${project.challenge}</p>
    <p style="margin-bottom:22px;"><strong>Liberty Ridge Solution:</strong> ${project.solution}</p>
    <button class="btn btn-primary btn-full btn-lg" id="modalQuoteTrigger">Request Similar Roof Quote</button>
  `;

  modal.removeAttribute('hidden');
  document.getElementById('modalQuoteTrigger')?.addEventListener('click', () => {
    modal.setAttribute('hidden', '');
    openInspectionModal();
  });
}

function initEstimator() {
  const sqftRange = document.getElementById('sqftRange');
  const sqftValue = document.getElementById('sqftValue');
  const priceEl = document.getElementById('estimatePrice');
  const timelineEl = document.getElementById('estimateTimeline');
  const warrantyEl = document.getElementById('estimateWarranty');
  const monthlyEl = document.getElementById('estimateMonthly');

  if (!sqftRange) return;

  const state = {
    sqft: 2400,
    material: 'shingle',
    pitch: 'standard'
  };

  const materialRates = {
    shingle: { min: 4.75, max: 5.85, timeline: '1 – 2 Days', warranty: '50-Year Transferable' },
    impact: { min: 5.5, max: 6.75, timeline: '1 – 2 Days', warranty: '50-Yr + Class 4 Hail' },
    metal: { min: 10.5, max: 13.5, timeline: '2 – 4 Days', warranty: '60+ Yr Kynar® Finish' }
  };

  const pitchMultipliers = {
    standard: 1.0,
    steep: 1.12,
    complex: 1.24
  };

  const update = () => {
    const rate = materialRates[state.material];
    const mult = pitchMultipliers[state.pitch];
    const low = Math.round((state.sqft * rate.min * mult) / 100) * 100;
    const high = Math.round((state.sqft * rate.max * mult) / 100) * 100;
    const monthly = Math.round(low / 84);

    sqftValue.textContent = `${state.sqft.toLocaleString()} sq ft`;
    priceEl.textContent = `$${low.toLocaleString()} – $${high.toLocaleString()}`;
    timelineEl.textContent = rate.timeline;
    warrantyEl.textContent = rate.warranty;
    monthlyEl.textContent = `From $${monthly}/mo`;
  };

  sqftRange.addEventListener('input', (e) => {
    state.sqft = Number(e.target.value);
    update();
  });

  document.querySelectorAll('#materialOptions .option-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#materialOptions .option-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.material = btn.dataset.material;
      update();
    });
  });

  document.querySelectorAll('#pitchOptions .option-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#pitchOptions .option-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.pitch = btn.dataset.pitch;
      update();
    });
  });

  update();
}

function initProcessSteps() {
  const steps = document.querySelectorAll('.process-step');
  steps.forEach((step) => {
    step.addEventListener('click', () => {
      steps.forEach((s) => s.classList.remove('active'));
      step.classList.add('active');
    });
  });
}

function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        const ans = i.querySelector('.faq-answer');
        if (ans) ans.style.maxHeight = null;
      });

      if (!isOpen && answer) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

function openInspectionModal() {
  const modal = document.getElementById('inspectionModal');
  const form = document.getElementById('inspectionForm');
  const success = document.getElementById('inspectionSuccess');
  if (!modal) return;
  form?.removeAttribute('hidden');
  success?.setAttribute('hidden', '');
  modal.removeAttribute('hidden');
}

function initModals() {
  document.querySelectorAll('[data-open-modal="inspection"]').forEach((btn) => {
    btn.addEventListener('click', openInspectionModal);
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop')?.setAttribute('hidden', '');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.setAttribute('hidden', '');
    });
  });

  const form = document.getElementById('inspectionForm');
  const success = document.getElementById('inspectionSuccess');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    form.setAttribute('hidden', '');
    success?.removeAttribute('hidden');
  });
}
