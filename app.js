// ============================================================================
// SHOUBRA CLINICS — OFFLINE-FIRST MEDICAL REFERENCE APPLICATION LOGIC
// Designed for Senior Physicians (60+) in Cairo, Egypt
// ============================================================================

(function () {
  'use strict';

  const STORAGE_KEY = 'shoubra_clinics_state_v1';
  const FONT_SCALES = [95, 100, 112, 125, 140]; // % root scale (95% keeps body >= 18.2px)

  const COMMON_DOSAGE_FORMS = [
    'Tablets',
    'Capsules',
    'SR Tablets',
    'IV/IM Vial',
    'IV/IM Ampoule',
    'Cream',
    'Ointment',
    'Gel',
    'Syrup',
    'Suspension',
    'Drops',
    'Sachets',
    'Suppositories',
    'Spray'
  ];

  // Default persisted state
  const defaultState = {
    fontScaleIndex: 1, // 100%
    specialty: 'all', // 'all' | 'surgery' | 'dermatology'
    sortMode: 'grouped', // 'grouped' | 'alpha'
    showGlobalSafety: false, // Hidden by default per clinical requirement
    favorites: [], // Array of medicine IDs
    favoriteCategories: [], // Array of favorite category IDs (custom or built-in)
    recentlyViewed: [], // Last 5 medicine IDs (most recent first)
    customCategories: [], // Categories added via "+ Add New Category"
    customMedicinesByCategory: {}, // { [categoryId]: [medicineObj, ...] }
    doctorNotes: {} // { [medicineId]: "note text" }
  };

  let state = loadState();

  // Ephemeral UI state (current screen & per-card expansions)
  let currentView = 'home'; // 'home' | 'category' | 'favorites' | 'search'
  let activeCategoryId = null;
  let activeDetailMedicineId = null;
  let newlyCreatedCategoryId = null;
  let expandedSafetySet = new Set();
  let selectedAddMedForms = new Set(['Tablets']);
  let addMedCategoryMode = 'existing'; // 'existing' | 'new'
  let toastTimer = null;

  // ==========================================================================
  // STORAGE & DATA HELPERS
  // ==========================================================================

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaultState();
      const parsed = JSON.parse(raw);
      return {
        fontScaleIndex:
          typeof parsed.fontScaleIndex === 'number' &&
          parsed.fontScaleIndex >= 0 &&
          parsed.fontScaleIndex < FONT_SCALES.length
            ? parsed.fontScaleIndex
            : 1,
        specialty: ['all', 'surgery', 'dermatology'].includes(parsed.specialty)
          ? parsed.specialty
          : 'all',
        sortMode: ['grouped', 'alpha'].includes(parsed.sortMode)
          ? parsed.sortMode
          : 'grouped',
        showGlobalSafety: Boolean(parsed.showGlobalSafety),
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        favoriteCategories: Array.isArray(parsed.favoriteCategories)
          ? parsed.favoriteCategories
          : [],
        recentlyViewed: Array.isArray(parsed.recentlyViewed)
          ? parsed.recentlyViewed.slice(0, 5)
          : [],
        customCategories: Array.isArray(parsed.customCategories)
          ? parsed.customCategories
          : [],
        customMedicinesByCategory:
          parsed.customMedicinesByCategory &&
          typeof parsed.customMedicinesByCategory === 'object'
            ? parsed.customMedicinesByCategory
            : {},
        doctorNotes:
          parsed.doctorNotes && typeof parsed.doctorNotes === 'object'
            ? parsed.doctorNotes
            : {}
      };
    } catch (e) {
      return cloneDefaultState();
    }
  }

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Graceful fallback if private browsing quota reached
    }
  }

  function getAllCategories() {
    const initial = window.SHOUBRA_INITIAL_CATEGORIES || [];
    const merged = [];

    initial.forEach((cat) => {
      const extraMeds = state.customMedicinesByCategory[cat.id] || [];
      merged.push({
        ...cat,
        isCustom: false,
        medicines: [...cat.medicines, ...extraMeds]
      });
    });

    state.customCategories.forEach((cat) => {
      const extraMeds = state.customMedicinesByCategory[cat.id] || [];
      merged.push({
        ...cat,
        isCustom: true,
        medicines: [...(cat.medicines || []), ...extraMeds]
      });
    });

    return merged;
  }

  function getAllMedicinesFlat() {
    const categories = getAllCategories();
    const list = [];
    categories.forEach((cat) => {
      cat.medicines.forEach((med) => {
        list.push({
          ...med,
          categoryId: cat.id,
          categoryTitle: cat.title
        });
      });
    });
    return list;
  }

  function findMedicineById(medId) {
    const all = getAllMedicinesFlat();
    return all.find((m) => m.id === medId) || null;
  }

  function findCategoryById(catId) {
    return getAllCategories().find((c) => c.id === catId) || null;
  }

  // Normalize ingredient string to dynamically cross-link same-ingredient Egyptian brands
  function normalizeIngredientKey(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/\(.*?\)/g, '')
      .replace(/\b\d+(\.\d+)?\s*(mg|g|mcg|iu|ml|%)\b/g, '')
      .replace(/[^a-z0-9+]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getCombinedAlternatives(med) {
    const baseAlts = Array.isArray(med.alternatives) ? [...med.alternatives] : [];
    const myIngKey = normalizeIngredientKey(med.activeIngredient);
    if (myIngKey.length >= 4) {
      const allMeds = getAllMedicinesFlat();
      allMeds.forEach((other) => {
        if (other.id === med.id) return;
        if (normalizeIngredientKey(other.activeIngredient) === myIngKey) {
          const alreadyListed = baseAlts.some((alt) =>
            alt.toLowerCase().includes(other.brandName.split('(')[0].trim().toLowerCase())
          );
          if (!alreadyListed) {
            baseAlts.unshift(other.brandName);
          }
        }
      });
    }
    return baseAlts;
  }

  // ==========================================================================
  // FORGIVING & PHONETIC SEARCH ENGINE (Handles Egyptian Drug Typos)
  // ==========================================================================

  function phoneticNormalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/ph/g, 'f')
      .replace(/^aug/g, 'og')
      .replace(/aug/g, 'og')
      .replace(/ck/g, 'k')
      .replace(/c(?=[eiy])/g, 's')
      .replace(/c/g, 'k')
      .replace(/z/g, 's')
      .replace(/y/g, 'i')
      .replace(/ee|ea/g, 'e')
      .replace(/oo|ou/g, 'o')
      .replace(/([a-z])\1+/g, '$1')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    if (Math.abs(a.length - b.length) > 3) return 99;

    const prev = new Array(b.length + 1);
    const curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;

    for (let i = 1; i <= a.length; i++) {
      curr[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }
    return prev[b.length];
  }

  function tokenFuzzyMatch(queryToken, targetText) {
    const cleanTarget = targetText.toLowerCase();
    if (cleanTarget.includes(queryToken)) return { matched: true, exact: true };

    const pQuery = phoneticNormalize(queryToken);
    const pTarget = phoneticNormalize(targetText);
    if (pQuery.length >= 3 && pTarget.includes(pQuery)) {
      return { matched: true, exact: false };
    }

    if (queryToken.length >= 4) {
      const targetWords = cleanTarget
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);
      const maxAllowedDist = queryToken.length >= 7 ? 2 : 1;

      for (const word of targetWords) {
        if (word.length < 3) continue;
        const prefixSlice = word.slice(0, Math.min(word.length, queryToken.length + 1));
        if (
          editDistance(queryToken, word) <= maxAllowedDist ||
          editDistance(queryToken, prefixSlice) <= 1
        ) {
          return { matched: true, exact: false };
        }
        const pWord = phoneticNormalize(word);
        if (pQuery.length >= 4 && editDistance(pQuery, pWord) <= 1) {
          return { matched: true, exact: false };
        }
      }
    }

    return { matched: false, exact: false };
  }

  function searchMedicines(rawQuery) {
    const q = String(rawQuery || '').trim().toLowerCase();
    if (!q) return [];

    const tokens = q.split(/\s+/).filter(Boolean);
    const allMeds = getAllMedicinesFlat();
    const results = [];

    allMeds.forEach((med) => {
      const alts = getCombinedAlternatives(med);
      const brandStr = med.brandName || '';
      const ingStr = med.activeIngredient || '';
      const catStr = `${med.categoryTitle || ''} ${med.subGroup || ''} ${(med.forms || []).join(' ')}`;

      let score = 0;
      let matchNote = '';
      let allTokensMatch = true;

      for (const tok of tokens) {
        const inBrand = tokenFuzzyMatch(tok, brandStr);
        const inIng = tokenFuzzyMatch(tok, ingStr);
        let matchedAltName = '';
        for (const alt of alts) {
          const altCheck = tokenFuzzyMatch(tok, alt);
          if (altCheck.matched) {
            matchedAltName = alt;
            break;
          }
        }
        const inCat = tokenFuzzyMatch(tok, catStr);

        if (inBrand.matched) {
          score += inBrand.exact ? 100 : 70;
          if (!inBrand.exact && !matchNote) matchNote = 'Close spelling match';
        } else if (inIng.matched) {
          score += inIng.exact ? 85 : 60;
          if (!inIng.exact && !matchNote) matchNote = 'Close ingredient match';
        } else if (matchedAltName) {
          score += 65;
          matchNote = `Same ingredient as: ${matchedAltName}`;
        } else if (inCat.matched) {
          score += 40;
        } else {
          allTokensMatch = false;
          break;
        }
      }

      if (allTokensMatch && score > 0) {
        if (brandStr.toLowerCase().startsWith(q)) score += 50;
        results.push({
          med,
          score,
          matchNote
        });
      }
    });

    results.sort((a, b) => b.score - a.score || a.med.brandName.localeCompare(b.med.brandName));
    return results;
  }

  // ==========================================================================
  // SVG CATEGORY ICONS (Clean High-Contrast Inline Icons)
  // ==========================================================================

  function getCategoryIconSvg(iconName) {
    const icons = {
      pill: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
      'shield-plus': '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>',
      flame: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
      bandage: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10.01h.01"/><path d="M10 14.01h.01"/><path d="M14 10.01h.01"/><path d="M14 14.01h.01"/><path d="M18 6v12"/><path d="M6 6v12"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>',
      droplet: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
      sparkles: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',
      feather: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/><line x1="17.5" x2="9" y1="15" y2="15"/></svg>',
      'heart-pulse': '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
      stomach: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v4a4 4 0 0 1-4 4H6a4 4 0 0 0-4 4v1a3 3 0 0 0 3 3h11a6 6 0 0 0 6-6v-2a6 6 0 0 0-6-6h-1"/></svg>',
      sun: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
      folder: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>'
    };
    return icons[iconName] || icons.folder;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getFormBadgeClass(form) {
    const lower = String(form).toLowerCase();
    if (
      lower.includes('vial') ||
      lower.includes('amp') ||
      lower.includes('syringe') ||
      lower.includes('infusion') ||
      lower.includes('pen')
    ) {
      return 'form-badge route-parenteral';
    }
    if (
      lower.includes('cream') ||
      lower.includes('ointment') ||
      lower.includes('gel') ||
      lower.includes('lotion') ||
      lower.includes('solution') ||
      lower.includes('spray') ||
      lower.includes('scrub')
    ) {
      return 'form-badge route-topical';
    }
    return 'form-badge';
  }

  // ==========================================================================
  // UI RENDERING: TEXT SCALE, SPECIALTY TABS, FAVORITES COUNT & RECENT STRIP
  // ==========================================================================

  function applyFontScale() {
    const scalePct = FONT_SCALES[state.fontScaleIndex] || 100;
    document.documentElement.style.fontSize = `${scalePct}%`;

    const readout = document.getElementById('fontResetBtn');
    const decBtn = document.getElementById('fontDecreaseBtn');
    const incBtn = document.getElementById('fontIncreaseBtn');

    if (readout) readout.textContent = `${scalePct}%`;
    if (decBtn) decBtn.disabled = state.fontScaleIndex <= 0;
    if (incBtn) incBtn.disabled = state.fontScaleIndex >= FONT_SCALES.length - 1;
  }

  function renderTopControls() {
    // Specialty tabs
    document.querySelectorAll('.specialty-tab').forEach((btn) => {
      const isMatch = btn.getAttribute('data-specialty') === state.specialty;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    // Favorites button count (favorite categories + favorite individual medicines)
    const validFavMedIds = state.favorites.filter((id) => Boolean(findMedicineById(id)));
    const validFavCatIds = state.favoriteCategories.filter((id) =>
      Boolean(findCategoryById(id))
    );
    const totalFavs = validFavMedIds.length + validFavCatIds.length;
    const favLabel = document.getElementById('favoritesBtnLabel');
    const favBtn = document.getElementById('favoritesNavBtn');
    if (favLabel) {
      favLabel.textContent = `My Favorites (${totalFavs})`;
    }
    if (favBtn) {
      favBtn.classList.toggle('active-view', currentView === 'favorites');
    }

    // Global safety toggles across views
    document.querySelectorAll('.btn-safety-switch').forEach((btn) => {
      btn.setAttribute('aria-pressed', state.showGlobalSafety ? 'true' : 'false');
      const textSpan = btn.querySelector('.safety-btn-text');
      if (textSpan) {
        textSpan.textContent = state.showGlobalSafety
          ? 'Safety / Contraindications: Showing'
          : 'Show Safety / Contraindications';
      }
    });

    renderRecentlyViewedBar();
  }

  function renderRecentlyViewedBar() {
    const container = document.getElementById('recentPillsContainer');
    if (!container) return;

    const recentMeds = state.recentlyViewed
      .map((id) => findMedicineById(id))
      .filter(Boolean)
      .slice(0, 5);

    if (recentMeds.length === 0) {
      container.innerHTML =
        '<span class="recent-empty-hint">Tap any medicine card to keep your last 5 viewed medicines here for 1-tap access.</span>';
      return;
    }

    container.innerHTML = recentMeds
      .map((med) => {
        const shortName = med.brandName.split('(')[0].trim();
        return `
          <button type="button" class="recent-pill" data-open-med="${escapeHtml(med.id)}">
            <span>&#128338;</span>
            <span>${escapeHtml(shortName)}</span>
          </button>
        `;
      })
      .join('');
  }

  function showToast(message) {
    const toast = document.getElementById('statusToast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  }

  // ==========================================================================
  // VIEW SWITCHING
  // ==========================================================================

  function switchView(targetView) {
    currentView = targetView;

    document.getElementById('homeView').hidden = targetView !== 'home';
    document.getElementById('categoryView').hidden = targetView !== 'category';
    document.getElementById('favoritesView').hidden = targetView !== 'favorites';
    document.getElementById('searchView').hidden = targetView !== 'search';

    renderTopControls();

    if (targetView === 'home') {
      renderHomeCategoryGrid();
    } else if (targetView === 'category') {
      renderActiveCategoryView();
    } else if (targetView === 'favorites') {
      renderFavoritesView();
    } else if (targetView === 'search') {
      renderSearchView();
    }
  }

  // ==========================================================================
  // VIEW 1: HOME CATEGORY GRID (2-Column + Specialty Priority + Add Card)
  // ==========================================================================

  function buildCategoryCardHtml(cat, isPrioritized, specialtyLabel) {
    const medCount = cat.medicines.length;
    const isFavCat = state.favoriteCategories.includes(cat.id);
    const sampleNames = cat.medicines
      .slice(0, 3)
      .map((m) => m.brandName.split('(')[0].trim())
      .join(', ');

    const favBadge = isFavCat
      ? '<span class="fav-cat-tag">&#9733; Favorite Category</span>'
      : '';
    const priorityBadge = isPrioritized
      ? `<span class="priority-tag">&#9733; Priority for ${escapeHtml(specialtyLabel)}</span>`
      : '';
    const customBadge = cat.isCustom
      ? '<span class="custom-cat-tag">Custom Category</span>'
      : '';

    const cardHighlightClass = isFavCat
      ? 'fav-cat-highlight'
      : isPrioritized
      ? 'priority-highlight'
      : '';

    return `
      <article class="category-card ${cardHighlightClass}">
        <button
          type="button"
          class="cat-card-open-area"
          data-open-category="${escapeHtml(cat.id)}"
          aria-label="Open category ${escapeHtml(cat.title)}"
        >
          <div>${favBadge}${priorityBadge}${customBadge}</div>
          <div class="cat-card-top">
            <div class="cat-title-wrap">
              <span class="cat-icon-badge" aria-hidden="true">
                ${getCategoryIconSvg(cat.icon)}
              </span>
              <h2 class="cat-card-title">${escapeHtml(cat.title)}</h2>
            </div>
            <span class="cat-count-pill">${medCount} ${medCount === 1 ? 'Medicine' : 'Medicines'}</span>
          </div>
          <p class="cat-card-subtitle">${escapeHtml(cat.subtitle || 'Egyptian commercial brands & substitutes')}</p>
        </button>
        <div class="cat-card-footer">
          <span class="cat-sample-drugs">
            ${sampleNames ? `Includes: ${escapeHtml(sampleNames)}...` : 'Tap to open or add medicines'}
          </span>
          <div class="cat-footer-actions">
            <button
              type="button"
              class="btn-fav-cat ${isFavCat ? 'is-saved' : ''}"
              data-toggle-fav-cat="${escapeHtml(cat.id)}"
              aria-pressed="${isFavCat ? 'true' : 'false'}"
            >
              <span aria-hidden="true">${isFavCat ? '&#9733;' : '&#9734;'}</span>
              <span>${isFavCat ? 'Favorite' : 'Fav'}</span>
            </button>
            <button
              type="button"
              class="cat-card-open-area"
              style="width:auto;"
              data-open-category="${escapeHtml(cat.id)}"
            >
              <span class="cat-open-cue">Open &rarr;</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function buildAddMedicineGridCardHtml() {
    return `
      <button type="button" class="category-card category-card-add" id="gridAddMedicineCardBtn">
        <span class="add-card-plus" aria-hidden="true">+</span>
        <span class="add-card-title">+ Add New Medicine</span>
        <span class="add-card-desc">
          New brand from a medical rep? Add it under any existing category or create a new custom category in one step.
        </span>
      </button>
    `;
  }

  function buildAddCategoryCardHtml(asFavorite = false) {
    if (asFavorite) {
      return `
        <button type="button" class="category-card category-card-add" data-open-add-fav-cat="true">
          <span class="add-card-plus" aria-hidden="true">+</span>
          <span class="add-card-title">+ Add Custom Favorite Category</span>
          <span class="add-card-desc">
            Create your own custom clinic category (e.g., Post-Op Kit or Go-To Routine) and pin it to Favorites.
          </span>
        </button>
      `;
    }
    return `
      <button type="button" class="category-card category-card-add" id="gridAddCategoryCardBtn">
        <span class="add-card-plus" aria-hidden="true">+</span>
        <span class="add-card-title">+ Add New Category</span>
        <span class="add-card-desc">
          Create a custom favorite category or auto-populate antihypertensives, antidiabetics, muscle relaxants &amp; more.
        </span>
      </button>
    `;
  }

  function renderHomeCategoryGrid() {
    const container = document.getElementById('categoryGridContainer');
    const heading = document.getElementById('homeHeading');
    const subheading = document.getElementById('homeSubheading');
    if (!container) return;

    const allCats = getAllCategories();
    const favCats = state.favoriteCategories
      .map((id) => allCats.find((c) => c.id === id))
      .filter(Boolean);

    const favSectionHtml =
      favCats.length > 0
        ? `
        <div class="fav-section-block">
          <div class="favorite-group-header">
            <span>&#9733; My Favorite Categories (${favCats.length})</span>
            <button type="button" class="btn btn-utility" data-open-add-fav-cat="true">
              + Add Custom Favorite Category
            </button>
          </div>
          <div class="category-grid">
            ${favCats.map((cat) => buildCategoryCardHtml(cat, false, '')).join('')}
          </div>
        </div>
      `
        : '';

    if (state.specialty === 'all') {
      heading.textContent = 'All Therapeutic Categories';
      subheading.textContent =
        'Tap any category card below to view Egyptian commercial brand names, active ingredients, and substitutes.';

      const remainingCats = allCats.filter(
        (c) => !state.favoriteCategories.includes(c.id)
      );
      const cardsHtml = remainingCats
        .map((cat) => buildCategoryCardHtml(cat, false, ''))
        .join('');

      container.innerHTML = `
        ${favSectionHtml}
        ${favCats.length > 0 ? '<h2 class="secondary-group-header">All Clinic Categories</h2>' : ''}
        <div class="category-grid">
          ${cardsHtml}
          ${buildAddMedicineGridCardHtml()}
          ${buildAddCategoryCardHtml(false)}
        </div>
      `;
      return;
    }

    const specialtyLabel =
      state.specialty === 'surgery' ? 'General Surgery' : 'Dermatology';
    heading.textContent = `${specialtyLabel} — Clinic Reference`;
    subheading.textContent = `Categories most frequently prescribed in ${specialtyLabel} are highlighted at the top; all other clinic categories remain below.`;

    const nonFavCats = allCats.filter(
      (c) => !state.favoriteCategories.includes(c.id)
    );
    const priorityCats = nonFavCats.filter((c) =>
      (c.specialties || []).includes(state.specialty)
    );
    const otherCats = nonFavCats.filter(
      (c) => !(c.specialties || []).includes(state.specialty)
    );

    const priorityHtml = priorityCats
      .map((cat) => buildCategoryCardHtml(cat, true, specialtyLabel))
      .join('');
    const otherHtml = otherCats
      .map((cat) => buildCategoryCardHtml(cat, false, specialtyLabel))
      .join('');

    container.innerHTML = `
      ${favSectionHtml}
      <div class="priority-group-header">
        <span>&#9733; Highlighted for ${escapeHtml(specialtyLabel)} (${priorityCats.length} Categories)</span>
      </div>
      <div class="category-grid">
        ${priorityHtml}
      </div>

      <h2 class="secondary-group-header">Other Available Clinic Categories</h2>
      <div class="category-grid">
        ${otherHtml}
        ${buildAddMedicineGridCardHtml()}
        ${buildAddCategoryCardHtml(false)}
      </div>
    `;
  }

  // ==========================================================================
  // SHARED MEDICINE CARD BUILDER (Category View, Favorites View & Search View)
  // ==========================================================================

  function buildMedicineCardHtml(med, options = {}) {
    const isSaved = state.favorites.includes(med.id);
    const alternatives = getCombinedAlternatives(med);
    const isSafetyOpen = state.showGlobalSafety || expandedSafetySet.has(med.id);
    const savedNote = (state.doctorNotes[med.id] || '').trim();

    const formsBadgesHtml = (med.forms || [])
      .map((f) => `<span class="${getFormBadgeClass(f)}">${escapeHtml(f)}</span>`)
      .join('');

    const categoryBadgeHtml = options.showCategoryBadge && med.categoryTitle
      ? `<span class="meta-pill">${escapeHtml(med.categoryTitle)}</span>`
      : '';

    const customMedBadge = med.isDoctorAdded
      ? '<span class="meta-pill">Doctor Added</span>'
      : '';

    const noteBadge = savedNote
      ? '<span class="meta-pill note-pill">&#9998; Personal Note Saved</span>'
      : '';

    const matchBadge = options.matchNote
      ? `<span class="meta-pill match-reason-pill">${escapeHtml(options.matchNote)}</span>`
      : '';

    const safetyButtonLabel = isSafetyOpen
      ? 'Hide Safety / Contraindications &#9652;'
      : 'Show Safety / Contraindications &#9662;';

    return `
      <article class="medicine-card" data-med-card="${escapeHtml(med.id)}">
        <div class="med-card-main-row">
          <button
            type="button"
            class="med-card-clickable"
            data-open-med="${escapeHtml(med.id)}"
            aria-label="Open dosing and details for ${escapeHtml(med.brandName)}"
          >
            <div class="med-brand-line">
              <span class="med-brand-name">${escapeHtml(med.brandName)}</span>
              ${categoryBadgeHtml}
              ${customMedBadge}
              ${noteBadge}
              ${matchBadge}
            </div>
            <p class="med-ingredient-line">${escapeHtml(med.activeIngredient)}</p>
            <div class="badges-row">
              ${formsBadgesHtml}
            </div>
          </button>

          <button
            type="button"
            class="btn-star-card ${isSaved ? 'is-saved' : ''}"
            data-toggle-fav="${escapeHtml(med.id)}"
            aria-pressed="${isSaved ? 'true' : 'false'}"
          >
            <span aria-hidden="true">${isSaved ? '&#9733;' : '&#9734;'}</span>
            <span>${isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        <div class="med-inline-alternatives">
          <span class="drawer-label">
            &#8644; Local Egyptian Substitutes (Same Active Ingredient):
          </span>
          <div class="alternatives-pills">
            ${
              alternatives.length > 0
                ? alternatives
                    .map((a) => `<span class="alt-pill">${escapeHtml(a)}</span>`)
                    .join('')
                : '<span class="alt-empty-inline">None listed yet</span>'
            }
            <button
              type="button"
              class="btn-add-sub-pill"
              data-add-same-ingredient="${escapeHtml(med.id)}"
            >
              + Add New Brand
            </button>
          </div>
        </div>

        <div class="med-card-actions-bar">
          <button
            type="button"
            class="btn-card-subaction ${isSafetyOpen ? 'safety-btn-open' : ''}"
            data-toggle-safety="${escapeHtml(med.id)}"
            aria-expanded="${isSafetyOpen ? 'true' : 'false'}"
          >
            ${safetyButtonLabel}
          </button>

          <button
            type="button"
            class="btn-card-details-link"
            data-open-med="${escapeHtml(med.id)}"
          >
            Dosing &amp; Details &rarr;
          </button>
        </div>

        ${
          isSafetyOpen
            ? `
          <div class="med-drawer-safety">
            <span class="drawer-label">Safety, Renal &amp; Pregnancy Contraindications:</span>
            <div>${escapeHtml(med.contraindications || 'No special contraindications recorded. Verify individual renal/hepatic status.')}</div>
          </div>
        `
            : ''
        }

        ${
          savedNote
            ? `
          <div class="med-drawer-note">
            <strong>Doctor&rsquo;s Personal Note:</strong> ${escapeHtml(savedNote)}
          </div>
        `
            : ''
        }
      </article>
    `;
  }

  // ==========================================================================
  // VIEW 2: CATEGORY DETAIL VIEW
  // ==========================================================================

  function openCategory(catId) {
    const cat = findCategoryById(catId);
    if (!cat) return;
    activeCategoryId = catId;

    // Clear active search text if navigating into a category
    const searchInput = document.getElementById('medicineSearchInput');
    if (searchInput && searchInput.value.trim() !== '') {
      searchInput.value = '';
    }

    switchView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderActiveCategoryView() {
    const cat = findCategoryById(activeCategoryId);
    if (!cat) {
      switchView('home');
      return;
    }

    document.getElementById('activeCategoryTitle').textContent = cat.title;
    document.getElementById('activeCategorySubtitle').textContent =
      `${cat.subtitle || ''} • ${cat.medicines.length} ${cat.medicines.length === 1 ? 'Medicine' : 'Medicines'} in Egypt`;

    // Badges & Category Favorite Toggle
    const isFavCat = state.favoriteCategories.includes(cat.id);
    const activeCatFavBtn = document.getElementById('toggleActiveCatFavBtn');
    if (activeCatFavBtn) {
      activeCatFavBtn.classList.toggle('active-view', isFavCat);
      activeCatFavBtn.setAttribute('aria-pressed', isFavCat ? 'true' : 'false');
      activeCatFavBtn.innerHTML = isFavCat
        ? '<span class="star-glyph" aria-hidden="true">&#9733;</span><span>Favorite Category (Saved)</span>'
        : '<span class="star-glyph" aria-hidden="true">&#9734;</span><span>Save Category to Favorites</span>';
    }

    const badgesEl = document.getElementById('activeCategoryBadges');
    const specBadges = [];
    if (isFavCat) {
      specBadges.push('<span class="fav-cat-tag">&#9733; Favorite Category</span>');
    }
    (cat.specialties || []).forEach((sp) => {
      specBadges.push(
        sp === 'surgery'
          ? '<span class="priority-tag">General Surgery</span>'
          : '<span class="priority-tag">Dermatology</span>'
      );
    });
    if (cat.isCustom) {
      specBadges.push('<span class="custom-cat-tag">Custom Added Category</span>');
    }
    badgesEl.innerHTML = specBadges.join(' ');

    // Sort buttons state
    document
      .getElementById('sortGroupedBtn')
      .classList.toggle('active', state.sortMode === 'grouped');
    document
      .getElementById('sortAlphaBtn')
      .classList.toggle('active', state.sortMode === 'alpha');

    const container = document.getElementById('categoryMedicinesContainer');
    const bottomAddButtonHtml = `
      <button
        type="button"
        class="add-med-bottom-card"
        data-open-add-med-cat="${escapeHtml(cat.id)}"
      >
        <span>+ Add Another Medicine to &ldquo;${escapeHtml(cat.title)}&rdquo;</span>
      </button>
    `;

    if (cat.medicines.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box">
          <h2 class="empty-state-title">No Medicines Added Yet</h2>
          <p class="empty-state-text">
            Tap below or above to manually add your preferred Egyptian commercial brands to this category.
          </p>
          <button
            type="button"
            class="btn btn-primary"
            data-open-add-med-cat="${escapeHtml(cat.id)}"
          >
            + Add Medicine to &ldquo;${escapeHtml(cat.title)}&rdquo;
          </button>
        </div>
      `;
      return;
    }

    if (state.sortMode === 'alpha') {
      const sorted = [...cat.medicines].sort((a, b) =>
        a.brandName.localeCompare(b.brandName)
      );
      container.innerHTML = `
        <div class="medicines-cards-stack">
          ${sorted.map((m) => buildMedicineCardHtml(m)).join('')}
        </div>
        ${bottomAddButtonHtml}
      `;
    } else {
      // Grouped by pharmacological sub-type
      const groupsMap = new Map();
      cat.medicines.forEach((m) => {
        const gName = m.subGroup || 'General Category Medicines';
        if (!groupsMap.has(gName)) groupsMap.set(gName, []);
        groupsMap.get(gName).push(m);
      });

      let html = '';
      groupsMap.forEach((meds, groupTitle) => {
        html += `
          <div class="med-subgroup-block">
            <h2 class="med-subgroup-heading">${escapeHtml(groupTitle)}</h2>
            <div class="medicines-cards-stack">
              ${meds.map((m) => buildMedicineCardHtml(m)).join('')}
            </div>
          </div>
        `;
      });
      container.innerHTML = html + bottomAddButtonHtml;
    }
  }

  // ==========================================================================
  // VIEW 3: MY FAVORITES VIEW
  // ==========================================================================

  function renderFavoritesView() {
    const container = document.getElementById('favoritesListContainer');
    const allCats = getAllCategories();
    const favCats = state.favoriteCategories
      .map((id) => allCats.find((c) => c.id === id))
      .filter(Boolean);
    const favMeds = state.favorites
      .map((id) => findMedicineById(id))
      .filter(Boolean);

    const favCatsHtml = `
      <div class="fav-section-block">
        <div class="favorite-group-header">
          <span>&#9733; My Favorite Categories (${favCats.length})</span>
        </div>
        <div class="category-grid">
          ${favCats.map((cat) => buildCategoryCardHtml(cat, false, '')).join('')}
          ${buildAddCategoryCardHtml(true)}
        </div>
      </div>
    `;

    let favMedsHtml = '';
    if (favMeds.length === 0) {
      favMedsHtml = `
        <h2 class="secondary-group-header">&#9733; Starred Individual Medicines (0)</h2>
        <div class="empty-state-box">
          <h3 class="empty-state-title">No Individual Medicines Starred Yet</h3>
          <p class="empty-state-text">
            While browsing any category, tap the <strong>&ldquo;&#9734; Save&rdquo;</strong> button on the right side of any medicine card to keep individual prescriptions here as well.
          </p>
          <button type="button" class="btn btn-primary" id="emptyFavBrowseBtn">
            &larr; Browse Medicine Categories
          </button>
        </div>
      `;
    } else {
      favMedsHtml = `
        <h2 class="secondary-group-header">&#9733; Starred Individual Medicines (${favMeds.length})</h2>
        <div class="medicines-cards-stack">
          ${favMeds.map((m) => buildMedicineCardHtml(m, { showCategoryBadge: true })).join('')}
        </div>
      `;
    }

    container.innerHTML = favCatsHtml + favMedsHtml;

    const browseBtn = document.getElementById('emptyFavBrowseBtn');
    if (browseBtn) {
      browseBtn.addEventListener('click', () => switchView('home'));
    }
  }

  // ==========================================================================
  // VIEW 4: FORGIVING SEARCH VIEW
  // ==========================================================================

  function renderSearchView() {
    const input = document.getElementById('medicineSearchInput');
    const rawQuery = input ? input.value.trim() : '';

    if (!rawQuery) {
      switchView(activeCategoryId ? 'category' : 'home');
      return;
    }

    const matches = searchMedicines(rawQuery);
    document.getElementById('searchHeading').textContent =
      `Search Results for "${rawQuery}" (${matches.length})`;
    document.getElementById('searchSubheading').textContent =
      'Matches commercial brand names, active ingredients, local substitutes, and approximate spellings.';

    const container = document.getElementById('searchResultsContainer');
    if (matches.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box">
          <h2 class="empty-state-title">No Direct Medicine Found for &ldquo;${escapeHtml(rawQuery)}&rdquo;</h2>
          <p class="empty-state-text">
            You can manually add <strong>&ldquo;${escapeHtml(rawQuery)}&rdquo;</strong> as a medicine under any category, or create a new therapeutic category:
          </p>
          <div class="empty-state-actions">
            <button type="button" class="btn btn-primary" id="searchAddMedPromptBtn">
              + Add &ldquo;${escapeHtml(rawQuery)}&rdquo; as a Medicine
            </button>
            <button type="button" class="btn btn-teal-outline" id="searchCreateCatPromptBtn">
              + Add &ldquo;${escapeHtml(rawQuery)}&rdquo; as a New Category
            </button>
          </div>
        </div>
      `;
      const addMedBtn = document.getElementById('searchAddMedPromptBtn');
      if (addMedBtn) {
        addMedBtn.addEventListener('click', () => {
          openAddMedicineModal(activeCategoryId, rawQuery);
        });
      }
      const createBtn = document.getElementById('searchCreateCatPromptBtn');
      if (createBtn) {
        createBtn.addEventListener('click', () => {
          openAddCategoryModal(rawQuery);
        });
      }
      return;
    }

    container.innerHTML = `
      <div class="medicines-cards-stack">
        ${matches
          .map((item) =>
            buildMedicineCardHtml(item.med, {
              showCategoryBadge: true,
              matchNote: item.matchNote
            })
          )
          .join('')}
      </div>
    `;
  }

  function refreshCurrentView() {
    renderTopControls();
    if (currentView === 'home') renderHomeCategoryGrid();
    else if (currentView === 'category') renderActiveCategoryView();
    else if (currentView === 'favorites') renderFavoritesView();
    else if (currentView === 'search') renderSearchView();
  }

  // ==========================================================================
  // FAVORITES & RECENTLY VIEWED ACTIONS
  // ==========================================================================

  function toggleFavorite(medId) {
    const idx = state.favorites.indexOf(medId);
    let added = false;
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
    } else {
      state.favorites.unshift(medId);
      added = true;
    }
    saveState();
    refreshCurrentView();
    if (activeDetailMedicineId === medId) {
      syncDetailModalFavoriteButton(medId);
    }
    const med = findMedicineById(medId);
    if (med) {
      showToast(
        added
          ? `★ Saved "${med.brandName}" to My Favorites.`
          : `Removed "${med.brandName}" from My Favorites.`
      );
    }
  }

  function toggleFavoriteCategory(catId) {
    const cat = findCategoryById(catId);
    if (!cat) return;
    const idx = state.favoriteCategories.indexOf(catId);
    let added = false;
    if (idx >= 0) {
      state.favoriteCategories.splice(idx, 1);
    } else {
      state.favoriteCategories.unshift(catId);
      added = true;
    }
    saveState();
    refreshCurrentView();
    showToast(
      added
        ? `★ Pinned "${cat.title}" to My Favorite Categories.`
        : `Removed "${cat.title}" from Favorite Categories.`
    );
  }

  function recordRecentlyViewed(medId) {
    state.recentlyViewed = [
      medId,
      ...state.recentlyViewed.filter((id) => id !== medId)
    ].slice(0, 5);
    saveState();
    renderRecentlyViewedBar();
  }

  // ==========================================================================
  // MODAL 1: MEDICINE DETAIL MODAL & DOCTOR PERSONAL NOTE
  // ==========================================================================

  function openMedicineDetailModal(medId) {
    const med = findMedicineById(medId);
    if (!med) return;

    activeDetailMedicineId = medId;
    recordRecentlyViewed(medId);

    document.getElementById('detailCategoryCrumb').textContent =
      `${med.categoryTitle}${med.subGroup ? ' • ' + med.subGroup : ''}`;
    document.getElementById('detailBrandTitle').textContent = med.brandName;
    document.getElementById('detailActiveIngredient').textContent =
      `Active Ingredient: ${med.activeIngredient}`;

    // Forms & Strengths
    document.getElementById('detailFormsBadges').innerHTML = (med.forms || [])
      .map((f) => `<span class="${getFormBadgeClass(f)}">${escapeHtml(f)}</span>`)
      .join('');
    document.getElementById('detailStrengthsText').textContent =
      med.strengths || (med.forms || []).join(', ');

    // Adult Dosing
    document.getElementById('detailDosingText').textContent =
      med.adultDosing || 'Standard adult clinical regimen per indication.';

    // Alternatives
    const alts = getCombinedAlternatives(med);
    const altsContainer = document.getElementById('detailAlternativesList');
    if (alts.length > 0) {
      altsContainer.innerHTML = alts
        .map((a) => `<span class="alt-pill">${escapeHtml(a)}</span>`)
        .join('');
    } else {
      altsContainer.innerHTML =
        '<span class="detail-helper-text">No commercial duplicate recorded yet.</span>';
    }

    // Safety / Contraindications (respect global toggle default)
    document.getElementById('detailSafetyText').textContent =
      med.contraindications || 'Verify patient renal, hepatic, and allergy history.';
    const safetyBox = document.getElementById('detailSafetyBox');
    const safetyBtn = document.getElementById('detailSafetyToggleBtn');
    const shouldShowSafety = state.showGlobalSafety || expandedSafetySet.has(medId);
    safetyBox.hidden = !shouldShowSafety;
    safetyBtn.textContent = shouldShowSafety
      ? 'Hide Safety Warnings'
      : 'Show Safety Warnings';

    // Doctor's Personal Note
    document.getElementById('doctorNoteInput').value =
      state.doctorNotes[medId] || '';
    document.getElementById('noteSavedStatus').textContent = '';

    syncDetailModalFavoriteButton(medId);

    const modal = document.getElementById('medicineDetailModal');
    modal.hidden = false;
    document.getElementById('closeDetailTopBtn').focus();
  }

  function syncDetailModalFavoriteButton(medId) {
    const btn = document.getElementById('detailFavoriteBtn');
    if (!btn) return;
    const isSaved = state.favorites.includes(medId);
    btn.classList.toggle('is-saved', isSaved);
    btn.innerHTML = isSaved
      ? '&#9733; Saved in My Favorites (Tap to Remove)'
      : '&#9734; Save to My Favorites';
  }

  function closeMedicineDetailModal() {
    document.getElementById('medicineDetailModal').hidden = true;
    activeDetailMedicineId = null;
  }

  // ==========================================================================
  // MODAL 2: SMART "+ ADD NEW CATEGORY" (3-STEP ASSISTED FLOW)
  // ==========================================================================

  function isLibraryCategoryAlreadyAdded(libEntry) {
    const existing = getAllCategories();
    return existing.some(
      (c) =>
        c.libraryKey === libEntry.key ||
        c.title.toLowerCase() === libEntry.title.toLowerCase()
    );
  }

  function openAddCategoryModal(prefillText = '', precheckFavorite = false) {
    const modal = document.getElementById('addCategoryModal');
    const input = document.getElementById('newCategoryQueryInput');
    const favCheck = document.getElementById('newCategoryFavCheck');
    const modalTitle = document.getElementById('addCategoryTitle');
    const valMsg = document.getElementById('step1ValidationMsg');

    showAddCategoryStep(1);
    input.value = prefillText;
    if (favCheck) favCheck.checked = Boolean(precheckFavorite);
    if (modalTitle) {
      modalTitle.textContent = precheckFavorite
        ? 'Add Custom Favorite Category'
        : 'Add New Medicine Category';
    }
    valMsg.hidden = true;

    // Render quick suggestion chips
    const chipsContainer = document.getElementById('categorySuggestionChips');
    const library = window.EGYPTIAN_CATEGORY_LIBRARY || [];
    chipsContainer.innerHTML = library
      .map((entry) => {
        const added = isLibraryCategoryAlreadyAdded(entry);
        return `
          <button
            type="button"
            class="suggestion-chip ${added ? 'already-added' : ''}"
            data-chip-key="${escapeHtml(entry.key)}"
          >
            ${escapeHtml(entry.chipLabel || entry.title)}${added ? ' (In Grid)' : ''}
          </button>
        `;
      })
      .join('');

    modal.hidden = false;
    setTimeout(() => input.focus(), 50);
  }

  function closeAddCategoryModal() {
    document.getElementById('addCategoryModal').hidden = true;
  }

  function showAddCategoryStep(stepNumber) {
    document.getElementById('addCatStep1').hidden = stepNumber !== 1;
    document.getElementById('addCatStep2').hidden = stepNumber !== 2;
    document.getElementById('addCatStep3').hidden = stepNumber !== 3;
    document.getElementById('addCategoryStepBadge').textContent =
      `Step ${stepNumber} of 3`;
  }

  function rankLibraryMatches(rawQuery) {
    const q = String(rawQuery || '').trim().toLowerCase();
    const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
    const library = window.EGYPTIAN_CATEGORY_LIBRARY || [];
    const scored = [];

    library.forEach((entry) => {
      let score = 0;
      const titleLower = entry.title.toLowerCase();
      const chipLower = (entry.chipLabel || '').toLowerCase();

      if (titleLower === q || chipLower === q || entry.key === q) {
        score += 200;
      } else if (titleLower.includes(q) || chipLower.includes(q)) {
        score += 130;
      }

      const haystackWords = [
        entry.title,
        entry.chipLabel || '',
        entry.subtitle || '',
        ...(entry.keywords || []),
        ...(entry.medicines || []).map((m) => `${m.brandName} ${m.activeIngredient}`)
      ].join(' ');

      tokens.forEach((tok) => {
        for (const kw of entry.keywords || []) {
          if (kw.toLowerCase() === tok) score += 95;
          else if (kw.toLowerCase().includes(tok) || tok.includes(kw.toLowerCase())) score += 65;
          else if (tok.length >= 4 && editDistance(tok, kw.toLowerCase()) <= 2) score += 55;
        }
        const fuzzy = tokenFuzzyMatch(tok, haystackWords);
        if (fuzzy.matched) {
          score += fuzzy.exact ? 50 : 35;
        }
      });

      if (score > 0) {
        scored.push({ entry, score });
      }
    });

    scored.sort((a, b) => b.score - a.score);
    return scored;
  }

  function proceedToStep2FromQuery(rawInput, directChipKey = null) {
    const library = window.EGYPTIAN_CATEGORY_LIBRARY || [];
    const valMsg = document.getElementById('step1ValidationMsg');
    const cleaned = String(rawInput || '').trim();

    if (!directChipKey && !cleaned) {
      valMsg.textContent =
        'Please type a medicine type or tap one of the clinical suggestion chips below.';
      valMsg.hidden = false;
      return;
    }
    valMsg.hidden = true;

    let candidates = [];
    let isExactChip = false;

    if (directChipKey) {
      const found = library.find((e) => e.key === directChipKey);
      if (found) {
        candidates = [{ entry: found, score: 300 }];
        isExactChip = true;
      }
    } else {
      candidates = rankLibraryMatches(cleaned).slice(0, 4);
    }

    const heading = document.getElementById('step2PromptHeading');
    const subtext = document.getElementById('step2PromptSubtext');
    const listContainer = document.getElementById('step2CandidatesContainer');

    if (isExactChip) {
      heading.textContent = 'Confirm Medical Category to Add';
      subtext.textContent =
        'Tap the card below to fetch and save authentic Egyptian market medicines to your Home Grid:';
    } else if (candidates.length > 0 && candidates[0].score >= 190) {
      heading.textContent = `Confirm Standardized Category for "${cleaned}"`;
      subtext.textContent =
        'Tap below to populate widely available Egyptian pharmacy brands automatically:';
    } else if (candidates.length > 0) {
      heading.textContent = `Did you mean one of these medical categories for "${cleaned}"?`;
      subtext.textContent =
        'Select the closest standardized clinical category below to auto-populate 6–8 Egyptian market medicines, or create a blank custom category:';
    } else {
      heading.textContent = `No Pre-Built Preset Matched "${cleaned}"`;
      subtext.textContent =
        'You can create your custom category right now, or choose one of our popular Egyptian pharmacy categories below:';
      candidates = library.slice(0, 3).map((entry) => ({ entry, score: 10 }));
    }

    let cardsHtml = candidates
      .map(({ entry }) => {
        const alreadyExists = isLibraryCategoryAlreadyAdded(entry);
        const sampleBrands = entry.medicines
          .slice(0, 5)
          .map((m) => m.brandName.split('(')[0].trim())
          .join(', ');

        return `
          <button
            type="button"
            class="clarify-card"
            data-confirm-lib-key="${escapeHtml(entry.key)}"
          >
            <span class="clarify-card-title">
              ${escapeHtml(entry.title)}
              ${alreadyExists ? ' (Already in Grid — Tap to Open)' : ''}
            </span>
            <span class="clarify-card-sub">${escapeHtml(entry.subtitle)}</span>
            <span class="clarify-card-preview">
              &#10003; Auto-fetches ${entry.medicines.length} Egyptian medicines: ${escapeHtml(sampleBrands)}...
            </span>
          </button>
        `;
      })
      .join('');

    if (!isExactChip && cleaned.length >= 2) {
      const formattedCustomName =
        cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
      cardsHtml += `
        <button
          type="button"
          class="clarify-card"
          data-confirm-custom-title="${escapeHtml(formattedCustomName)}"
        >
          <span class="clarify-card-title">
            Create Custom Category: &ldquo;${escapeHtml(formattedCustomName)}&rdquo;
          </span>
          <span class="clarify-card-sub">
            Creates a custom category with your exact title so you can add specific commercial brands manually.
          </span>
          <span class="clarify-card-preview">
            + Create Custom Category &rarr;
          </span>
        </button>
      `;
    }

    listContainer.innerHTML = cardsHtml;
    showAddCategoryStep(2);
  }

  function shouldMarkNewCategoryFavorite() {
    const favCheck = document.getElementById('newCategoryFavCheck');
    return Boolean(favCheck && favCheck.checked);
  }

  function finalizeLibraryCategoryAddition(libKey) {
    const library = window.EGYPTIAN_CATEGORY_LIBRARY || [];
    const entry = library.find((e) => e.key === libKey);
    if (!entry) return;

    const markFav = shouldMarkNewCategoryFavorite();

    // Check if already exists
    const existing = getAllCategories().find(
      (c) =>
        c.libraryKey === entry.key ||
        c.title.toLowerCase() === entry.title.toLowerCase()
    );
    if (existing) {
      if (markFav && !state.favoriteCategories.includes(existing.id)) {
        state.favoriteCategories.unshift(existing.id);
        saveState();
      }
      closeAddCategoryModal();
      openCategory(existing.id);
      showToast(
        markFav
          ? `★ Pinned "${existing.title}" to Favorite Categories.`
          : `Opened existing category: "${existing.title}".`
      );
      return;
    }

    const newCatId = `cat-custom-${entry.key}-${Date.now()}`;
    const clonedMedicines = entry.medicines.map((m, idx) => ({
      ...m,
      id: `${m.id}-${Date.now()}-${idx}`
    }));

    const newCategory = {
      id: newCatId,
      libraryKey: entry.key,
      title: entry.title,
      subtitle: entry.subtitle,
      specialties:
        state.specialty !== 'all' && !entry.specialties.includes(state.specialty)
          ? [...entry.specialties, state.specialty]
          : entry.specialties,
      icon: 'folder',
      medicines: clonedMedicines
    };

    state.customCategories.push(newCategory);
    if (markFav && !state.favoriteCategories.includes(newCatId)) {
      state.favoriteCategories.unshift(newCatId);
    }
    saveState();

    newlyCreatedCategoryId = newCatId;
    renderStep3Confirmation(newCategory, markFav);
    refreshCurrentView();
  }

  function finalizeCustomBlankCategory(customTitle) {
    const cleanedTitle = String(customTitle || '').trim();
    if (!cleanedTitle) {
      const valMsg = document.getElementById('step1ValidationMsg');
      valMsg.textContent = 'Please enter a name for your custom category first.';
      valMsg.hidden = false;
      return;
    }

    const markFav = shouldMarkNewCategoryFavorite();
    const formattedTitle =
      cleanedTitle.charAt(0).toUpperCase() + cleanedTitle.slice(1);

    const existing = getAllCategories().find(
      (c) => c.title.toLowerCase() === formattedTitle.toLowerCase()
    );
    if (existing) {
      if (markFav && !state.favoriteCategories.includes(existing.id)) {
        state.favoriteCategories.unshift(existing.id);
        saveState();
      }
      closeAddCategoryModal();
      openCategory(existing.id);
      showToast(
        markFav
          ? `★ Pinned "${existing.title}" to Favorite Categories.`
          : `Opened "${existing.title}".`
      );
      return;
    }

    const newCatId = `cat-custom-manual-${Date.now()}`;
    const specs = state.specialty === 'all' ? ['surgery', 'dermatology'] : [state.specialty];

    const newCategory = {
      id: newCatId,
      title: formattedTitle,
      subtitle: markFav
        ? 'Doctor’s Favorite Custom Category — Add your go-to clinic brands anytime'
        : 'Custom Doctor Category — Add your preferred Egyptian brands anytime',
      specialties: specs,
      icon: 'folder',
      medicines: []
    };

    state.customCategories.push(newCategory);
    if (markFav && !state.favoriteCategories.includes(newCatId)) {
      state.favoriteCategories.unshift(newCatId);
    }
    saveState();

    newlyCreatedCategoryId = newCatId;
    renderStep3Confirmation(newCategory, markFav);
    refreshCurrentView();
  }

  function renderStep3Confirmation(categoryObj, markedFavorite = false) {
    const heading = document.getElementById('step3SuccessHeading');
    const subtext = document.getElementById('step3SuccessSubtext');
    const preview = document.getElementById('step3PopulatedPreview');
    const favNote = markedFavorite ? ' & Pinned to ★ My Favorites' : '';

    if (categoryObj.medicines.length > 0) {
      heading.textContent = `"${categoryObj.title}" Saved with ${categoryObj.medicines.length} Egyptian Medicines${favNote}!`;
      subtext.textContent =
        'These widely available Egyptian commercial brands have been permanently added to your reference:';
      preview.innerHTML = categoryObj.medicines
        .map(
          (m) => `
          <div class="populated-item-pill">
            <span class="populated-item-brand">${escapeHtml(m.brandName)}</span>
            <span class="populated-item-ing">${escapeHtml(m.activeIngredient)}</span>
          </div>
        `
        )
        .join('');
    } else {
      heading.textContent = `Custom Category "${categoryObj.title}" Created${favNote}!`;
      subtext.textContent =
        'Open this category now to add the exact medicines you prescribe in clinic.';
      preview.innerHTML = '';
    }

    showAddCategoryStep(3);
  }

  // ==========================================================================
  // MODAL 3: "+ ADD NEW MEDICINE" (Existing Category OR New Custom Category)
  // ==========================================================================

  function setAddMedCategoryMode(mode) {
    addMedCategoryMode = mode === 'new' ? 'new' : 'existing';

    const existingBtn = document.getElementById('medCatModeExistingBtn');
    const newBtn = document.getElementById('medCatModeNewBtn');
    const existingWrap = document.getElementById('existingCatFieldWrap');
    const newWrap = document.getElementById('newCustomCatFieldWrap');
    const submitBtn = document.getElementById('saveMedicineSubmitBtn');

    if (existingBtn) existingBtn.classList.toggle('active', addMedCategoryMode === 'existing');
    if (newBtn) newBtn.classList.toggle('active', addMedCategoryMode === 'new');
    if (existingWrap) existingWrap.hidden = addMedCategoryMode !== 'existing';
    if (newWrap) newWrap.hidden = addMedCategoryMode !== 'new';
    if (submitBtn) {
      submitBtn.textContent =
        addMedCategoryMode === 'new'
          ? 'Create Custom Category & Save Medicine'
          : 'Save Medicine to Category';
    }
    syncAddMedCategoryCrumb();
  }

  function syncAddMedCategoryCrumb() {
    const crumbEl = document.getElementById('addMedCategoryCrumb');
    if (!crumbEl) return;

    if (addMedCategoryMode === 'new') {
      const customVal = (
        document.getElementById('medNewCategoryNameInput').value || ''
      ).trim();
      crumbEl.textContent = customVal
        ? `Creating New Category: ${customVal}`
        : 'Creating New Custom Category + Medicine';
      return;
    }

    const selectEl = document.getElementById('medCategorySelect');
    if (!selectEl) return;
    const chosenCat = findCategoryById(selectEl.value);
    crumbEl.textContent = chosenCat
      ? `Adding under: ${chosenCat.title}`
      : 'Manual Medicine Addition';
  }

  function populateIngredientsDatalist() {
    const dl = document.getElementById('existingIngredientsDatalist');
    if (!dl) return;
    const seen = new Set();
    const ingredients = [];
    getAllMedicinesFlat().forEach((m) => {
      const ing = (m.activeIngredient || '').trim();
      if (ing && !seen.has(ing.toLowerCase())) {
        seen.add(ing.toLowerCase());
        ingredients.push(ing);
      }
    });
    ingredients.sort((a, b) => a.localeCompare(b));
    dl.innerHTML = ingredients
      .map((ing) => `<option value="${escapeHtml(ing)}"></option>`)
      .join('');
  }

  function openAddMedicineModal(
    preferredCategoryId = null,
    prefillBrandName = '',
    options = {}
  ) {
    const allCats = getAllCategories();
    if (allCats.length === 0) return;

    document.getElementById('addMedicineForm').reset();
    document.getElementById('addMedErrorMsg').hidden = true;
    populateIngredientsDatalist();

    const selectEl = document.getElementById('medCategorySelect');
    const defaultCatId =
      preferredCategoryId && findCategoryById(preferredCategoryId)
        ? preferredCategoryId
        : activeCategoryId && findCategoryById(activeCategoryId)
        ? activeCategoryId
        : allCats[0].id;

    selectEl.innerHTML =
      allCats
        .map((cat) => {
          const isFav = state.favoriteCategories.includes(cat.id);
          return `
          <option value="${escapeHtml(cat.id)}" ${cat.id === defaultCatId ? 'selected' : ''}>
            ${isFav ? '★ ' : ''}${escapeHtml(cat.title)}${cat.isCustom ? ' (Custom)' : ''}
          </option>
        `;
        })
        .join('') +
      '<option value="__CREATE_NEW__">+ Create a New Custom Category...</option>';

    // Pre-fill Specialty selector if doctor has an active specialty tab
    const specSelect = document.getElementById('medNewCategorySpecialtySelect');
    if (specSelect) {
      specSelect.value =
        state.specialty === 'surgery' || state.specialty === 'dermatology'
          ? state.specialty
          : 'both';
    }

    if (options.startInNewCategoryMode) {
      if (options.prefillNewCategoryName) {
        document.getElementById('medNewCategoryNameInput').value =
          options.prefillNewCategoryName;
      }
      setAddMedCategoryMode('new');
    } else {
      setAddMedCategoryMode('existing');
    }

    if (prefillBrandName) {
      document.getElementById('medBrandInput').value = prefillBrandName;
    }
    if (options.prefillIngredient) {
      document.getElementById('medIngredientInput').value = options.prefillIngredient;
    }
    if (options.prefillSubGroup) {
      document.getElementById('medSubGroupInput').value = options.prefillSubGroup;
    }
    if (options.prefillAlternatives) {
      document.getElementById('medAlternativesInput').value = options.prefillAlternatives;
    }

    selectedAddMedForms = new Set(
      Array.isArray(options.prefillForms) && options.prefillForms.length > 0
        ? options.prefillForms
        : ['Tablets']
    );
    renderAddMedicineFormChips();

    document.getElementById('addMedicineModal').hidden = false;
    setTimeout(() => {
      if (addMedCategoryMode === 'new' && !options.prefillNewCategoryName) {
        document.getElementById('medNewCategoryNameInput').focus();
      } else {
        document.getElementById('medBrandInput').focus();
      }
    }, 50);
  }

  function renderAddMedicineFormChips() {
    const container = document.getElementById('medFormsSelector');
    container.innerHTML = COMMON_DOSAGE_FORMS.map((form) => {
      const isSelected = selectedAddMedForms.has(form);
      return `
        <button
          type="button"
          class="form-chip-btn ${isSelected ? 'selected' : ''}"
          data-form-chip="${escapeHtml(form)}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          ${escapeHtml(form)}
        </button>
      `;
    }).join('');
  }

  function closeAddMedicineModal() {
    document.getElementById('addMedicineModal').hidden = true;
  }

  function handleSaveNewMedicine(event) {
    event.preventDefault();

    const errorEl = document.getElementById('addMedErrorMsg');
    const brandName = document.getElementById('medBrandInput').value.trim();
    const rawIngredient = document.getElementById('medIngredientInput').value.trim();
    const activeIngredient =
      rawIngredient || 'Active Ingredient Not Specified (Clinic Addition)';
    const subGroup =
      document.getElementById('medSubGroupInput').value.trim() ||
      'Doctor Added Clinic Medicines';
    const strengths = document.getElementById('medStrengthsInput').value.trim();
    const altsRaw = document.getElementById('medAlternativesInput').value.trim();
    const adultDosing =
      document.getElementById('medDosingInput').value.trim() ||
      'Standard adult clinical regimen as directed.';
    const contraindications =
      document.getElementById('medSafetyInput').value.trim() ||
      'Check patient allergy, renal, and hepatic profile.';
    const autoFav = Boolean(
      document.getElementById('medAutoFavCheck') &&
        document.getElementById('medAutoFavCheck').checked
    );

    if (!brandName) {
      errorEl.textContent = 'Please enter the Egyptian Commercial Brand Name.';
      errorEl.hidden = false;
      document.getElementById('medBrandInput').focus();
      return;
    }

    let targetCategoryId = '';
    let targetCatTitle = '';
    let createdNewCategory = false;

    if (
      addMedCategoryMode === 'new' ||
      document.getElementById('medCategorySelect').value === '__CREATE_NEW__'
    ) {
      const rawNewCatName = document
        .getElementById('medNewCategoryNameInput')
        .value.trim();
      if (!rawNewCatName) {
        setAddMedCategoryMode('new');
        errorEl.textContent =
          'Please enter a name for your new custom category (or switch to an existing category).';
        errorEl.hidden = false;
        document.getElementById('medNewCategoryNameInput').focus();
        return;
      }

      const formattedCatName =
        rawNewCatName.charAt(0).toUpperCase() + rawNewCatName.slice(1);
      const existingSameName = getAllCategories().find(
        (c) => c.title.toLowerCase() === formattedCatName.toLowerCase()
      );

      if (existingSameName) {
        targetCategoryId = existingSameName.id;
        targetCatTitle = existingSameName.title;
      } else {
        const specVal = document.getElementById('medNewCategorySpecialtySelect').value;
        const specs =
          specVal === 'surgery'
            ? ['surgery']
            : specVal === 'dermatology'
            ? ['dermatology']
            : ['surgery', 'dermatology'];

        const newCatId = `cat-custom-manual-${Date.now()}`;
        const newCategory = {
          id: newCatId,
          title: formattedCatName,
          subtitle: 'Custom Doctor Category — Clinic & Medical Rep Additions',
          specialties: specs,
          icon: 'folder',
          medicines: []
        };
        state.customCategories.push(newCategory);
        targetCategoryId = newCatId;
        targetCatTitle = formattedCatName;
        createdNewCategory = true;
      }
    } else {
      targetCategoryId = document.getElementById('medCategorySelect').value;
      const targetCat = findCategoryById(targetCategoryId);
      if (!targetCat) {
        errorEl.textContent = 'Please select a category for this medicine.';
        errorEl.hidden = false;
        return;
      }
      targetCatTitle = targetCat.title;
    }

    errorEl.hidden = true;

    const forms =
      selectedAddMedForms.size > 0 ? Array.from(selectedAddMedForms) : ['Tablets'];
    const alternatives = altsRaw
      ? altsRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    const newMed = {
      id: `med-doc-${Date.now()}`,
      brandName,
      activeIngredient,
      subGroup,
      forms,
      strengths: strengths || forms.join(', '),
      alternatives,
      adultDosing,
      contraindications,
      isDoctorAdded: true
    };

    if (!state.customMedicinesByCategory[targetCategoryId]) {
      state.customMedicinesByCategory[targetCategoryId] = [];
    }
    state.customMedicinesByCategory[targetCategoryId].push(newMed);

    if (autoFav && !state.favorites.includes(newMed.id)) {
      state.favorites.unshift(newMed.id);
    }

    saveState();

    closeAddMedicineModal();
    openCategory(targetCategoryId);
    showToast(
      createdNewCategory
        ? `Created custom category "${targetCatTitle}" and added "${brandName}"!`
        : `Added "${brandName}" under "${targetCatTitle}" permanently.`
    );
  }

  // ==========================================================================
  // MODAL 4: EXPORT / BACKUP & RESTORE LISTS (.JSON & .TXT)
  // ==========================================================================

  function getCustomAddedMedicinesCount() {
    return Object.values(state.customMedicinesByCategory).reduce(
      (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
      0
    );
  }

  function openExportModal() {
    const favCount = state.favorites.filter((id) => Boolean(findMedicineById(id))).length;
    const favCatCount = state.favoriteCategories.filter((id) =>
      Boolean(findCategoryById(id))
    ).length;
    const customCatCount = state.customCategories.length;
    const customMedCount = getCustomAddedMedicinesCount();
    const notesCount = Object.values(state.doctorNotes).filter((v) => String(v).trim()).length;

    document.getElementById('exportSummaryBox').innerHTML = `
      <div><strong>&#9733; Favorite Categories:</strong> ${favCatCount} categories</div>
      <div><strong>&#9733; Starred Medicines:</strong> ${favCount} medicines</div>
      <div><strong>&#128193; Custom Categories Added:</strong> ${customCatCount} categories</div>
      <div><strong>&#10133; Manually Added Medicines:</strong> ${customMedCount} medicines</div>
      <div><strong>&#9998; Saved Doctor Notes:</strong> ${notesCount} notes</div>
    `;

    document.getElementById('exportBackupModal').hidden = false;
  }

  function closeExportModal() {
    document.getElementById('exportBackupModal').hidden = true;
  }

  function triggerFileDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadJsonBackup() {
    const dateStamp = new Date().toISOString().slice(0, 10);
    const favDetails = state.favorites
      .map((id) => findMedicineById(id))
      .filter(Boolean)
      .map((m) => ({
        id: m.id,
        brandName: m.brandName,
        activeIngredient: m.activeIngredient,
        category: m.categoryTitle
      }));

    const payload = {
      application: 'Shoubra Clinics Medical Reference',
      location: 'Cairo, Egypt',
      exportedAt: new Date().toISOString(),
      stateBackup: state,
      readableFavoritesSummary: favDetails
    };

    triggerFileDownload(
      `Shoubra-Clinics-Backup-${dateStamp}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('Downloaded JSON backup file successfully.');
  }

  function downloadTxtSummary() {
    const dateStamp = new Date().toISOString().slice(0, 10);
    const lines = [
      '====================================================================',
      'SHOUBRA CLINICS (CAIRO, EGYPT) — PERSONAL MEDICAL REFERENCE BACKUP',
      `Export Date: ${dateStamp}`,
      '====================================================================',
      ''
    ];

    // 1. Favorite Categories & Favorite Medicines
    const favCats = state.favoriteCategories
      .map((id) => findCategoryById(id))
      .filter(Boolean);
    lines.push(`1A. MY FAVORITE CATEGORIES (${favCats.length})`);
    lines.push('--------------------------------------------------------------------');
    if (favCats.length === 0) {
      lines.push('No favorite categories pinned yet.');
    } else {
      favCats.forEach((cat, idx) => {
        lines.push(
          `${idx + 1}. ★ ${cat.title} (${cat.medicines.length} medicines)${cat.isCustom ? ' [Custom]' : ''}`
        );
      });
    }
    lines.push('');

    const favMeds = state.favorites.map((id) => findMedicineById(id)).filter(Boolean);
    lines.push(`1B. MY FAVORITE INDIVIDUAL MEDICINES (${favMeds.length})`);
    lines.push('--------------------------------------------------------------------');
    if (favMeds.length === 0) {
      lines.push('No starred favorites yet.');
    } else {
      favMeds.forEach((m, idx) => {
        lines.push(`${idx + 1}. ${m.brandName} — ${m.activeIngredient} [${m.categoryTitle}]`);
        lines.push(`   Forms: ${(m.forms || []).join(', ')}`);
        lines.push(`   Adult Dosing: ${m.adultDosing}`);
        const note = (state.doctorNotes[m.id] || '').trim();
        if (note) lines.push(`   Doctor Note: ${note}`);
        lines.push('');
      });
    }

    // 2. Custom Categories
    lines.push('');
    lines.push(`2. CUSTOM ADDED CATEGORIES (${state.customCategories.length})`);
    lines.push('--------------------------------------------------------------------');
    if (state.customCategories.length === 0) {
      lines.push('No custom categories added yet.');
    } else {
      state.customCategories.forEach((cat) => {
        const allCatMeds = [
          ...(cat.medicines || []),
          ...(state.customMedicinesByCategory[cat.id] || [])
        ];
        lines.push(`* ${cat.title} (${allCatMeds.length} medicines)`);
        allCatMeds.forEach((m) => {
          lines.push(`  - ${m.brandName} (${m.activeIngredient})`);
        });
        lines.push('');
      });
    }

    // 3. Doctor Notes
    const notedEntries = Object.entries(state.doctorNotes).filter(([, txt]) =>
      String(txt).trim()
    );
    lines.push('');
    lines.push(`3. SAVED PERSONAL CLINIC NOTES (${notedEntries.length})`);
    lines.push('--------------------------------------------------------------------');
    if (notedEntries.length === 0) {
      lines.push('No personal notes saved yet.');
    } else {
      notedEntries.forEach(([medId, txt]) => {
        const med = findMedicineById(medId);
        const label = med ? med.brandName : medId;
        lines.push(`- ${label}: ${String(txt).trim()}`);
      });
    }

    triggerFileDownload(
      `Shoubra-Clinics-Summary-${dateStamp}.txt`,
      lines.join('\r\n'),
      'text/plain;charset=utf-8'
    );
    showToast('Downloaded printable TXT summary successfully.');
  }

  function handleRestoreBackupFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (loadEvt) {
      try {
        const parsed = JSON.parse(String(loadEvt.target.result || ''));
        const incoming = parsed.stateBackup || parsed;
        if (!incoming || typeof incoming !== 'object') {
          throw new Error('Invalid format');
        }

        if (Array.isArray(incoming.favorites)) state.favorites = incoming.favorites;
        if (Array.isArray(incoming.favoriteCategories)) {
          state.favoriteCategories = incoming.favoriteCategories;
        }
        if (Array.isArray(incoming.customCategories)) {
          state.customCategories = incoming.customCategories;
        }
        if (
          incoming.customMedicinesByCategory &&
          typeof incoming.customMedicinesByCategory === 'object'
        ) {
          state.customMedicinesByCategory = incoming.customMedicinesByCategory;
        }
        if (incoming.doctorNotes && typeof incoming.doctorNotes === 'object') {
          state.doctorNotes = incoming.doctorNotes;
        }
        if (Array.isArray(incoming.recentlyViewed)) {
          state.recentlyViewed = incoming.recentlyViewed.slice(0, 5);
        }

        saveState();
        closeExportModal();
        refreshCurrentView();
        showToast('Backup lists and notes restored successfully!');
      } catch (err) {
        showToast('Could not read backup file. Please select a valid Shoubra Clinics .json file.');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  }

  // ==========================================================================
  // EVENT BINDINGS & DELEGATION
  // ==========================================================================

  function bindEvents() {
    // Header Home Brand Button
    document.getElementById('brandHomeBtn').addEventListener('click', () => {
      document.getElementById('medicineSearchInput').value = '';
      activeCategoryId = null;
      switchView('home');
    });

    // Font Scale Adjuster (A- / 100% / A+)
    document.getElementById('fontDecreaseBtn').addEventListener('click', () => {
      if (state.fontScaleIndex > 0) {
        state.fontScaleIndex -= 1;
        saveState();
        applyFontScale();
      }
    });

    document.getElementById('fontIncreaseBtn').addEventListener('click', () => {
      if (state.fontScaleIndex < FONT_SCALES.length - 1) {
        state.fontScaleIndex += 1;
        saveState();
        applyFontScale();
      }
    });

    document.getElementById('fontResetBtn').addEventListener('click', () => {
      state.fontScaleIndex = 1;
      saveState();
      applyFontScale();
    });

    // Specialty Filter Tabs
    document.querySelectorAll('.specialty-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const chosen = tab.getAttribute('data-specialty');
        state.specialty = chosen;
        saveState();
        document.getElementById('medicineSearchInput').value = '';
        switchView('home');
      });
    });

    // Top Utility Buttons
    document.getElementById('favoritesNavBtn').addEventListener('click', () => {
      document.getElementById('medicineSearchInput').value = '';
      switchView('favorites');
    });

    document.getElementById('openAddMedicineTopBtn').addEventListener('click', () => {
      openAddMedicineModal(activeCategoryId);
    });

    document.getElementById('openAddCategoryTopBtn').addEventListener('click', () => {
      openAddCategoryModal('');
    });

    document.getElementById('openExportModalBtn').addEventListener('click', () => {
      openExportModal();
    });

    // Forgiving Instant Search Bar
    const searchInput = document.getElementById('medicineSearchInput');
    searchInput.addEventListener('input', () => {
      const val = searchInput.value.trim();
      if (val.length > 0) {
        switchView('search');
      } else {
        switchView(activeCategoryId ? 'category' : 'home');
      }
    });

    document.getElementById('clearSearchBtn').addEventListener('click', () => {
      searchInput.value = '';
      switchView(activeCategoryId ? 'category' : 'home');
      searchInput.focus();
    });

    // Back Navigation Buttons
    document.getElementById('backFromCategoryBtn').addEventListener('click', () => {
      activeCategoryId = null;
      switchView('home');
    });

    document.getElementById('backFromFavoritesBtn').addEventListener('click', () => {
      switchView(activeCategoryId ? 'category' : 'home');
    });

    document.getElementById('backFromSearchBtn').addEventListener('click', () => {
      searchInput.value = '';
      switchView(activeCategoryId ? 'category' : 'home');
    });

    // Category Sort & Global Safety Toggles
    document.getElementById('sortGroupedBtn').addEventListener('click', () => {
      state.sortMode = 'grouped';
      saveState();
      renderActiveCategoryView();
    });

    document.getElementById('sortAlphaBtn').addEventListener('click', () => {
      state.sortMode = 'alpha';
      saveState();
      renderActiveCategoryView();
    });

    document.querySelectorAll('.btn-safety-switch').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.showGlobalSafety = !state.showGlobalSafety;
        if (!state.showGlobalSafety) {
          expandedSafetySet.clear();
        }
        saveState();
        refreshCurrentView();
      });
    });

    // Open "+ Add Medicine to This Category" & Toggle Active Category Favorite
    document.getElementById('openAddMedicineBtn').addEventListener('click', () => {
      openAddMedicineModal(activeCategoryId);
    });

    document.getElementById('toggleActiveCatFavBtn').addEventListener('click', () => {
      if (activeCategoryId) toggleFavoriteCategory(activeCategoryId);
    });

    document.getElementById('openAddFavCategoryBtn').addEventListener('click', () => {
      openAddCategoryModal('', true);
    });

    document.getElementById('medCatModeExistingBtn').addEventListener('click', () => {
      const sel = document.getElementById('medCategorySelect');
      if (sel && sel.value === '__CREATE_NEW__' && sel.options.length > 1) {
        sel.selectedIndex = 0;
      }
      setAddMedCategoryMode('existing');
    });

    document.getElementById('medCatModeNewBtn').addEventListener('click', () => {
      setAddMedCategoryMode('new');
      document.getElementById('medNewCategoryNameInput').focus();
    });

    document.getElementById('medCategorySelect').addEventListener('change', (e) => {
      if (e.target.value === '__CREATE_NEW__') {
        setAddMedCategoryMode('new');
        document.getElementById('medNewCategoryNameInput').focus();
        return;
      }
      syncAddMedCategoryCrumb();
    });

    document
      .getElementById('medNewCategoryNameInput')
      .addEventListener('input', syncAddMedCategoryCrumb);

    // Delegated clicks inside Main Content & Recently Viewed Bar
    document.body.addEventListener('click', (event) => {
      const addSameIngBtn = event.target.closest('[data-add-same-ingredient]');
      if (addSameIngBtn) {
        event.stopPropagation();
        const baseMed = findMedicineById(
          addSameIngBtn.getAttribute('data-add-same-ingredient')
        );
        if (baseMed) {
          openAddMedicineModal(baseMed.categoryId, '', {
            prefillIngredient: baseMed.activeIngredient,
            prefillSubGroup: baseMed.subGroup,
            prefillForms: baseMed.forms,
            prefillAlternatives: baseMed.brandName
          });
        }
        return;
      }

      const gridAddMedBtn = event.target.closest('#gridAddMedicineCardBtn');
      if (gridAddMedBtn) {
        openAddMedicineModal(activeCategoryId);
        return;
      }

      const openAddMedForCatBtn = event.target.closest('[data-open-add-med-cat]');
      if (openAddMedForCatBtn) {
        openAddMedicineModal(openAddMedForCatBtn.getAttribute('data-open-add-med-cat'));
        return;
      }

      const openAddFavCatBtn = event.target.closest('[data-open-add-fav-cat]');
      if (openAddFavCatBtn) {
        openAddCategoryModal('', true);
        return;
      }

      const favCatToggleBtn = event.target.closest('[data-toggle-fav-cat]');
      if (favCatToggleBtn) {
        event.stopPropagation();
        toggleFavoriteCategory(favCatToggleBtn.getAttribute('data-toggle-fav-cat'));
        return;
      }

      const openCatBtn = event.target.closest('[data-open-category]');
      if (openCatBtn) {
        openCategory(openCatBtn.getAttribute('data-open-category'));
        return;
      }

      const gridAddCatBtn = event.target.closest('#gridAddCategoryCardBtn');
      if (gridAddCatBtn) {
        openAddCategoryModal('', false);
        return;
      }

      const favToggleBtn = event.target.closest('[data-toggle-fav]');
      if (favToggleBtn) {
        event.stopPropagation();
        toggleFavorite(favToggleBtn.getAttribute('data-toggle-fav'));
        return;
      }

      const safetyToggleBtn = event.target.closest('[data-toggle-safety]');
      if (safetyToggleBtn) {
        event.stopPropagation();
        const mId = safetyToggleBtn.getAttribute('data-toggle-safety');
        if (state.showGlobalSafety) {
          // Turning off when global is on switches global off and keeps simple control
          state.showGlobalSafety = false;
          expandedSafetySet.delete(mId);
          saveState();
        } else if (expandedSafetySet.has(mId)) {
          expandedSafetySet.delete(mId);
        } else {
          expandedSafetySet.add(mId);
        }
        refreshCurrentView();
        return;
      }

      const openMedBtn = event.target.closest('[data-open-med]');
      if (openMedBtn) {
        openMedicineDetailModal(openMedBtn.getAttribute('data-open-med'));
        return;
      }

      // Add Category Modal Suggestion Chips & Step 2 Clarification Cards
      const chipBtn = event.target.closest('[data-chip-key]');
      if (chipBtn) {
        proceedToStep2FromQuery('', chipBtn.getAttribute('data-chip-key'));
        return;
      }

      const confirmLibBtn = event.target.closest('[data-confirm-lib-key]');
      if (confirmLibBtn) {
        finalizeLibraryCategoryAddition(confirmLibBtn.getAttribute('data-confirm-lib-key'));
        return;
      }

      const confirmCustomBtn = event.target.closest('[data-confirm-custom-title]');
      if (confirmCustomBtn) {
        finalizeCustomBlankCategory(
          confirmCustomBtn.getAttribute('data-confirm-custom-title')
        );
        return;
      }

      // Add Medicine Form Dosage Form Chips
      const formChipBtn = event.target.closest('[data-form-chip]');
      if (formChipBtn) {
        const fName = formChipBtn.getAttribute('data-form-chip');
        if (selectedAddMedForms.has(fName)) selectedAddMedForms.delete(fName);
        else selectedAddMedForms.add(fName);
        renderAddMedicineFormChips();
      }
    });

    // Detail Modal Events
    document.getElementById('closeDetailTopBtn').addEventListener('click', closeMedicineDetailModal);
    document.getElementById('closeDetailBottomBtn').addEventListener('click', closeMedicineDetailModal);

    document.getElementById('detailSafetyToggleBtn').addEventListener('click', () => {
      const box = document.getElementById('detailSafetyBox');
      const btn = document.getElementById('detailSafetyToggleBtn');
      const nowHidden = !box.hidden;
      box.hidden = nowHidden;
      btn.textContent = nowHidden ? 'Show Safety Warnings' : 'Hide Safety Warnings';
    });

    document.getElementById('saveDoctorNoteBtn').addEventListener('click', () => {
      if (!activeDetailMedicineId) return;
      const val = document.getElementById('doctorNoteInput').value.trim();
      if (val) {
        state.doctorNotes[activeDetailMedicineId] = val;
      } else {
        delete state.doctorNotes[activeDetailMedicineId];
      }
      saveState();
      document.getElementById('noteSavedStatus').textContent = '✓ Saved permanently';
      refreshCurrentView();
    });

    document.getElementById('detailFavoriteBtn').addEventListener('click', () => {
      if (activeDetailMedicineId) toggleFavorite(activeDetailMedicineId);
    });

    // Add Category Modal Step Navigation
    document.getElementById('closeAddCategoryBtn').addEventListener('click', closeAddCategoryModal);
    document.getElementById('step1CustomWithMedBtn').addEventListener('click', () => {
      const q = document.getElementById('newCategoryQueryInput').value.trim();
      closeAddCategoryModal();
      openAddMedicineModal(null, '', {
        startInNewCategoryMode: true,
        prefillNewCategoryName: q
      });
    });
    document.getElementById('step1DirectCustomBtn').addEventListener('click', () => {
      const q = document.getElementById('newCategoryQueryInput').value;
      finalizeCustomBlankCategory(q);
    });
    document.getElementById('step1ContinueBtn').addEventListener('click', () => {
      const q = document.getElementById('newCategoryQueryInput').value;
      proceedToStep2FromQuery(q);
    });
    document.getElementById('newCategoryQueryInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        proceedToStep2FromQuery(e.target.value);
      }
    });
    document.getElementById('step2BackBtn').addEventListener('click', () => {
      showAddCategoryStep(1);
    });
    document.getElementById('step3OpenCategoryBtn').addEventListener('click', () => {
      const targetId = newlyCreatedCategoryId;
      closeAddCategoryModal();
      if (targetId) openCategory(targetId);
    });
    document.getElementById('step3DoneHomeBtn').addEventListener('click', () => {
      closeAddCategoryModal();
      switchView('home');
    });

    // Add Medicine Modal Events
    document.getElementById('closeAddMedicineBtn').addEventListener('click', closeAddMedicineModal);
    document.getElementById('cancelAddMedicineBtn').addEventListener('click', closeAddMedicineModal);
    document.getElementById('addMedicineForm').addEventListener('submit', handleSaveNewMedicine);

    // Export / Backup Modal Events
    document.getElementById('closeExportModalBtn').addEventListener('click', closeExportModal);
    document.getElementById('closeExportBottomBtn').addEventListener('click', closeExportModal);
    document.getElementById('downloadJsonBackupBtn').addEventListener('click', downloadJsonBackup);
    document.getElementById('downloadTxtSummaryBtn').addEventListener('click', downloadTxtSummary);
    document.getElementById('importBackupFileInput').addEventListener('change', handleRestoreBackupFile);

    // Backdrop click & Escape key to close open modals
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.hidden = true;
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((b) => {
          b.hidden = true;
        });
      }
    });
  }

  // ==========================================================================
  // SERVICE WORKER REGISTRATION (Offline PWA Resilience)
  // ==========================================================================

  function registerOfflineServiceWorker() {
    if (
      'serviceWorker' in navigator &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    ) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // Silently continue if restricted
        });
      });
    }
  }

  // ==========================================================================
  // INITIALIZE APPLICATION
  // ==========================================================================

  function init() {
    applyFontScale();
    bindEvents();
    switchView('home');
    registerOfflineServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
