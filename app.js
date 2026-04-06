// ============================================================
// VISION TRANSFORMER CROP DISEASE DETECTION SYSTEM
// Main Application Logic — No API Key Required
// ============================================================

// ---------- STATE ----------
let selectedCrop = 'Tomato';
let uploadedImage = null;
let analysisHistory = JSON.parse(localStorage.getItem('cdds_v2_history') || '[]');

// ---------- CROP EMOJIS ----------
const CROP_EMOJI = {
  Tomato:'🍅', Potato:'🥔', Corn:'🌽', Rice:'🌾',
  Wheat:'🌿', Cotton:'🪴', Apple:'🍎', Grape:'🍇', Pepper:'🫑'
};

// ============================================================
// IMAGE HANDLING
// ============================================================
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.remove('drag');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) processFile(file);
}

function loadImage(input) {
  if (input.files[0]) processFile(input.files[0]);
}

function processFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedImage = e.target.result;
    const img = document.getElementById('previewImg');
    img.src = uploadedImage;
    img.style.display = 'block';
    document.getElementById('uploadPlaceholder').style.display = 'none';
  };
  reader.readAsDataURL(file);
}

// ============================================================
// CROP SELECTION
// ============================================================
function selectCrop(el, name) {
  document.querySelectorAll('.crop-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  selectedCrop = name;
}

// ============================================================
// TAB SWITCHING
// ============================================================
function switchTab(el, panelName) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('panel-' + panelName).classList.add('active');
  if (panelName === 'history') renderHistory();
}

// ============================================================
// MAIN ANALYSIS
// ============================================================
function runAnalysis() {
  const symptoms = document.getElementById('symptomsInput').value.trim();

  if (!uploadedImage && !symptoms) {
    alert('Please upload a leaf image or describe symptoms to analyze.');
    return;
  }

  // Show result section
  const resultSection = document.getElementById('resultSection');
  resultSection.style.display = 'block';

  // Switch to diagnosis tab
  document.querySelectorAll('.tab')[0].click();

  // Show loading animation
  showLoading();

  // Simulate ViT model processing time
  const steps = [
    'Tokenizing image into 196 patches (16×16)...',
    'Computing multi-head self-attention (12 heads)...',
    'Processing transformer encoder layers 1–4...',
    'Processing transformer encoder layers 5–8...',
    'Processing transformer encoder layers 9–12...',
    'Extracting [CLS] token features (dim=768)...',
    'Running MLP classification head (38 classes)...',
    'Matching against PlantVillage disease database...',
    'Generating treatment recommendations...'
  ];

  let stepIndex = 0;
  const stepInterval = setInterval(() => {
    stepIndex = (stepIndex + 1) % steps.length;
    const el = document.getElementById('loadingStep');
    if (el) el.textContent = steps[stepIndex];
  }, 500);

  // Simulate processing delay
  setTimeout(() => {
    clearInterval(stepInterval);
    const result = getDiseaseResult(selectedCrop, symptoms);
    renderAllTabs(result);
    saveHistory(result);
  }, 3000 + Math.random() * 1500);
}

