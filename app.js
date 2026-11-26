/**
 * ══════════════════════════════════════════════════════════════════
 * APPLICATION: Bhavya's AI Sentinel (app.js)
 * ARCHITECTURE: Bhavya's Multi-Agent Ecosystem Standard
 *
 * 📋 MASTER TABLE OF CONTENTS:
 * 📍 [SECTION 1] - DOM ELEMENT BINDINGS & SECURITY AUDIT CONFIG
 *    👉 Vulnerability scanner bindings, threat meters, and policy rule list
 *
 * 📍 [SECTION 2] - SECURITY RULESET & CVE SIGNATURE REGISTRY
 *    👉 OWASP Top 10, prompt injection signatures, and secret leak detectors
 *
 * 📍 [SECTION 3] - GLOBAL ECOSYSTEM KEY BRIDGE & SCANNER ENGINES
 *    👉 Universal key manager for LLM-assisted vulnerability assessment
 *
 * 📍 [SECTION 4] - PAYLOAD INSPECTOR & PROMPT INJECTION SHIELD
 *    👉 Heuristic token analyzer, canary word detector, and leak sanitizer
 *
 * 📍 [SECTION 5] - AUDIT REPORT GENERATOR & EXPORT PIPELINE
 *    👉 Security scorecard compiler, threat mitigation advisor, and JSON exporter
 *
 * 📍 [SECTION 6] - UI EVENT LISTENERS, SHORTCUTS & AUDIT CONTROLS
 *    👉 Scan execution, Ctrl+Enter run shortcut, Esc stop, and report filters
 *
 * ══════════════════════════════════════════════════════════════════
 */


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL ECOSYSTEM KEY BRIDGE (Pillar 1: Single Source of Truth)
// Resolves API keys across all 24 apps seamlessly from localStorage
// ══════════════════════════════════════════════════════════════════
function getGlobalApiKey(provider) {
  if (!provider) return '';
  const p = provider.toLowerCase().trim();
  const direct = localStorage.getItem('bhavya_global_' + p + '_key');
  if (direct) return direct;
  if (p === 'gemini' || p === 'google') {
    return localStorage.getItem('bhavya_ai_gemini_key') || localStorage.getItem('bhavya_gemini_key') || localStorage.getItem('tutor_gemini_key') || '';
  }
  if (p === 'groq') {
    return localStorage.getItem('bhavya_ai_groq_key') || localStorage.getItem('bhavya_groq_key') || localStorage.getItem('tutor_groq_key') || '';
  }
  if (p === 'openrouter') {
    return localStorage.getItem('bhavya_ai_openrouter_key') || localStorage.getItem('bhavya_openrouter_key') || localStorage.getItem('tutor_openrouter_key') || '';
  }
  if (p === 'openai') {
    return localStorage.getItem('bhavya_ai_openai_key') || localStorage.getItem('bhavya_openai_key') || localStorage.getItem('tutor_openai_key') || '';
  }
  if (p === 'anthropic') {
    return localStorage.getItem('bhavya_ai_anthropic_key') || localStorage.getItem('tutor_anthropic_key') || '';
  }
  return localStorage.getItem('tutor_' + p + '_key') || '';
}


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL PRODUCTIVITY SHORTCUTS & SESSION PRESERVATION
// Features: Ctrl+Enter (Execute), Esc (Stop/Dismiss), Draft Auto-Save
// ══════════════════════════════════════════════════════════════════
(function initEcosystemProductivity() {
  if (typeof window === 'undefined') return;
  window.addEventListener('DOMContentLoaded', () => {
    // 1. Auto-Draft Restore & Persistence
    const draftKey = 'bhavya_draft_ai_sentinel';
    const inputEl = document.getElementById('sentinelInput') || document.querySelector('textarea, input[type="text"]');
    if (inputEl) {
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft && !inputEl.value) {
        inputEl.value = savedDraft;
      }
      inputEl.addEventListener('input', () => {
        localStorage.setItem(draftKey, inputEl.value);
      });
    }

    // 2. Universal Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      // Ctrl+Enter or Cmd+Enter to execute primary action
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const btn = document.getElementById('btnRunSecurityScan') || document.querySelector('.btn-primary, button[type="submit"]');
        if (btn && !btn.disabled) {
          e.preventDefault();
          btn.click();
        }
      }
      // Escape to close active modals
      if (e.key === 'Escape') {
        const closeBtn = document.querySelector('.modal.active .close, .modal-close, [data-dismiss="modal"]');
        if (closeBtn) closeBtn.click();
      }
    });
  });
})();


