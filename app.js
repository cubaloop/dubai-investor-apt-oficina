(() => {
  'use strict';

  const EUR_RATE = 3.93; // 1 EUR = 3.93 AED
  const SQFT_PER_SQM = 10.76391;
  const GOLDEN_VISA_AED = 2000000;

  let currentCurr = 'EUR';
  let currentTheme = 'light';
  let simState = { apt: 'sobha', office: 'office1', rentMode: 'conservative', apprec: 7.0 };

  const GALLERIES = {
    sobha: [
      { src: 'assets/sobha/sobha_01.jpg', alt: 'Sobha Creek Vistas Tower A — salón y cocina abierta' },
      { src: 'assets/sobha/sobha_02.jpg', alt: 'Sobha Creek Vistas Tower A — vista panorámica piso alto' },
      { src: 'assets/sobha/sobha_03.jpg', alt: 'Sobha Creek Vistas Tower A — salón y comedor completo' },
      { src: 'assets/sobha/sobha_04.jpg', alt: 'Sobha Creek Vistas Tower A — comedor y zona TV' },
      { src: 'assets/sobha/sobha_05.jpg', alt: 'Sobha Creek Vistas Tower A — balcón con mesa exterior' },
      { src: 'assets/sobha/sobha_06.jpg', alt: 'Sobha Creek Vistas Tower A — dormitorio principal con terraza' },
      { src: 'assets/sobha/sobha_07.jpg', alt: 'Sobha Creek Vistas Tower A — vista interior 7' },
      { src: 'assets/sobha/sobha_08.jpg', alt: 'Sobha Creek Vistas Tower A — vista interior 8' },
      { src: 'assets/sobha/sobha_09.jpg', alt: 'Sobha Creek Vistas Tower A — vista interior 9' },
      { src: 'assets/sobha/sobha_10.jpg', alt: 'Sobha Creek Vistas Tower A — balcón ángulo abierto' }
    ],
    escan: [
      { src: 'assets/escan/escan_01.jpg', alt: 'Escan Marina Tower — salón con vista a torres y SZR' },
      { src: 'assets/escan/escan_02.jpg', alt: 'Escan Marina Tower — balcón sobre Dubai Marina' },
      { src: 'assets/escan/escan_03.jpg', alt: 'Escan Marina Tower — salón y cocina equipada' },
      { src: 'assets/escan/escan_04.jpg', alt: 'Escan Marina Tower — skyline Dubai Marina' },
      { src: 'assets/escan/escan_05.jpg', alt: 'Escan Marina Tower — comedor junto al ventanal' },
      { src: 'assets/escan/escan_06.jpg', alt: 'Escan Marina Tower — cocina renovada' },
      { src: 'assets/escan/escan_07.jpg', alt: 'Escan Marina Tower — dormitorio principal amueblado' },
      { src: 'assets/escan/escan_08.jpg', alt: 'Escan Marina Tower — dormitorio y armario empotrado' },
      { src: 'assets/escan/escan_09.jpg', alt: 'Escan Marina Tower — baño de mármol con espejo LED' },
      { src: 'assets/escan/escan_10.jpg', alt: 'Escan Marina Tower — ducha y baño' },
      { src: 'assets/escan/escan_11.jpg', alt: 'Escan Marina Tower — salón ángulo sofá' },
      { src: 'assets/escan/escan_12.jpg', alt: 'Escan Marina Tower — entrada y distribución' }
    ]
  };

  const SIM_ASSETS = {
    sobha: { name: 'Sobha 2BR', priceAed: 1630000, areaSqm: 75.25, rentConsAed: 110000, rentHighAed: 125000 },
    escan: { name: 'Escan 1BR', priceAed: 1100000, areaSqm: 70.14, rentConsAed: 75000, rentHighAed: 85000 },
    office1: { name: 'Oficina 1 (72 m²)', priceAed: 1350000, areaSqm: 72.19, rentConsAed: 90000, rentHighAed: 110000 },
    office2: { name: 'Oficina 2 (86 m²)', priceAed: 1700000, areaSqm: 85.94, rentConsAed: 120000, rentHighAed: 150000 }
  };

  const TX_DATA = {
    sobha: {
      note: 'Fuente: DLD vía DXBInteract (2026). Nota: el 16/02/2026 se registró un paquete mayorista de 12 unidades a 1.621 AED/sq.ft. que reduce la mediana bruta; aquí se muestran cierres minoristas representativos para compradores finales.',
      rows: [
        { date: '23/11/2026', sqft: 894, priceAed: 1550000, psfAed: 1734, status: 'Vacío' },
        { date: '18/09/2026', sqft: 810, priceAed: 1500000, psfAed: 1852, status: 'Alquilado' },
        { date: '14/09/2026', sqft: 810, priceAed: 1560000, psfAed: 1926, status: 'Vacío' },
        { date: '07/08/2026', sqft: 894, priceAed: 1750000, psfAed: 1957, status: 'Vacío' },
        { date: '04/06/2026', sqft: 787, priceAed: 1560000, psfAed: 1982, status: 'Vacío' },
        { date: '03/03/2026', sqft: 894, priceAed: 1800000, psfAed: 2013, status: 'Vacío' }
      ]
    },
    escan: {
      note: 'Fuente: DLD vía DXBInteract (2026). Las unidades de 755–763 sq.ft. (70–71 m²) renovadas o en plantas altas alcanzaron entre 292.621 € y 307.379 €.',
      rows: [
        { date: '26/08/2026', sqft: 660, priceAed: 880000, psfAed: 1333, status: 'Alquilado' },
        { date: '13/07/2026', sqft: 762, priceAed: 1150000, psfAed: 1509, status: 'Vacío' },
        { date: '02/07/2026', sqft: 755, priceAed: 890000, psfAed: 1179, status: 'Alquilado' },
        { date: '29/06/2026', sqft: 755, priceAed: 906000, psfAed: 1200, status: 'Vacío' },
        { date: '27/04/2026', sqft: 763, priceAed: 1208000, psfAed: 1583, status: 'Alquilado' },
        { date: '03/04/2026', sqft: 762, priceAed: 1150000, psfAed: 1509, status: 'Vacío' }
      ]
    },
    preatoni: {
      note: 'Fuente: DLD vía DXBInteract (Dubai Star / Preatoni Tower · Comercial 2026). Los cierres del 30/10/2026 a 3.426 AED/sq.ft. corresponden a operaciones corporativas de bloque y se excluyen de la comparación minorista estándar.',
      rows: [
        { date: '23/12/2026', sqft: 696, priceAed: 933000, psfAed: 1341, status: 'Alquilado' },
        { date: '01/12/2026', sqft: 777, priceAed: 2100000, psfAed: 2703, status: 'Alquilado' },
        { date: '30/11/2026', sqft: 925, priceAed: 1595625, psfAed: 1725, status: 'Vacío' },
        { date: '23/11/2026', sqft: 934, priceAed: 1523700, psfAed: 1631, status: 'Alquilado' },
        { date: '27/10/2026', sqft: 784, priceAed: 1450000, psfAed: 1849, status: 'Alquilado' },
        { date: '22/10/2026', sqft: 917, priceAed: 2150000, psfAed: 2345, status: 'Alquilado' },
        { date: '27/07/2026', sqft: 938, priceAed: 2215000, psfAed: 2361, status: 'Alquilado' },
        { date: '08/06/2026', sqft: 777, priceAed: 1550000, psfAed: 1995, status: 'Vacío' }
      ]
    }
  };

  // Historical DLD EUR/m² (converted from verified AED/sqft * 10.76391 / 3.93)
  const HISTORY_YEARS = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'];
  const HISTORY_PSQM_EUR = {
    sobhaTowerA: [4355, 4349, 4445, 4588, 5223, 5423, 5320],
    sobhaArea:   [4166, 4656, 5130, 5133, 5289, 5604, 5453],
    escanTower:  [1821, 1769, 2123, 2709, 3021, 3536, 3478],
    marinaArea:  [3993, 3698, 4629, 4842, 5508, 6393, 5346],
    preatoni:    [1917, 1569, 1512, 2276, 2761, 3594, 4656],
    jltArea:     [2158, 2673, 2681, 3763, 4451, 4747, 4519]
  };

  // Formatting helpers
  function fmtNumber(val) {
    return new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 }).format(Math.round(val));
  }

  function fmtMoneyFromAed(aed) {
    if (currentCurr === 'EUR') {
      return `${fmtNumber(aed / EUR_RATE)} €`;
    }
    return `AED ${fmtNumber(aed)}`;
  }

  function fmtPsqmFromPsfAed(psfAed) {
    const aedSqm = psfAed * SQFT_PER_SQM;
    if (currentCurr === 'EUR') {
      return `${fmtNumber(aedSqm / EUR_RATE)} €/m²`;
    }
    return `${fmtNumber(aedSqm)} AED/m²`;
  }

  function convertEurSeries(arr) {
    return currentCurr === 'EUR' ? arr : arr.map(v => Math.round(v * EUR_RATE));
  }

  function updateAllMoneyText() {
    document.querySelectorAll('[data-money-aed]').forEach(el => {
      const aed = parseFloat(el.getAttribute('data-money-aed'));
      if (!Number.isNaN(aed)) el.textContent = fmtMoneyFromAed(aed);
    });
    document.querySelectorAll('[data-psqm-aed]').forEach(el => {
      const psf = parseFloat(el.getAttribute('data-psqm-aed'));
      if (!Number.isNaN(psf)) el.textContent = fmtPsqmFromPsfAed(psf);
    });
    const ci = document.getElementById('curr-indicator');
    if (ci) ci.textContent = currentCurr === 'EUR' ? 'EUR/m²' : 'AED/m²';
  }

  // Drawer controls
  const drawer = document.getElementById('side-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  function toggleDrawer(open) {
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  document.getElementById('btn-menu')?.addEventListener('click', () => toggleDrawer(true));
  document.getElementById('btn-close-drawer')?.addEventListener('click', () => toggleDrawer(false));
  backdrop?.addEventListener('click', () => toggleDrawer(false));
  drawer?.querySelectorAll('.drawer-nav a').forEach(a => {
    a.addEventListener('click', () => toggleDrawer(false));
  });

  // Theme switch
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    document.querySelectorAll('[data-set-theme]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-set-theme') === theme);
    });
    try { localStorage.setItem('dubai_apt_off_theme', theme); } catch (_) {}
    renderCharts();
  }
  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-set-theme')));
  });

  // Currency switch
  function applyCurrency(curr) {
    currentCurr = curr;
    document.querySelectorAll('[data-set-curr]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-set-curr') === curr);
    });
    updateAllMoneyText();
    renderTxTable(activeTxTab);
    updateSimulator();
    renderCharts();
  }
  document.querySelectorAll('[data-set-curr]').forEach(btn => {
    btn.addEventListener('click', () => applyCurrency(btn.getAttribute('data-set-curr')));
  });

  // Galleries + Lightbox
  let lbItems = [];
  let lbIndex = 0;
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  function openLightbox(items, idx) {
    lbItems = items;
    lbIndex = idx;
    lbImg.src = lbItems[lbIndex].src;
    lbImg.alt = lbItems[lbIndex].alt || 'Vista ampliada';
    const multi = lbItems.length > 1;
    lbPrev.style.display = multi ? 'flex' : 'none';
    lbNext.style.display = multi ? 'flex' : 'none';
    lightbox.classList.add('open');
  }
  function stepLightbox(dir) {
    if (lbItems.length <= 1) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    lbImg.src = lbItems[lbIndex].src;
    lbImg.alt = lbItems[lbIndex].alt || 'Vista ampliada';
  }
  function closeLightbox() { lightbox.classList.remove('open'); }
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => stepLightbox(-1));
  lbNext?.addEventListener('click', () => stepLightbox(1));
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  function initGalleries() {
    Object.keys(GALLERIES).forEach(key => {
      const items = GALLERIES[key];
      const mainWrap = document.querySelector(`[data-gallery-main="${key}"]`);
      const strip = document.querySelector(`[data-gallery-thumbs="${key}"]`);
      if (!mainWrap || !strip) return;
      const mainImg = mainWrap.querySelector('img');
      const countPill = mainWrap.querySelector('.gallery-count-pill');
      let currentIdx = 0;

      strip.innerHTML = '';
      items.slice(0, 5).forEach((item, idx) => {
        const b = document.createElement('button');
        b.className = 'thumb-btn' + (idx === 0 ? ' active' : '');
        b.type = 'button';
        b.setAttribute('aria-label', `Ver foto ${idx + 1}`);
        b.innerHTML = `<img src="${item.src}" alt="${item.alt}">`;
        b.addEventListener('click', () => {
          currentIdx = idx;
          mainImg.src = item.src;
          mainImg.alt = item.alt;
          countPill.textContent = `${idx + 1} / ${items.length} fotos reales`;
          strip.querySelectorAll('.thumb-btn').forEach((tb, j) => tb.classList.toggle('active', j === idx));
        });
        strip.appendChild(b);
      });

      mainWrap.addEventListener('click', () => openLightbox(items, currentIdx));
    });

    document.querySelectorAll('[data-open-single]').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-open-single');
        const alt = btn.querySelector('img')?.alt || 'Vista de la oficina';
        openLightbox([{ src, alt }], 0);
      });
    });
  }

  // Interactive Transactions Table
  let activeTxTab = 'sobha';
  function renderTxTable(tabKey) {
    activeTxTab = tabKey;
    const data = TX_DATA[tabKey];
    const tbody = document.getElementById('tx-tbody');
    const note = document.getElementById('tx-footnote');
    if (!tbody || !data) return;

    tbody.innerHTML = data.rows.map(r => {
      const sqm = (r.sqft / SQFT_PER_SQM).toFixed(1).replace('.', ',');
      const statusBadge = r.status === 'Vacío'
        ? '<span class="badge badge-emerald">Vacío</span>'
        : '<span class="badge badge-amber">Alquilado</span>';
      return `
        <tr>
          <td>${r.date}</td>
          <td><strong>${sqm} m²</strong> <small style="color:var(--ink-muted);">(${r.sqft} sq.ft.)</small></td>
          <td><strong>${fmtMoneyFromAed(r.priceAed)}</strong></td>
          <td>${fmtPsqmFromPsfAed(r.psfAed)}</td>
          <td>${statusBadge}</td>
        </tr>`;
    }).join('');
    if (note) note.textContent = data.note;

    document.querySelectorAll('[data-tx-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tx-tab') === tabKey);
    });
  }
  document.querySelectorAll('[data-tx-tab]').forEach(btn => {
    btn.addEventListener('click', () => renderTxTable(btn.getAttribute('data-tx-tab')));
  });

  // Portfolio Builder Simulator
  function updateSimulator() {
    const apt = SIM_ASSETS[simState.apt];
    const off = SIM_ASSETS[simState.office];
    const totalAed = apt.priceAed + off.priceAed;
    const totalArea = apt.areaSqm + off.areaSqm;
    const dldFeeAed = totalAed * 0.04;
    const agencyFeeAed = totalAed * 0.021; // 2% Agency Fee + 5% VAT
    const trusteeFeeAed = 8400; // AED 4,200 per property (> AED 500k)
    const closingAed = dldFeeAed + agencyFeeAed + trusteeFeeAed;
    const allInAed = totalAed + closingAed;

    const annualRentAed = simState.rentMode === 'high'
      ? (apt.rentHighAed + off.rentHighAed)
      : (apt.rentConsAed + off.rentConsAed);
    const monthlyRentAed = annualRentAed / 12;

    const grossYield = (annualRentAed / totalAed) * 100;
    const netYield = Math.max(0, grossYield - 1.3);
    const futureValAed = totalAed * Math.pow(1 + simState.apprec / 100, 5);
    const totalGainAed = (futureValAed - totalAed) + (annualRentAed * 5);

    const fmtPct = v => v.toFixed(1).replace('.', ',') + '%';
    const fmtArea = v => v.toFixed(2).replace('.', ',') + ' m²';

    document.getElementById('sim-total-price').textContent = fmtMoneyFromAed(totalAed);
    document.getElementById('sim-total-area').textContent = `${fmtArea(totalArea)} totales · + gastos de cierre totales: ${fmtMoneyFromAed(closingAed)}`;
    const setEl = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    setEl('sim-fee-dld', fmtMoneyFromAed(dldFeeAed));
    setEl('sim-fee-agency', fmtMoneyFromAed(agencyFeeAed));
    setEl('sim-fee-trustee', fmtMoneyFromAed(trusteeFeeAed));
    setEl('sim-fee-total', fmtMoneyFromAed(closingAed));
    document.getElementById('sim-annual-rent').textContent = fmtMoneyFromAed(annualRentAed);
    document.getElementById('sim-monthly-rent').textContent = `${fmtMoneyFromAed(monthlyRentAed)} / mes`;
    document.getElementById('sim-yield').textContent = `${fmtPct(grossYield)} / ${fmtPct(netYield)}`;
    document.getElementById('sim-allin').textContent = fmtMoneyFromAed(allInAed);
    document.getElementById('sim-future-val').textContent = fmtMoneyFromAed(futureValAed);
    document.getElementById('sim-total-gain').textContent = `+${fmtMoneyFromAed(totalGainAed)}`;
    document.getElementById('sim-apprec-val').textContent = `${fmtPct(simState.apprec)} / año`;

    const visa = document.getElementById('sim-visa-badge');
    if (visa) {
      visa.textContent = totalAed >= GOLDEN_VISA_AED
        ? `✓ Elegible Golden Visa 10 Años (${apt.name} + ${off.name})`
        : 'Por debajo del umbral Golden Visa';
    }

    document.querySelectorAll('[data-sim-apt]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-sim-apt') === simState.apt);
    });
    document.querySelectorAll('[data-sim-office]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-sim-office') === simState.office);
    });
    document.querySelectorAll('[data-sim-rent]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-sim-rent') === simState.rentMode);
    });
  }

  document.querySelectorAll('[data-sim-apt]').forEach(b => {
    b.addEventListener('click', () => { simState.apt = b.getAttribute('data-sim-apt'); updateSimulator(); });
  });
  document.querySelectorAll('[data-sim-office]').forEach(b => {
    b.addEventListener('click', () => { simState.office = b.getAttribute('data-sim-office'); updateSimulator(); });
  });
  document.querySelectorAll('[data-sim-rent]').forEach(b => {
    b.addEventListener('click', () => { simState.rentMode = b.getAttribute('data-sim-rent'); updateSimulator(); });
  });
  document.getElementById('sim-apprec')?.addEventListener('input', e => {
    simState.apprec = parseFloat(e.target.value);
    updateSimulator();
  });

  // Select from property cards -> scroll to simulator
  document.querySelectorAll('[data-select-sim]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [type, key] = btn.getAttribute('data-select-sim').split(':');
      if (type === 'apt') simState.apt = key;
      if (type === 'office') simState.office = key;
      updateSimulator();
      document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Leaflet Interactive Map
  let mapInstance = null;
  let mapMarkers = {};
  const LOCATIONS = {
    sobha: { lat: 25.1797, lng: 55.3035, zoom: 14 },
    escan: { lat: 25.0682, lng: 55.1331, zoom: 15 },
    preatoni: { lat: 25.0655, lng: 55.1394, zoom: 15 }
  };

  function initMap() {
    const el = document.getElementById('dubai-map');
    if (!el || typeof L === 'undefined') {
      if (el) el.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--ink-muted);padding:20px;text-align:center;">Mapa interactivo no disponible sin conexión. Usa los enlaces de Google Maps inferiores.</div>';
      return;
    }

    mapInstance = L.map('dubai-map', { scrollWheelZoom: false }).setView([25.125, 55.218], 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(mapInstance);

    const makeIcon = (label, cls) => L.divIcon({
      className: '',
      html: `<div class="custom-pin ${cls}">${label}</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });

    mapMarkers.sobha = L.marker([25.1797, 55.3035], { icon: makeIcon('A1', 'pin-apt') })
      .addTo(mapInstance)
      .bindPopup('<strong>Sobha Creek Vistas — Tower A</strong><br>2BR · 75,25 m² · 414.758 €<br>Sobha Hartland (Vacío)');

    mapMarkers.escan = L.marker([25.0682, 55.1331], { icon: makeIcon('A2', 'pin-apt') })
      .addTo(mapInstance)
      .bindPopup('<strong>Escan Marina Tower</strong><br>1BR · 70,14 m² · 279.898 €<br>Dubai Marina · 700 m Metro DMCC');

    mapMarkers.preatoni = L.marker([25.0655, 55.1394], { icon: makeIcon('OF', 'pin-office') })
      .addTo(mapInstance)
      .bindPopup('<strong>Preatoni Tower (Dubai Star) · JLT</strong><br>Oficina 1: 72,19 m² (343.511 €)<br>Oficina 2: 85,94 m² (432.570 €)');

    // Dashed synergy line between Escan Marina Tower & Preatoni Tower (~750m)
    L.polyline([[25.0682, 55.1331], [25.0655, 55.1394]], {
      color: '#176A4E',
      weight: 3,
      dashArray: '6, 8',
      opacity: 0.85
    }).addTo(mapInstance).bindTooltip('~750 m entre Escan Marina y Preatoni Tower', { sticky: true });

    const bounds = L.latLngBounds([
      [25.1797, 55.3035],
      [25.0682, 55.1331],
      [25.0655, 55.1394]
    ]);
    mapInstance.fitBounds(bounds, { padding: [52, 52] });

    // Separate overlapping A2/OF markers slightly when zoomed out
    const updatePinOffsets = () => {
      const z = mapInstance.getZoom();
      const eEl = mapMarkers.escan.getElement();
      const pEl = mapMarkers.preatoni.getElement();
      if (!eEl || !pEl) return;
      if (z <= 12) {
        eEl.style.marginLeft = '-28px';
        eEl.style.marginTop = '-24px';
        pEl.style.marginLeft = '-6px';
        pEl.style.marginTop = '-10px';
      } else {
        eEl.style.marginLeft = '-17px';
        eEl.style.marginTop = '-17px';
        pEl.style.marginLeft = '-17px';
        pEl.style.marginTop = '-17px';
      }
    };
    mapInstance.on('zoomend', updatePinOffsets);
    setTimeout(updatePinOffsets, 120);
  }

  function focusMap(key) {
    document.querySelectorAll('[data-map-view]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-map-view') === key);
    });
    if (!mapInstance) return;
    if (key === 'all') {
      const bounds = L.latLngBounds([
        [25.1797, 55.3035],
        [25.0682, 55.1331],
        [25.0655, 55.1394]
      ]);
      mapInstance.fitBounds(bounds, { padding: [46, 46] });
    } else if (LOCATIONS[key]) {
      const loc = LOCATIONS[key];
      mapInstance.flyTo([loc.lat, loc.lng], loc.zoom, { duration: 0.8 });
      mapMarkers[key]?.openPopup();
    }
  }

  document.querySelectorAll('[data-map-view]').forEach(btn => {
    btn.addEventListener('click', () => focusMap(btn.getAttribute('data-map-view')));
  });
  document.querySelectorAll('[data-focus-map]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-focus-map');
      setTimeout(() => focusMap(k), 350);
    });
  });

  // Chart.js Visualizations
  let compareChart = null;
  let growthChart = null;

  function renderCharts() {
    if (typeof Chart === 'undefined') return;
    const isDark = currentTheme === 'dark';
    const textColor = isDark ? '#C2D0C8' : '#3E4C46';
    const gridColor = isDark ? 'rgba(242,237,224,0.10)' : 'rgba(20,32,27,0.08)';
    const unit = currentCurr === 'EUR' ? '€/m²' : 'AED/m²';

    const ctxC = document.getElementById('chart-compare');
    if (ctxC) {
      if (compareChart) compareChart.destroy();
      const asking = convertEurSeries([5512, 3990, 4759, 5034]);
      const bldg = convertEurSeries([5320, 3478, 4656, 4656]); // Sobha uses 2026 retail resale avg; others DLD building median
      const area = convertEurSeries([5453, 6190, 5122, 5122]);

      compareChart = new Chart(ctxC, {
        type: 'bar',
        data: {
          labels: ['Sobha 2BR', 'Escan 1BR', 'Oficina 1 JLT', 'Oficina 2 JLT'],
          datasets: [
            { label: 'Precio Solicitado', data: asking, backgroundColor: isDark ? '#D9B76F' : '#7A5A1E', borderRadius: 6 },
            { label: 'Ref. Edificio DLD', data: bldg, backgroundColor: isDark ? '#44C295' : '#176A4E', borderRadius: 6 },
            { label: 'Promedio Zona DLD', data: area, backgroundColor: isDark ? 'rgba(242,237,224,0.28)' : 'rgba(20,32,27,0.22)', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, boxWidth: 12, font: { size: 11 } } },
            tooltip: {
              callbacks: {
                label: ctx => `${ctx.dataset.label}: ${fmtNumber(ctx.parsed.y)} ${unit}`
              }
            }
          },
          scales: {
            x: { ticks: { color: textColor, font: { size: 11 } }, grid: { display: false } },
            y: {
              ticks: { color: textColor, callback: v => fmtNumber(v) },
              grid: { color: gridColor }
            }
          }
        }
      });
    }

    const ctxG = document.getElementById('chart-growth');
    if (ctxG) {
      if (growthChart) growthChart.destroy();
      growthChart = new Chart(ctxG, {
        type: 'line',
        data: {
          labels: HISTORY_YEARS,
          datasets: [
            {
              label: 'Sobha Tower A (2BR)',
              data: convertEurSeries(HISTORY_PSQM_EUR.sobhaTowerA),
              borderColor: isDark ? '#D9B76F' : '#7A5A1E',
              backgroundColor: 'transparent',
              tension: 0.3,
              borderWidth: 2.5
            },
            {
              label: 'Escan Marina (1BR)',
              data: convertEurSeries(HISTORY_PSQM_EUR.escanTower),
              borderColor: isDark ? '#5BA8E6' : '#1F5F8B',
              backgroundColor: 'transparent',
              tension: 0.3,
              borderWidth: 2.5
            },
            {
              label: 'Preatoni Tower JLT',
              data: convertEurSeries(HISTORY_PSQM_EUR.preatoni),
              borderColor: isDark ? '#44C295' : '#176A4E',
              backgroundColor: 'transparent',
              tension: 0.3,
              borderWidth: 3
            },
            {
              label: 'Zona Dubai Marina',
              data: convertEurSeries(HISTORY_PSQM_EUR.marinaArea),
              borderColor: isDark ? 'rgba(242,237,224,0.38)' : 'rgba(20,32,27,0.30)',
              borderDash: [5, 5],
              backgroundColor: 'transparent',
              tension: 0.3,
              borderWidth: 1.8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, boxWidth: 12, font: { size: 11 } } },
            tooltip: {
              callbacks: {
                label: ctx => `${ctx.dataset.label}: ${fmtNumber(ctx.parsed.y)} ${unit}`
              }
            }
          },
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: {
              ticks: { color: textColor, callback: v => fmtNumber(v) },
              grid: { color: gridColor }
            }
          }
        }
      });
    }
  }

  // Boot
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const savedTheme = localStorage.getItem('dubai_apt_off_theme');
      if (savedTheme === 'dark') {
        currentTheme = 'dark';
        document.documentElement.classList.add('theme-dark');
        document.querySelectorAll('[data-set-theme]').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-set-theme') === 'dark');
        });
      }
    } catch (_) {}

    initGalleries();
    updateAllMoneyText();
    renderTxTable('sobha');
    updateSimulator();
    initMap();
    renderCharts();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (compareChart) compareChart.resize();
        if (growthChart) growthChart.resize();
        if (mapInstance) mapInstance.invalidateSize();
      }, 150);
    });
  });
})();