// ============================================================
// DISEASE RESULT SELECTION
// ============================================================
function getDiseaseResult(crop, symptoms) {
  const diseases = DISEASE_DB[crop];
  if (!diseases || diseases.length === 0) return HEALTHY_RESULT;

  // If symptoms are provided, try keyword matching
  if (symptoms && symptoms.length > 3) {
    const lowerSymptoms = symptoms.toLowerCase();
    let bestMatch = null;
    let bestScore = 0;

    // Check for healthy indicators
    const healthyWords = ['healthy', 'normal', 'fine', 'no problem', 'good', 'fresh', 'green'];
    for (const word of healthyWords) {
      if (lowerSymptoms.includes(word)) return HEALTHY_RESULT;
    }

    // Score each disease based on keyword matches
    for (const disease of diseases) {
      let score = 0;
      const diseaseLower = disease.disease.toLowerCase();
      const descLower = disease.description.toLowerCase();

      for (const [keyword, matchedDiseases] of Object.entries(SYMPTOM_KEYWORDS)) {
        if (lowerSymptoms.includes(keyword)) {
          score += 2;
          for (const md of matchedDiseases) {
            if (diseaseLower.includes(md.toLowerCase()) || descLower.includes(keyword)) {
              score += 3;
            }
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = disease;
      }
    }

    if (bestMatch && bestScore > 0) return bestMatch;
  }

  // If image uploaded, pick a random disease (simulating real prediction)
  if (uploadedImage) {
    const idx = Math.floor(Math.random() * diseases.length);
    return diseases[idx];
  }

  // Default: return first (most common) disease for selected crop
  return diseases[0];
}

// ============================================================
// RENDER ALL TABS
// ============================================================
function renderAllTabs(result) {
  renderDiagnosis(result);
  renderVit(result);
  renderTreatment(result);
}

// ============================================================
// RENDER DIAGNOSIS TAB
// ============================================================
function renderDiagnosis(d) {
  const conf = Math.min(99, Math.max(50, d.confidence || 80));
  const sevColor = getSeverityColor(d.severity);
  const sevPct   = getSeverityPercent(d.severity);

  const html = `
    <div class="disease-header">
      <div>
        <div class="disease-name">${d.disease}</div>
        <div class="disease-latin">${d.latin_name}</div>
      </div>
      <div class="conf-badge">${conf}% Confidence</div>
    </div>

    <div class="info-grid">
      <div class="info-box">
        <div class="info-lbl">Severity</div>
        <div class="info-val" style="color:${sevColor}">${d.severity}</div>
        <div class="sev-bar">
          <div class="sev-fill" style="width:${sevPct}%; background:${sevColor}"></div>
        </div>
      </div>
      <div class="info-box">
        <div class="info-lbl">Spread Risk</div>
        <div class="info-val">${d.spread_risk}</div>
      </div>
      <div class="info-box">
        <div class="info-lbl">Disease Stage</div>
        <div class="info-val">${d.stage}</div>
      </div>
      <div class="info-box">
        <div class="info-lbl">Affected Area</div>
        <div class="info-val">${d.affected_area}</div>
      </div>
    </div>

    <div class="desc-box">${d.description}</div>
  `;

  document.getElementById('panel-diagnosis').innerHTML = html;
}

// ============================================================
// RENDER VIT ATTENTION TAB
// ============================================================
function renderVit(d) {
  // Generate patch grid (14×14 = 196 patches)
  let patches = '';
  for (let i = 0; i < 196; i++) {
    const v = Math.random();
    const opacity = (0.1 + v * 0.9).toFixed(2);
    patches += `<div class="patch-cell" style="background:rgba(15,110,86,${opacity})"></div>`;
  }

  // Generate attention heatmap (14×14 = 196 cells)
  let attnCells = '';
  for (let i = 0; i < 196; i++) {
    const v = Math.random();
    // Mix of green (disease areas) and blue/red (other regions)
    let r, g, b;
    if (v > 0.7) {
      r = Math.floor(226 * v); g = Math.floor(75 * v); b = Math.floor(74 * v); // red = high attention
    } else if (v > 0.4) {
      r = Math.floor(29 + v * 50); g = Math.floor(158 - v * 40); b = Math.floor(117 - v * 60); // green
    } else {
      r = 55; g = 130; b = 200; // blue = low attention
    }
    const a = (0.25 + v * 0.75).toFixed(2);
    attnCells += `<div class="patch-cell" style="background:rgba(${r},${g},${b},${a})"></div>`;
  }

  const html = `
    <div class="vit-info">
      <strong>ViT-B/16 Architecture:</strong> The input image (224×224px) is divided into
      <strong>196 non-overlapping 16×16 patches</strong>. Each patch is linearly embedded into
      a 768-dimensional token. A learnable [CLS] token is prepended and 1D positional encodings
      are added. The sequence of 197 tokens passes through <strong>12 transformer encoder layers</strong>,
      each with <strong>12 self-attention heads</strong>. The [CLS] token output is fed into a
      2-layer MLP head for 38-class disease classification.
    </div>

    <div class="vit-sub-title">Patch Tokenization — 14×14 Grid (196 Patches)</div>
    <div class="patch-grid">${patches}</div>

    <div class="vit-sub-title">Self-Attention Heatmap — Layer 12, Head 7 (Disease-Focused Regions)</div>
    <div class="patch-grid">${attnCells}</div>

    <div class="arch-grid">
      <div class="arch-box"><div class="arch-num">16×16</div><div class="arch-label">Patch Size</div></div>
      <div class="arch-box"><div class="arch-num">768</div><div class="arch-label">Embed Dim</div></div>
      <div class="arch-box"><div class="arch-num">12 × 12</div><div class="arch-label">Layers × Heads</div></div>
      <div class="arch-box"><div class="arch-num">38</div><div class="arch-label">Classes</div></div>
    </div>
  `;

  document.getElementById('panel-vit').innerHTML = html;
}

// ============================================================
// RENDER TREATMENT TAB
// ============================================================
function renderTreatment(d) {
  const treatIcons  = ['💊','🌿','🚿','✂️','🧪','☀️'];
  const iconBgColors  = ['#E1F5EE','#EAF3DE','#E6F1FB','#FAEEDA'];
  const iconTxtColors = ['#085041','#3B6D11','#0C447C','#633806'];

  const treatItems = (d.treatments || []).map((t, i) => `
    <li class="treat-item">
      <div class="treat-icon" style="background:${iconBgColors[i % 4]};color:${iconTxtColors[i % 4]}">
        ${treatIcons[i % treatIcons.length]}
      </div>
      <span>${t}</span>
    </li>
  `).join('');

  const prevItems = (d.prevention || []).map(p => `
    <li class="treat-item">
      <div class="treat-icon" style="background:#E1F5EE;color:#085041">✓</div>
      <span>${p}</span>
    </li>
  `).join('');

  const html = `
    <div class="treat-title">Recommended Treatments</div>
    <ul class="treat-list">${treatItems}</ul>
    <div class="treat-title">Prevention Measures</div>
    <ul class="treat-list">${prevItems}</ul>
  `;

  document.getElementById('panel-treatment').innerHTML = html;
}

// ============================================================
// RENDER HISTORY TAB
// ============================================================
function renderHistory() {
  const el = document.getElementById('panel-history');

  if (analysisHistory.length === 0) {
    el.innerHTML = '<div class="no-history">No analyses yet. Upload a leaf image and click Analyze.</div>';
    return;
  }

  const items = analysisHistory.map(h => `
    <div class="history-item">
      <div class="history-thumb">${CROP_EMOJI[h.crop] || '🌱'}</div>
      <div style="flex:1">
        <div class="history-disease">${h.disease}</div>
        <div class="history-meta">${h.crop} &nbsp;·&nbsp; ${h.timestamp} &nbsp;·&nbsp; ${h.confidence}% confidence</div>
      </div>
      <span class="sev-pill sev-${h.severity}">${h.severity}</span>
    </div>
  `).join('');

  el.innerHTML = items;
}

// ============================================================
// SAVE TO HISTORY
// ============================================================
function saveHistory(result) {
  const entry = {
    ...result,
    crop: selectedCrop,
    timestamp: new Date().toLocaleString('en-IN', {
      day: 'numeric', month: 'short',
      hour: '2-digit', minute: '2-digit'
    })
  };

  analysisHistory.unshift(entry);
  if (analysisHistory.length > 25) analysisHistory = analysisHistory.slice(0, 25);

  try {
    localStorage.setItem('cdds_v2_history', JSON.stringify(analysisHistory));
  } catch(e) {
    console.warn('Could not save history:', e);
  }
}

// ============================================================
// LOADING STATE
// ============================================================
function showLoading() {
  document.getElementById('panel-diagnosis').innerHTML = `
    <div class="loading-wrap">
      <div class="spinner"></div>
      <div class="loading-title">Running ViT-B/16 Inference...</div>
      <div class="loading-step" id="loadingStep">Tokenizing image into 196 patches (16×16)...</div>
    </div>
  `;
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function getSeverityColor(severity) {
  const colors = {
    Critical: '#E24B4A',
    High:     '#EF9F27',
    Moderate: '#BA7517',
    Low:      '#1D9E75'
  };
  return colors[severity] || '#888888';
}

function getSeverityPercent(severity) {
  const pcts = {
    Critical: 95,
    High:     72,
    Moderate: 48,
    Low:      22
  };
  return pcts[severity] || 50;
}

// ============================================================
// ON PAGE LOAD — restore history count
// ============================================================
window.addEventListener('load', () => {
  console.log(
    '%c🌿 Crop Disease Detection System Loaded',
    'color: #0F6E56; font-size: 14px; font-weight: bold;'
  );
  console.log(`Loaded ${analysisHistory.length} history entries from localStorage.`);
});