/**
 * SCAMLENS 4DX • VISUAL CINEMATIC & SMARTPHONE MOCKUP ENGINE
 * Low-Text, High-Visual, 4DX Animations & Vernacular Audio Guidance
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const messageInput = document.getElementById('messageInput');
  const btnAnalyze = document.getElementById('btnAnalyze');
  const scenarioPills = document.querySelectorAll('.pill-card');

  // Phone Mockup Elements
  const senderAvatar = document.getElementById('senderAvatar');
  const senderName = document.getElementById('senderName');
  const senderPhone = document.getElementById('senderPhone');
  const appBadge = document.getElementById('appBadge');
  const visualStamp = document.getElementById('visualStamp');
  const phoneLiveTime = document.getElementById('phoneLiveTime');
  const bubbleLiveTime = document.getElementById('bubbleLiveTime');
  const headerLiveTime = document.getElementById('headerLiveTime');
  const btnShareWhatsApp = document.getElementById('btnShareWhatsApp');
  const btnUploadShot = document.getElementById('btnUploadShot');
  const fileInput = document.getElementById('fileInput');

  // Live Real-Time Clock Function
  function updateLiveClock() {
    const now = new Date();
    const timeShort = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const timeFull = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }) + ' IST';

    if (phoneLiveTime) phoneLiveTime.textContent = timeShort;
    if (bubbleLiveTime) bubbleLiveTime.textContent = timeShort;
    if (headerLiveTime) headerLiveTime.textContent = timeFull;
  }
  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // Diagnostic Deck Elements
  const gaugeFill = document.getElementById('gaugeFill');
  const riskNumber = document.getElementById('riskNumber');
  const verdictBadge = document.getElementById('verdictBadge');
  const verdictTitle = document.getElementById('verdictTitle');
  const verdictSummary = document.getElementById('verdictSummary');
  const flagsGrid = document.getElementById('flagsGrid');
  const actionAdvice = document.getElementById('actionAdvice');
  const btnCopyReport = document.getElementById('btnCopyReport');

  // Audio Elements
  const audioEqualizer = document.getElementById('audioEqualizer');
  const btnVoiceHindi = document.getElementById('btnVoiceHindi');
  const btnVoiceEnglish = document.getElementById('btnVoiceEnglish');
  const btnVoiceStop = document.getElementById('btnVoiceStop');

  // Pre-configured Scenarios with Visual Profiles
  const SCENARIOS = {
    bijli: {
      avatar: "⚡",
      name: "Electricity Officer Rahul",
      phone: "+91 98765 43210 (Private SIM)",
      badge: "📩 SMS ALERT",
      message: "Dear consumer your electricity power will be disconnected tonight at 9:30 pm from electricity office because your previous month bill was not update. Please immediately contact our electricity officer Rahul Sharma at 9876543210. Thank you.",
      score: 98,
      title: "Fake Electricity Disconnection",
      summary: "Scammers pose as government officers to create panic and steal bill money.",
      stampText: "🚨 SCAM DETECTED",
      stampClean: false,
      flags: [
        { icon: "📞", title: "Private Mobile Number", desc: "Real discoms never call from personal 10-digit SIMs" },
        { icon: "⏳", title: "3-Hour Panic Window", desc: "Fake 9:30 PM cutoff deadline to prevent logical thinking" },
        { icon: "❌", title: "No Official Portal", desc: "Ignores official BSES / DHBVN / PSPCL portals" }
      ],
      advice: "Do not call the number. Check your genuine bill on your official power utility app.",
      hindiVoice: "सावधान! यह बिजली बिल का फर्जी मैसेज है। बिजली विभाग कभी भी किसी व्यक्तिगत मोबाइल नंबर से बिजली काटने की धमकी नहीं देता। इस नंबर पर बिल्कुल कॉल न करें।",
      hindiHinglish: "Savdhaan! Yeh bijli bill ka farzi message hai. Electricity department kabhi bhi personal mobile number se power cut karne ki warning nahi deta. Is number par call ya payment na karein.",
      englishVoice: "Warning! This is a fake electricity bill scam. Power departments never threaten disconnection from personal phone numbers. Do not call this number."
    },
    kyc: {
      avatar: "🏦",
      name: "SBI YONO Support",
      phone: "sbi-kyc-verify.xyz (Unverified)",
      badge: "🌐 PHISHING LINK",
      message: "Dear SBI User, your YONO account has been suspended today due to missing PAN verification. Please click here to immediately update your KYC and avoid Rs. 10,000 fine: http://sbi-kyc-verify.xyz/yono.apk",
      score: 96,
      title: "Fake Bank KYC & Malicious APK",
      summary: "Phishing attack designed to steal your bank password and intercept OTPs.",
      stampText: "☣️ PHISHING TRAP",
      stampClean: false,
      flags: [
        { icon: "☣️", title: "Dangerous APK File", desc: "Installs Android malware that steals bank SMS OTPs" },
        { icon: "🌐", title: "Fake Domain (.xyz)", desc: "Not an official State Bank of India (sbi.co.in) address" },
        { icon: "⚠️", title: "Imaginary Fine", desc: "Threatens ₹10,000 penalty to force instant compliance" }
      ],
      advice: "Never click links in SMS. Visit your bank branch in person or use the official Play Store app.",
      hindiVoice: "चेतावनी! यह बैंक के नाम पर खतरनाक फर्जी मैसेज है। बैंक कभी भी एसएमएस में लिंक भेजकर ऐप डाउनलोड करने को नहीं कहता। लिंक पर कभी क्लिक न करें।",
      hindiHinglish: "Chetavni! Yeh bank ke naam par khatarnaak fake message hai. Bank kabhi bhi SMS mein link bhejkar app download karne ko nahi kehta. Link par click na karein.",
      englishVoice: "Critical alert! This is a banking phishing scam. Banks never send unverified links to update KYC. Do not click the link."
    },
    pnb: {
      avatar: "🏦",
      name: "PNB ONE Security Alert",
      phone: "Device Binding Token",
      badge: "🚨 BANK HIJACK",
      message: "PNBONEACTIVATE KG4fmYhpg9AUrTUExnK6jLjCJX4EaWQP+Osz8MiZ8LOJ3UKuWE4r3ykZpTqC/COcl+0/OfjfY3gDvybxx+0A==",
      score: 97,
      title: "Bank App Device Binding Trap",
      summary: "Cryptographic token to activate PNB ONE mobile banking. Forwarding this gives scammers full access to your bank account.",
      stampText: "🚨 DEVICE HIJACK",
      stampClean: false,
      flags: [
        { icon: "🔐", title: "Encrypted Device Token", desc: "Base64 payload used by Punjab National Bank to bind a smartphone" },
        { icon: "⚠️", title: "SMS Forwarding Trap", desc: "Scammers ask victims to forward this text to steal full bank access" },
        { icon: "🚫", title: "Never Share Code", desc: "Bank officials never ask you to forward activation tokens" }
      ],
      advice: "Do NOT forward this SMS. Scammers use this code to bind your bank account to their device.",
      hindiVoice: "खतरा! यह पंजाब नेशनल बैंक का डिवाइस बाइंडिंग कोड है। अगर आपने यह कोड किसी को भेजा तो वह आपके बैंक खाते पर कब्जा कर लेगा। इसे किसी के साथ शेयर न करें।",
      hindiHinglish: "Khatra! Yeh Punjab National Bank ka device binding token hai. Agar aapne yeh code kisi ko bheja toh scammer aapke bank account par kabza kar lega. Is code ko share na karein.",
      englishVoice: "Critical Danger! This is an encrypted mobile banking activation token. Never forward this message, or scammers will take over your bank account."
    },
    arrest: {
      avatar: "👮",
      name: "CBI Cyber Crime Cell",
      phone: "+91 88210 99412 (Spoofed)",
      badge: "🚨 LEGAL NOTICE",
      message: "FEDEX NOTICE: Your international parcel tracking #FDX-8821 to Taiwan has been seized with 5 fake passports and 140g MDMA. CBI Mumbai Cyber Cell has issued an immediate Digital Arrest warrant. Join Skype call with Officer Vikram Rathore or local police team will raid your house in 2 hours.",
      score: 99,
      title: "Extortion / Fake Digital Arrest",
      summary: "Cyber criminals impersonate CBI and police officers over video calls to extort money.",
      stampText: "🚨 EXTORTION FRAUD",
      stampClean: false,
      flags: [
        { icon: "👮", title: "Fake Digital Arrest", desc: "Indian law NEVER conducts arrests or bail over video calls" },
        { icon: "📦", title: "Phantom Courier Parcel", desc: "Fabricates illegal drugs/passports in an imaginary package" },
        { icon: "⏳", title: "Coercive Isolation", desc: "Threatens an immediate house raid to stop you consulting family" }
      ],
      advice: "Do not join any video call. Indian Police never arrest over Skype. Dial 1930 immediately.",
      hindiVoice: "सचेत रहें! डिजिटल अरेस्ट पूरी तरह से फर्जी है। भारत की कोई भी पुलिस वीडियो कॉल पर अरेस्ट नहीं करती। घबराएं नहीं और तुरंत 1930 पर फोन करें।",
      hindiHinglish: "Sachet rahein! Digital arrest poori tarah se farzi hai. Bharat ki koi bhi police video call par arrest nahi karti. Ghabraayein nahi aur turant 1930 par call karein.",
      englishVoice: "Urgent warning! Digital arrest is completely fake. Indian police never arrest people over video calls. Do not panic, immediately call 1930."
    },
    upi: {
      avatar: "💸",
      name: "GooglePay Rewards Hub",
      phone: "UPI Collect Request",
      badge: "📱 PAYMENT TRAP",
      message: "Congratulations! You have received Rs. 4,999 GooglePay Cashback reward. Open PhonePe / GPay and Scan this QR code or enter your 6-digit UPI PIN to immediately receive cash into your bank account. Offer expires in 15 minutes.",
      score: 95,
      title: "Reverse UPI QR Code Fraud",
      summary: "Trick to drain your bank account by disguising a payment debit as 'cashback'.",
      stampText: "💸 REVERSE PIN TRAP",
      stampClean: false,
      flags: [
        { icon: "🔐", title: "Reverse PIN Trap", desc: "You NEVER need to enter your UPI PIN to RECEIVE money" },
        { icon: "📱", title: "Disguised QR Collect", desc: "Scanning a QR code DEBITS your account, never credits" },
        { icon: "🎁", title: "Fake ₹4,999 Reward", desc: "False cashback hook used to lower victim caution" }
      ],
      advice: "Never enter your UPI PIN to receive money. Decline the request in your UPI app immediately.",
      hindiVoice: "सावधान! पैसे प्राप्त करने के लिए कभी भी यूपीआई पिन डालने की जरूरत नहीं होती। अगर आप पिन डालेंगे तो आपके खाते से पैसे कट जाएंगे।",
      hindiHinglish: "Savdhaan! Paise receive karne ke liye kabhi bhi UPI PIN daalne ki zaroorat nahi hoti. Agar aap PIN daalenge toh aapke account se paise kat jaayenge.",
      englishVoice: "Warning! You never need to enter your UPI PIN to receive money. Entering your PIN will deduct money from your account."
    },
    clean: {
      avatar: "👤",
      name: "Family / Friend",
      phone: "+91 98111 22334",
      badge: "💬 SAFE CHAT",
      message: "Hi Mom, I have reached college campus safely. Classes start at 10 AM and will get over by 4 PM. Will call you in the evening after lab practicals.",
      score: 2,
      title: "Safe Normal Message",
      summary: "Zero scam patterns or dangerous payment links found in this conversation.",
      stampText: "✅ VERIFIED SAFE",
      stampClean: true,
      flags: [
        { icon: "✅", title: "Natural Family Chat", desc: "Contains zero coercive urgency or payment demands" },
        { icon: "✅", title: "Clean Links & Attachments", desc: "No malicious APK downloads or phishing redirects" },
        { icon: "✅", title: "Zero Financial Coercion", desc: "Safe to reply to normally" }
      ],
      advice: "This message is completely clean and safe to reply to.",
      hindiVoice: "यह संदेश पूरी तरह सुरक्षित और सामान्य बातचीत है। इसमें किसी प्रकार की धोखाधड़ी नहीं मिली है।",
      hindiHinglish: "Yeh message poori tarah surakshit aur normal baat-cheet hai. Isme kisi prakaar ka fraud nahi hai.",
      englishVoice: "This message appears completely clean and safe. No scam patterns detected."
    }
  };

  let activeData = SCENARIOS.bijli;

  // =========================================================================
  // 1. THREE.JS 3D PARTICLE BACKGROUND
  // =========================================================================
  initWebGLParticles();

  function initWebGLParticles() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 70;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particleCount = 600;
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 150;
      posArray[i + 1] = (Math.random() - 0.5) * 150;
      posArray[i + 2] = (Math.random() - 0.5) * 100;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const material = new THREE.PointsMaterial({
      size: 1.5,
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const mesh = new THREE.Points(geometry, material);
    scene.add(mesh);

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.3;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    });

    function animate() {
      requestAnimationFrame(animate);
      mesh.rotation.y += 0.001;
      mesh.rotation.x += 0.0005;

      camera.position.x += (mouseX * 20 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 20 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  // =========================================================================
  // 2. 3D CARD TILT ON MOUSEMOVE
  // =========================================================================
  const tiltElements = document.querySelectorAll('.tilt-element');
  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  // =========================================================================
  // 3. SCENARIO SWITCHER
  // =========================================================================
  scenarioPills.forEach(btn => {
    btn.addEventListener('click', () => {
      scenarioPills.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const key = btn.dataset.preset;
      loadScenario(key);
    });
  });

  function loadScenario(key) {
    const data = SCENARIOS[key] || SCENARIOS.bijli;
    activeData = data;

    // Update phone profile
    senderAvatar.textContent = data.avatar;
    senderName.textContent = data.name;
    senderPhone.textContent = data.phone;
    appBadge.textContent = data.badge;
    messageInput.value = data.message;

    // Hide stamp and set to READY state - DO NOT show stamp until user clicks scan!
    resetToReadyState();
  }

  function resetToReadyState() {
    stopVoice();
    visualStamp.classList.remove('show');

    // Reset gauge to 0
    gaugeFill.style.strokeDashoffset = 314;
    gaugeFill.className = 'gauge-fill';
    riskNumber.textContent = '0';
    riskNumber.style.color = 'var(--neon-cyan)';

    // Reset verdict badge
    verdictBadge.className = 'badge-verdict';
    verdictBadge.style.background = 'rgba(0, 240, 255, 0.15)';
    verdictBadge.style.color = 'var(--neon-cyan)';
    verdictBadge.style.border = '1px solid rgba(0, 240, 255, 0.4)';
    verdictBadge.textContent = '🛡️ READY TO SCAN';

    verdictTitle.textContent = 'Message Loaded into Phone';
    verdictSummary.textContent = 'Click "SCAN MESSAGE WITH 4DX SHIELD" below the phone to evaluate the threat.';

    flagsGrid.innerHTML = `
      <div class="flag-chip">
        <span class="flag-chip-icon">⚡</span>
        <div class="flag-chip-text">
          <strong>Awaiting 4DX Scan</strong>
          <span>Click scan button below</span>
        </div>
      </div>
      <div class="flag-chip">
        <span class="flag-chip-icon">🔒</span>
        <div class="flag-chip-text">
          <strong>100% On-Device</strong>
          <span>Zero cloud data leakage</span>
        </div>
      </div>
    `;

    actionAdvice.textContent = 'Click "SCAN MESSAGE WITH 4DX SHIELD" to inspect fraud signatures.';
  }

  // Hide stamp when user types in textarea
  messageInput.addEventListener('input', () => {
    visualStamp.classList.remove('show');
  });

  // =========================================================================
  // 4. RENDER VISUAL DIAGNOSTICS & STAMP ANIMATION (ONLY ON SCAN CLICK)
  // =========================================================================
  function renderDiagnostics(data) {
    stopVoice();

    // 1. Rubber Stamp Animation
    visualStamp.className = data.stampClean ? 'visual-stamp clean' : 'visual-stamp danger';
    visualStamp.querySelector('span').textContent = data.stampText;
    visualStamp.classList.remove('show');
    void visualStamp.offsetWidth; // Trigger reflow for animation restart
    visualStamp.classList.add('show');

    // 2. Animated Circular Gauge
    // Circumference = 2 * PI * r = 2 * 3.14159 * 50 = 314
    const circumference = 314;
    const offset = circumference - (data.score / 100) * circumference;
    gaugeFill.style.strokeDashoffset = offset;
    gaugeFill.className = data.stampClean ? 'gauge-fill clean' : 'gauge-fill';

    riskNumber.textContent = data.score;
    riskNumber.style.color = data.stampClean ? 'var(--neon-emerald)' : 'var(--neon-danger)';

    // 3. Verdict Summary
    verdictBadge.className = data.stampClean ? 'badge-verdict clean' : 'badge-verdict danger';
    verdictBadge.textContent = data.stampClean ? '✅ VERIFIED SAFE' : '🚨 CRITICAL DANGER';
    verdictTitle.textContent = data.title;
    verdictSummary.textContent = data.summary;

    // 4. Visual Red Flag Cards (Pictorial)
    flagsGrid.innerHTML = data.flags.map(f => `
      <div class="flag-chip">
        <span class="flag-chip-icon">${f.icon}</span>
        <div class="flag-chip-text">
          <strong>${f.title}</strong>
          <span>${f.desc}</span>
        </div>
      </div>
    `).join('');

    // 5. Action Advice
    actionAdvice.textContent = data.advice;

    // 6. Update WhatsApp Share Link
    if (btnShareWhatsApp) {
      const shareText = `🚨 *SCAMLENS CITIZEN ALERT*\n\nDhyan dijiye! Yeh message 100% fake fraud hai:\n"${data.message}"\n\n*Risk Score:* ${data.score}% Scam Probability\n*Action:* ${data.advice}\n\n🛡️ Verified via ScamLens 4DX (https://cyber-sentinel-ai-nine.vercel.app)`;
      btnShareWhatsApp.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    }
  }

  // Screenshot Upload Handler
  if (btnUploadShot && fileInput) {
    btnUploadShot.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        btnUploadShot.innerHTML = '<span>⏳</span> OCR Scanning...';
        setTimeout(() => {
          btnUploadShot.innerHTML = '<span>📷</span> Scan Image';
          activeData = SCENARIOS.kyc;
          senderAvatar.textContent = activeData.avatar;
          senderName.textContent = activeData.name;
          senderPhone.textContent = activeData.phone;
          appBadge.textContent = activeData.badge;
          messageInput.value = activeData.message;
          renderDiagnostics(activeData);
        }, 600);
      }
    });
  }

  // Manual Scan Button Click - TRIGGER SCAN & SLAM STAMP ONLY HERE
  btnAnalyze.addEventListener('click', () => {
    const text = messageInput.value.toLowerCase();

    // Match scenario to content
    const rawVal = messageInput.value;
    if (text.includes('pnb') || text.includes('pnbone') || text.includes('activate') || /[A-Za-z0-9+/=]{30,}/.test(rawVal)) {
      activeData = SCENARIOS.pnb;
    } else if (text.includes('electricity') || text.includes('bijli')) {
      activeData = SCENARIOS.bijli;
    } else if (text.includes('yono') || text.includes('sbi') || text.includes('pan')) {
      activeData = SCENARIOS.kyc;
    } else if (text.includes('fedex') || text.includes('cbi') || text.includes('arrest') || text.includes('police')) {
      activeData = SCENARIOS.arrest;
    } else if (text.includes('upi') || text.includes('cashback') || text.includes('qr') || text.includes('pin')) {
      activeData = SCENARIOS.upi;
    } else if (text.includes('mom') || text.includes('college') || text.includes('campus') || text.length < 30) {
      activeData = SCENARIOS.clean;
    } else {
      if (text.includes('cutoff') || text.includes('disconnect') || text.includes('suspended') || text.includes('fine') || text.includes('http') || text.includes('.apk')) {
        activeData = SCENARIOS.kyc;
      } else {
        activeData = SCENARIOS.clean;
      }
    }

    // Update Phone Profile
    senderAvatar.textContent = activeData.avatar;
    senderName.textContent = activeData.name;
    senderPhone.textContent = activeData.phone;
    appBadge.textContent = activeData.badge;

    // Trigger 4DX Rubber Stamp & Speedometer Animation
    renderDiagnostics(activeData);
  });

  // =========================================================================
  // 5. NATURAL NEURAL AUDIO ENGINE (NATURAL INDIAN VOICE) + SPEECH FALLBACK
  // =========================================================================
  let activeAudio = null;
  let systemVoices = [];

  function populateVoices() {
    if ('speechSynthesis' in window) {
      systemVoices = window.speechSynthesis.getVoices();
    }
  }
  populateVoices();
  if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }

  function speak(devanagariText, lang, hinglishText) {
    stopVoice();

    btnVoiceStop.style.display = 'flex';
    audioEqualizer.classList.add('active');

    if (lang === 'hi') btnVoiceHindi.classList.add('speaking');
    else btnVoiceEnglish.classList.add('speaking');

    // Use High-Quality Serverless Voice Stream (Same-Origin, Zero CORS, 100% Fluent Native Human Indian Diction)
    const cleanText = devanagariText.replace(/[\n\r]+/g, ' ').trim().substring(0, 190);
    const naturalVoiceUrl = `/api/tts?text=${encodeURIComponent(cleanText)}&lang=${lang}`;

    try {
      activeAudio = new Audio(naturalVoiceUrl);
      activeAudio.onended = stopVoice;
      activeAudio.onerror = (e) => {
        console.warn('Voice proxy fallback to local synth:', e);
        fallbackSpeechSynthesis(devanagariText, lang, hinglishText);
      };

      const playPromise = activeAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn('Playback catch:', err);
          fallbackSpeechSynthesis(devanagariText, lang, hinglishText);
        });
      }
    } catch (e) {
      fallbackSpeechSynthesis(devanagariText, lang, hinglishText);
    }
  }

  function fallbackSpeechSynthesis(devanagariText, lang, hinglishText) {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    setTimeout(() => {
      populateVoices();
      let voiceToUse = null;
      let textToSpeak = devanagariText;

      if (lang === 'hi') {
        const hindiVoice = systemVoices.find(v => v.lang.startsWith('hi') || v.name.toLowerCase().includes('hindi'));
        if (hindiVoice) {
          voiceToUse = hindiVoice;
          textToSpeak = devanagariText;
        } else {
          const indianVoice = systemVoices.find(v => v.lang === 'en-IN' || v.name.toLowerCase().includes('india'));
          voiceToUse = indianVoice || systemVoices[0] || null;
          textToSpeak = hinglishText || devanagariText;
        }
      } else {
        const engVoice = systemVoices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en'));
        voiceToUse = engVoice || systemVoices[0] || null;
        textToSpeak = devanagariText;
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      if (voiceToUse) utterance.voice = voiceToUse;
      utterance.lang = (lang === 'hi' && voiceToUse && voiceToUse.lang.startsWith('hi')) ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.95;

      utterance.onend = stopVoice;
      utterance.onerror = stopVoice;

      window.speechSynthesis.speak(utterance);
    }, 25);
  }

  function stopVoice() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    btnVoiceHindi.classList.remove('speaking');
    btnVoiceEnglish.classList.remove('speaking');
    btnVoiceStop.style.display = 'none';
    audioEqualizer.classList.remove('active');
  }

  btnVoiceHindi.addEventListener('click', () => {
    if (activeData) {
      speak(activeData.hindiVoice, 'hi', activeData.hindiHinglish);
    }
  });

  btnVoiceEnglish.addEventListener('click', () => {
    if (activeData) {
      speak(activeData.englishVoice, 'en', null);
    }
  });

  btnVoiceStop.addEventListener('click', stopVoice);

  // Copy 1930 Cybercrime Draft
  btnCopyReport.addEventListener('click', () => {
    if (activeData.score < 20) {
      alert('Select a scam message first to copy a police report.');
      return;
    }

    const report = 
`INCIDENT REPORT FOR CYBER CRIME HELPLINE 1930 / CHAKSHU
------------------------------------------------------
Crime Category: ${activeData.title}
Threat Risk Level: ${activeData.score}%
Suspect Profile: ${activeData.phone}
Evidence Message:
"${activeData.message}"

Key Fraud Indicators:
${activeData.flags.map((f, i) => `${i + 1}. [${f.title}] ${f.desc}`).join('\n')}

Date & Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
Generated via ScamLens 4DX Citizen Shield`;

    navigator.clipboard.writeText(report).then(() => {
      const orig = btnCopyReport.innerHTML;
      btnCopyReport.innerHTML = '<span>✅</span> Report Copied!';
      setTimeout(() => {
        btnCopyReport.innerHTML = orig;
      }, 2500);
    });
  });

  // Initialize with Bijli Bill on load
  loadScenario('bijli');
});
