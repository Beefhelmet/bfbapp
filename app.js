// =========================================================================
// DEFAULT MOCK EVENTS & LOCALSTORAGE LOADER
// =========================================================================
const DEFAULT_EVENTS = {
  thu: [
    {
      id: 'e1',
      time: '1:00 PM – 4:00 PM',
      title: 'Guest Arrivals & Lobby Welcome',
      location: 'Villas Boramar Lobby Lounge',
      dress: 'Coastal Casual',
      desc: 'Enjoy chilled sparkling rosé on arrival and pick up your custom Barefoot Bridal welcome tote.',
      going: 46, maybe: 4, decline: 1,
      rsvp: 'going',
    },
    {
      id: 'e2',
      time: '7:30 PM',
      title: 'Sunset Tacos & Margaritas',
      location: 'Palapa Beach Terrace',
      dress: 'Resort Evening',
      desc: 'Casual beachfront dinner to reconnect after travel with fresh guacamole and craft tequila.',
      going: 39, maybe: 7, decline: 2,
      rsvp: 'going',
    },
  ],
  fri: [
    {
      id: 'e3',
      time: '11:00 AM – 2:00 PM',
      title: 'Poolside Cabana Takeover',
      location: 'Oceanfront Infinity Pool',
      dress: 'Swimwear & Linen Cover-Ups',
      desc: 'Reserved shaded cabanas, acoustic guitar, and tropical spritzes by the water.',
      going: 34, maybe: 11, decline: 3,
      rsvp: 'maybe',
    },
    {
      id: 'e4',
      time: '6:00 PM – 8:30 PM',
      title: 'All-White Welcome Party',
      location: 'Sky Lounge (Updated)',
      dress: 'All-White Resort Chic',
      desc: 'Toast the bride and groom overlooking Costa Mujeres with passed hors d’oeuvres and cocktails.',
      going: 74, maybe: 6, decline: 1,
      rsvp: 'going',
    },
  ],
  sat: [
    {
      id: 'e5',
      time: '4:30 PM – 5:15 PM',
      title: 'Oceanfront Wedding Ceremony',
      location: 'Villas Boramar Beach Pavilion',
      dress: 'Beach Formal',
      desc: 'Please be seated by 4:15 PM. Light linen suits and breezy maxi dresses encouraged.',
      going: 82, maybe: 0, decline: 0,
      rsvp: 'going',
    },
    {
      id: 'e6',
      time: '6:00 PM – 11:00 PM',
      title: 'Cocktail Hour & Reception',
      location: 'North Palm Lawn',
      dress: 'Beach Formal',
      desc: 'Three-course coastal dinner, open bar, live band, and barefoot dancing under string lights.',
      going: 82, maybe: 0, decline: 0,
      rsvp: 'going',
    },
  ],
  sun: [
    {
      id: 'e7',
      time: '10:30 AM – 1:00 PM',
      title: 'Farewell Mimosa Brunch',
      location: 'Sol & Mar Veranda',
      dress: 'Breezy Brunch Attire',
      desc: 'Send off the newlyweds with espresso, tropical fruit, and chilaquiles before departures.',
      going: 51, maybe: 9, decline: 6,
      rsvp: 'going',
    },
  ],
};

function loadDemoEvents() {
  try {
    const saved = localStorage.getItem('bfb_demo_events');
    if (saved) return JSON.parse(saved);
  } catch (err) {
    console.warn('Could not read saved events from localStorage', err);
  }
  return JSON.parse(JSON.stringify(DEFAULT_EVENTS));
}

// =========================================================================
// APPLICATION STATE
// =========================================================================
const state = {
  viewMode: 'guest', // 'guest' | 'couple'
  activeTab: 'home', // 'home' | 'travel' | 'chat' | 'gallery'
  selectedDay: 'thu',
  broadcast: {
    author: 'Diana • Barefoot Bridal Specialist',
    time: 'Just now',
    text: 'Welcome Cocktail moved to Sky Lounge at 6:00 PM Friday for golden-hour ocean views!',
    isNew: false,
  },
  days: [
    { id: 'thu', label: 'Thu Arrival', short: 'Jun 12' },
    { id: 'fri', label: 'Fri Welcome', short: 'Jun 13' },
    { id: 'sat', label: 'Sat Wedding', short: 'Jun 14' },
    { id: 'sun', label: 'Sun Brunch', short: 'Jun 15' },
  ],
  events: loadDemoEvents(),
  payment: {
    confirmation: '#BB-40928',
    roomType: 'Oceanview Junior Suite',
    dates: 'Jun 12 – Jun 16, 2025 (4 Nights)',
    total: 3200,
    paid: 2400,
    dueDate: 'Apr 15, 2025',
  },
  openFaq: 'dress',
  activeChannel: 'All Guests',
  channels: ['All Guests', 'Bridal Party', 'Flight Buddies'],
  messages: {
    'All Guests': [
      { sender: 'Diana • Barefoot Bridal', time: '9:10 AM', text: 'Welcome to Costa Mujeres! Your private non-stop transfer driver will be outside Cancun Terminal 4 holding an “Ariana & Leo” sign.', mine: false, avatar: 'D', isStaff: true },
      { sender: 'Ariana (Bride)', time: '9:24 AM', text: 'We are SO excited to celebrate with everyone at Villas Boramar!! Don’t forget your all-white outfit for Friday night 🥂', mine: false, avatar: 'A' },
      { sender: 'Sophia M.', time: '9:39 AM', text: 'Just landed in Cancun! Breeze is already incredible 🌴', mine: false, avatar: 'S' },
    ],
    'Bridal Party': [
      { sender: 'Camila (MOH)', time: '8:50 AM', text: 'Hair & makeup starts at 8:30 AM Saturday in Suite 2408. Iced lattes and pastries are on the way!', mine: false, avatar: 'C' },
      { sender: 'Elena R.', time: '9:02 AM', text: 'Count me in! Bringing a steamer for dresses just in case.', mine: false, avatar: 'E' },
    ],
    'Flight Buddies': [
      { sender: 'Marcus C.', time: '10:05 AM', text: 'Anyone else on AA 1492 from CLT landing at 1:15 PM? Let’s grab a quick toast by Gate B4!', mine: false, avatar: 'M' },
      { sender: 'Hannah P.', time: '10:14 AM', text: 'Yes!! On that exact flight, see you near the gate!', mine: false, avatar: 'H' },
    ],
  },
  galleryFilter: 'All',
  photos: [
    {
      id: 'p1',
      category: 'Ceremony',
      author: 'Ariana & Leo',
      caption: 'Our Villas Boramar oceanfront ceremony arch at golden hour',
      likes: 54,
      liked: true,
      bg: 'linear-gradient(155deg, #995C64 0%, #C7979C 48%, #E7E0DA 100%)',
      svg: `<svg viewBox="0 0 220 180" class="w-full h-full"><circle cx="158" cy="48" r="24" fill="#F7F5F4" opacity="0.9"/><path d="M0,122 Q55,108 110,122 T220,122 L220,180 L0,180 Z" fill="#3C3B3B" opacity="0.45"/><path d="M0,136 Q60,124 120,136 T220,136 L220,180 L0,180 Z" fill="#F7F5F4" opacity="0.94"/><rect x="76" y="62" width="68" height="62" rx="2" fill="none" stroke="#F7F5F4" stroke-width="2.5"/><path d="M76,62 Q110,38 144,62" fill="none" stroke="#C7979C" stroke-width="4"/></svg>`,
    },
    {
      id: 'p2',
      category: 'Arrivals',
      author: 'Sophia M.',
      caption: 'First glimpse of the Costa Mujeres shoreline from our balcony',
      likes: 31,
      liked: false,
      bg: 'linear-gradient(160deg, #995C64 0%, #D5B9AE 55%, #F7F5F4 100%)',
      svg: `<svg viewBox="0 0 220 180" class="w-full h-full"><path d="M0,115 Q55,104 110,115 T220,115 L220,180 L0,180 Z" fill="#995C64" opacity="0.48"/><path d="M0,135 Q65,126 130,135 T220,135 L220,180 L0,180 Z" fill="#E7E0DA"/><path d="M40,140 Q48,70 80,44" stroke="#3C3B3B" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80,44 Q106,32 120,54 M80,44 Q58,26 38,40 M80,44 Q84,20 102,22 M80,44 Q52,50 40,70" stroke="#3C3B3B" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
    },
    {
      id: 'p3',
      category: 'Welcome Party',
      author: 'Diana • Barefoot Bridal',
      caption: 'Sky Lounge sunset champagne tower ready for Friday',
      likes: 42,
      liked: true,
      bg: 'linear-gradient(155deg, #C7979C 0%, #D5B9AE 58%, #F7F5F4 100%)',
      svg: `<svg viewBox="0 0 220 180" class="w-full h-full"><circle cx="110" cy="70" r="34" fill="#F7F5F4" opacity="0.55"/><polygon points="94,72 126,72 110,96" fill="#F7F5F4" opacity="0.9"/><line x1="110" y1="96" x2="110" y2="124" stroke="#F7F5F4" stroke-width="3"/><line x1="94" y1="124" x2="126" y2="124" stroke="#F7F5F4" stroke-width="3"/><circle cx="110" cy="64" r="3.5" fill="#995C64"/></svg>`,
    },
    {
      id: 'p4',
      category: 'Arrivals',
      author: 'Camila R.',
      caption: 'Custom welcome totes packed with SPF & itinerary cards',
      likes: 27,
      liked: false,
      bg: 'linear-gradient(155deg, #E7E0DA 0%, #F7F5F4 100%)',
      svg: `<svg viewBox="0 0 220 180" class="w-full h-full"><rect x="70" y="60" width="80" height="74" rx="10" fill="#F7F5F4" stroke="#C7979C" stroke-width="2.5"/><path d="M90,60 C90,34 130,34 130,60" fill="none" stroke="#995C64" stroke-width="4"/><text x="110" y="103" text-anchor="middle" fill="#3C3B3B" font-size="16" font-family="serif" font-style="italic">A &amp; L</text></svg>`,
    },
  ],
  guestSearch: '',
  roomingList: [
    { name: 'Sophia Miller', room: 'Oceanview Jr Suite', status: 'Paid', arrival: 'Jun 12' },
    { name: 'Camila & Drew Ross', room: 'Swim-Up Suite', status: 'Paid', arrival: 'Jun 12' },
    { name: 'Elena Rivera', room: 'Garden Jr Suite', status: 'Deposit', arrival: 'Jun 12' },
    { name: 'Marcus & Nia Chen', room: 'Oceanfront Suite', status: 'Due Soon', arrival: 'Jun 13' },
    { name: 'Tyler Brooks', room: 'Oceanview Jr Suite', status: 'Deposit', arrival: 'Jun 13' },
    { name: 'Hannah Patel', room: 'Oceanview Jr Suite', status: 'Paid', arrival: 'Jun 12' },
  ],
};

// =========================================================================
// NAVIGATION & MODE SWITCHING
// =========================================================================
function setViewMode(mode) {
  state.viewMode = mode;
  const dGuest = document.getElementById('desktop-guest-btn');
  const dCouple = document.getElementById('desktop-couple-btn');
  const mBtn = document.getElementById('mobile-mode-btn');
  const bottomNav = document.getElementById('bottom-nav');

  if (mode === 'guest') {
    if (dGuest) dGuest.className = 'px-5 py-1.5 rounded-full text-xs font-medium transition-all bg-terracotta text-white shadow-sm';
    if (dCouple) dCouple.className = 'px-5 py-1.5 rounded-full text-xs font-medium transition-all text-espresso-muted hover:text-espresso';
    if (mBtn) mBtn.textContent = 'Couple View';
    if (bottomNav) bottomNav.classList.remove('hidden');
  } else {
    if (dCouple) dCouple.className = 'px-5 py-1.5 rounded-full text-xs font-medium transition-all bg-sage text-white shadow-sm';
    if (dGuest) dGuest.className = 'px-5 py-1.5 rounded-full text-xs font-medium transition-all text-espresso-muted hover:text-espresso';
    if (mBtn) mBtn.textContent = 'Guest View';
    //bottomNav.classList.add('hidden'); //<---Hides the bottom nav bar in Couple View
  }
  render();
  document.getElementById('app-content').scrollTop = 0;
}

function toggleViewMode() {
  setViewMode(state.viewMode === 'guest' ? 'couple' : 'guest');
}

function switchTab(tab) {
  state.viewMode = tab === 'admin' ? 'couple' : 'guest';
  state.activeTab = tab;
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-tab') === tab;
    btn.classList.toggle('text-terracotta', isActive && tab !== 'admin');
    btn.classList.toggle('text-sage', isActive && tab === 'admin');
    btn.classList.toggle('text-espresso-soft', !isActive);
    const label = btn.querySelector('span:last-child');
    if (label) {
      label.className = isActive
        ? 'text-[10px] font-semibold tracking-wide'
        : 'text-[10px] font-medium tracking-wide';
    }
  });
  render();
  document.getElementById('app-content').scrollTop = 0;
}

function openAdminTab() {
  switchTab('admin');
}

// =========================================================================
// TOAST & MODAL UTILITIES
// =========================================================================
function showToast(message, icon = 'check-circle') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast-pop bg-espresso text-white text-[11px] font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-white/10';
  toast.innerHTML = `<i data-lucide="${icon}" class="w-3.5 h-3.5 text-terracotta shrink-0"></i><span>${message}</span>`;
  container.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => toast.remove(), 2700);
}

function openModal(html) {
  document.getElementById('modal-card').innerHTML = html;
  document.getElementById('modal-overlay').classList.remove('hidden');
  lucide.createIcons();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

function closeModalOnBackdrop(e) {
  if (e.target.id === 'modal-overlay') closeModal();
}

function openNotificationsModal() {
  const dot = document.getElementById('notif-dot');
  if (dot) dot.classList.add('hidden');
  openModal(`
    <div class="p-5">
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-serif italic text-2xl font-semibold text-espresso">Trip Updates</h3>
        <button onclick="closeModal()" class="p-1 text-espresso-soft hover:text-espresso"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <div class="space-y-2.5 text-xs">
        <div class="p-3 rounded-2xl bg-terracotta-soft border border-terracotta/25">
          <div class="font-semibold text-espresso">Latest Broadcast</div>
          <p class="text-espresso-muted mt-0.5">${state.broadcast.text}</p>
          <div class="text-[10px] text-terracotta mt-1">${state.broadcast.author} • ${state.broadcast.time}</div>
        </div>
        <div class="p-3 rounded-2xl bg-sage-soft border border-sage/20">
          <div class="font-semibold text-espresso">Private Transfer Ready</div>
          <p class="text-espresso-muted mt-0.5">Non-stop SUV confirmed at CUN Terminal 4 for 1:45 PM.</p>
        </div>
        <div class="p-3 rounded-2xl bg-gold-soft border border-gold/25">
          <div class="font-semibold text-espresso">Payment Reminder</div>
          <p class="text-espresso-muted mt-0.5">Final balance due ${state.payment.dueDate}.</p>
        </div>
      </div>
    </div>
  `);
}

// =========================================================================
// INTERACTIVE HANDLERS
// =========================================================================
function selectDay(dayId) {
  state.selectedDay = dayId;
  render();
}

function setRsvp(dayId, eventId, choice) {
  const ev = state.events[dayId].find((e) => e.id === eventId);
  if (!ev || ev.rsvp === choice) return;

  if (ev.rsvp === 'going') ev.going = Math.max(0, ev.going - 1);
  if (ev.rsvp === 'maybe') ev.maybe = Math.max(0, ev.maybe - 1);
  if (ev.rsvp === 'decline') ev.decline = Math.max(0, ev.decline - 1);

  ev.rsvp = choice;
  if (choice === 'going') ev.going++;
  if (choice === 'maybe') ev.maybe++;
  if (choice === 'decline') ev.decline++;

  saveDemoEvents();
  const labels = { going: 'Going', maybe: 'Maybe', decline: 'Declined' };
  showToast(`RSVP updated to "${labels[choice]}"`, 'check-circle');
  render();
}

function toggleFaq(key) {
  state.openFaq = state.openFaq === key ? null : key;
  render();
}

function openPaymentModal() {
  const remaining = state.payment.total - state.payment.paid;
  if (remaining <= 0) {
    showToast('Your room reservation is paid in full!', 'sparkles');
    return;
  }
  openModal(`
    <div class="p-5">
      <div class="flex items-center justify-between mb-2">
        <h3 class="font-serif italic text-2xl font-semibold text-espresso">Make a Payment</h3>
        <button onclick="closeModal()" class="p-1 text-espresso-soft"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <p class="text-xs text-espresso-muted mb-4">Booking <span class="font-semibold text-espresso">${state.payment.confirmation}</span> • Balance: <span class="font-semibold text-terracotta">$${remaining.toLocaleString()}</span></p>
      <div class="space-y-2.5">
        <button onclick="applyPayment(${Math.min(400, remaining)})" class="w-full p-3.5 rounded-2xl border border-sand bg-ivory hover:border-sage flex items-center justify-between text-xs font-medium transition">
          <span>Pay Installment</span>
          <span class="font-semibold text-sage">$${Math.min(400, remaining).toLocaleString()}</span>
        </button>
        <button onclick="applyPayment(${remaining})" class="w-full p-3.5 rounded-2xl bg-terracotta text-white hover:bg-terracotta-dark flex items-center justify-between text-xs font-medium shadow-sm transition">
          <span>Pay Remaining Balance</span>
          <span>$${remaining.toLocaleString()}</span>
        </button>
      </div>
    </div>
  `);
}

function applyPayment(amount) {
  state.payment.paid = Math.min(state.payment.total, state.payment.paid + amount);
  closeModal();
  showToast(`$${amount.toLocaleString()} payment applied!`, 'credit-card');
  render();
}

function switchChannel(ch) {
  state.activeChannel = ch;
  render();
  const feed = document.getElementById('chat-feed');
  if (feed) feed.scrollTop = feed.scrollHeight;
}

function sendMessage(e) {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  state.messages[state.activeChannel].push({
    sender: 'You',
    time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    text,
    mine: true,
    avatar: 'Y',
  });
  input.value = '';
  render();
  const feed = document.getElementById('chat-feed');
  if (feed) feed.scrollTop = feed.scrollHeight;
}

function setGalleryFilter(cat) {
  state.galleryFilter = cat;
  render();
}

function togglePhotoLike(id) {
  const photo = state.photos.find((p) => p.id === id);
  if (!photo) return;
  photo.liked = !photo.liked;
  photo.likes += photo.liked ? 1 : -1;
  render();
}

function openLightbox(id) {
  const p = state.photos.find((item) => item.id === id);
  if (!p) return;
  openModal(`
    <div class="overflow-hidden">
      <div class="relative aspect-[4/3] w-full" style="background: ${p.bg}">
        ${p.svg}
        <button onclick="closeModal()" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-espresso/60 text-white flex items-center justify-center backdrop-blur">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
        <span class="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-white/90 text-espresso px-2.5 py-1 rounded-full">${p.category}</span>
      </div>
      <div class="p-4 flex items-center justify-between gap-3">
        <div>
          <p class="text-xs font-semibold text-espresso">${p.caption}</p>
          <p class="text-[11px] text-espresso-muted mt-0.5">Shared by ${p.author}</p>
        </div>
        <button onclick="togglePhotoLike('${p.id}'); openLightbox('${p.id}')" class="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full border border-sand text-xs font-medium ${p.liked ? 'bg-terracotta-soft text-terracotta border-terracotta/30' : 'text-espresso-muted'}">
          <i data-lucide="heart" class="w-3.5 h-3.5 ${p.liked ? 'fill-terracotta' : ''}"></i>
          <span>${p.likes}</span>
        </button>
      </div>
    </div>
  `);
}

function openUploadModal() {
  openModal(`
    <div class="p-5">
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-serif italic text-2xl font-semibold text-espresso">Upload a Photo</h3>
        <button onclick="closeModal()" class="p-1 text-espresso-soft"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <label class="block text-[11px] font-medium text-espresso-muted mb-1">Caption</label>
      <input id="upload-caption" type="text" placeholder="Poolside cheers with the crew!" class="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-ivory text-xs focus:outline-none focus:border-terracotta mb-3" />
      <label class="block text-[11px] font-medium text-espresso-muted mb-1">Album</label>
      <select id="upload-cat" class="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-ivory text-xs focus:outline-none focus:border-terracotta mb-4">
        <option>Arrivals</option>
        <option>Welcome Party</option>
        <option>Ceremony</option>
      </select>
      <button onclick="submitPhoto()" class="w-full py-2.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-xs font-semibold shadow-sm transition">
        Share to Wedding Gallery
      </button>
    </div>
  `);
}

function submitPhoto() {
  const cap = (document.getElementById('upload-caption').value || '').trim() || 'Making memories in Costa Mujeres!';
  const cat = document.getElementById('upload-cat').value;
  state.photos.unshift({
    id: 'p' + Date.now(),
    category: cat,
    author: 'You',
    caption: cap,
    likes: 1,
    liked: true,
    bg: 'linear-gradient(155deg, #D5B9AE 0%, #E7E0DA 58%, #F7F5F4 100%)',
    svg: `<svg viewBox="0 0 220 180" class="w-full h-full"><circle cx="110" cy="74" r="32" fill="#F7F5F4" opacity="0.72"/><path d="M0,124 Q60,110 120,124 T220,124 L220,180 L0,180 Z" fill="#995C64" opacity="0.55"/><path d="M0,140 Q60,130 120,140 T220,140 L220,180 L0,180 Z" fill="#F7F5F4" opacity="0.9"/></svg>`,
  });
  closeModal();
  showToast('Photo added to the shared gallery!', 'camera');
  render();
}

function sendBroadcast(e) {
  e.preventDefault();
  const input = document.getElementById('broadcast-input');
  const text = input.value.trim();
  if (!text) return;
  state.broadcast = {
    author: 'Ariana & Leo (Couple)',
    time: 'Just now',
    text,
    isNew: true,
  };
  const dot = document.getElementById('notif-dot');
  if (dot) dot.classList.remove('hidden');
  showToast('Broadcast sent to all guests!', 'megaphone');
  switchTab('home');
}

function updateGuestSearch(val) {
  state.guestSearch = val;
  render();
  const el = document.getElementById('rooming-search');
  if (el) {
    el.focus();
    el.setSelectionRange(val.length, val.length);
  }
}

// =========================================================================
// VIEW RENDERERS
// =========================================================================
function renderHomeView() {
  const dayEvents = state.events[state.selectedDay] || [];
  return `
    <div class="view-enter space-y-4">
      <!-- Warm Hero Banner -->
      <div class="relative mx-4 mt-4 rounded-3xl overflow-hidden shadow-md border border-sand">
        <div class="h-48 px-5 py-5 flex flex-col justify-between text-white relative"
             style="background: linear-gradient(150deg, #3C3B3B 0%, #995C64 52%, #C7979C 100%);">
          <!-- Subtle decorative arch -->
          <svg class="absolute right-[-22px] bottom-[-18px] w-44 h-44 opacity-20" viewBox="0 0 120 120">
            <path d="M18,120 L18,52 A42,42 0 0,1 102,52 L102,120" fill="none" stroke="#F7F5F4" stroke-width="5"/>
            <circle cx="60" cy="48" r="10" fill="#F7F5F4"/>
          </svg>

          <div class="flex items-center justify-between relative z-10">
            <span class="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] bg-white/20 backdrop-blur-sm border border-white/25 px-3 py-1 rounded-full">
              <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
              42 Days to Paradise
            </span>
            <div class="w-9 h-9 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center font-serif italic text-base font-semibold">
              A&amp;L
            </div>
          </div>

          <div class="relative z-10">
            <p class="text-[10px] uppercase tracking-[0.22em] text-white/90 font-medium">Villas Boramar • June 13, 2025</p>
            <h1 class="font-serif italic text-[32px] leading-tight font-semibold mt-0.5">Ariana &amp; Leo</h1>
            <p class="text-[11px] text-white/90 flex items-center gap-1 mt-0.5">
              <i data-lucide="map-pin" class="w-3 h-3"></i>
              Costa Mujeres, Mexico
            </p>
          </div>
        </div>
      </div>

      <!-- Live Broadcast Announcement Banner -->
      <div class="mx-4 rounded-2xl bg-terracotta-soft border border-terracotta/30 p-3.5 shadow-sm">
        <div class="flex items-start gap-2.5">
          <div class="w-8 h-8 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0 mt-0.5">
            <i data-lucide="megaphone" class="w-4 h-4"></i>
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-semibold uppercase tracking-wider text-terracotta">Live Announcement</span>
              <span class="text-[10px] text-espresso-muted">${state.broadcast.time}</span>
            </div>
            <p class="text-xs font-medium text-espresso leading-snug mt-0.5">${state.broadcast.text}</p>
            <p class="text-[10px] text-espresso-muted mt-1">— ${state.broadcast.author}</p>
          </div>
        </div>
      </div>

      <!-- Day Selector Pills -->
      <div class="px-4">
        <div class="flex items-center justify-between mb-2">
          <h2 class="font-serif italic text-xl font-semibold text-espresso">Wedding Itinerary</h2>
          <span class="text-[10px] font-medium text-sage uppercase tracking-wider">EST / Local Sync</span>
        </div>
        <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          ${state.days.map((d) => {
            const active = d.id === state.selectedDay;
            return `
              <button
                onclick="selectDay('${d.id}')"
                class="shrink-0 px-3.5 py-2 rounded-2xl text-left border transition-all ${
                  active
                    ? 'bg-espresso text-white border-espresso shadow-sm'
                    : 'bg-white text-espresso border-sand hover:border-terracotta/40'
                }"
              >
                <div class="text-[11px] font-semibold leading-tight">${d.label}</div>
                <div class="text-[10px] ${active ? 'text-white/75' : 'text-espresso-soft'} mt-0.5">${d.short}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Event Cards with Interactive RSVP Toggles -->
      <div class="px-4 space-y-3">
        ${dayEvents.map((ev) => `
          <article class="bg-white rounded-3xl border border-sand p-4 shadow-sm">
            <div class="flex items-start justify-between gap-2">
              <span class="inline-flex items-center gap-1 text-[10px] font-semibold text-sage bg-sage-soft px-2.5 py-1 rounded-full">
                <i data-lucide="clock" class="w-3 h-3"></i>
                ${ev.time}
              </span>
              <span class="text-[10px] font-medium text-gold bg-gold-soft px-2.5 py-1 rounded-full">${ev.dress}</span>
            </div>

            <h3 class="font-serif text-[21px] leading-snug font-semibold text-espresso mt-2.5">${ev.title}</h3>
            <p class="text-[11px] text-espresso-muted flex items-center gap-1 mt-0.5">
              <i data-lucide="map-pin" class="w-3 h-3 text-terracotta"></i>
              ${ev.location}
            </p>
            <p class="text-xs text-espresso-muted leading-relaxed mt-2">${ev.desc}</p>

            <!-- RSVP Toggle Buttons -->
            ${ev.rsvpEnabled !== false ? `
              <div class="mt-3.5 pt-3 border-t border-sand/80">
                <div class="flex items-center justify-between text-[10px] text-espresso-soft mb-2">
                  <span>Your RSVP</span>
                  <span>${ev.going} Going • ${ev.maybe} Maybe</span>
                </div>
                <div class="grid grid-cols-3 gap-1.5">
                  <button
                    onclick="setRsvp('${state.selectedDay}', '${ev.id}', 'going')"
                    class="py-1.5 rounded-full text-[11px] font-medium border transition-all ${
                      ev.rsvp === 'going'
                        ? 'bg-sage text-white border-sage shadow-sm'
                        : 'bg-ivory text-espresso-muted border-sand hover:border-sage'
                    }"
                  >
                    Going
                  </button>
                  <button
                    onclick="setRsvp('${state.selectedDay}', '${ev.id}', 'maybe')"
                    class="py-1.5 rounded-full text-[11px] font-medium border transition-all ${
                      ev.rsvp === 'maybe'
                        ? 'bg-gold text-white border-gold shadow-sm'
                        : 'bg-ivory text-espresso-muted border-sand hover:border-gold'
                    }"
                  >
                    Maybe
                  </button>
                  <button
                    onclick="setRsvp('${state.selectedDay}', '${ev.id}', 'decline')"
                    class="py-1.5 rounded-full text-[11px] font-medium border transition-all ${
                      ev.rsvp === 'decline'
                        ? 'bg-terracotta text-white border-terracotta shadow-sm'
                        : 'bg-ivory text-espresso-muted border-sand hover:border-terracotta'
                    }"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ` : ''}
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function renderTravelView() {
  const pct = Math.round((state.payment.paid / state.payment.total) * 100);
  const remaining = state.payment.total - state.payment.paid;
  const faqs = [
    { key: 'dress', q: 'What is the dress code for the weekend?', a: 'Friday’s Welcome Party is All-White Resort Chic. Saturday’s ceremony & reception are Beach Formal (linen suits, midi/maxi dresses, block heels or dressy flats).' },
    { key: 'tips', q: 'Should I bring USD or Mexican Pesos?', a: 'Both are accepted across Costa Mujeres. Small USD bills ($1s and $5s) are great for tipping shuttle drivers, bellhops, and bartenders.' },
    { key: 'resort', q: 'Is Villas Boramar all-inclusive?', a: 'Yes! Your Barefoot Bridal group rate includes all dining, top-shelf cocktails, 24-hour room service, Wi-Fi, and non-motorized water sports.' },
  ];

  return `
    <div class="view-enter p-4 space-y-4">
      <div>
        <h2 class="font-serif italic text-[28px] leading-none font-semibold text-espresso">Travel Hub</h2>
        <p class="text-xs text-espresso-muted mt-1">Villas Boramar room block, payments &amp; private transfers</p>
      </div>

      <!-- Room Block Reservation Card -->
      <div class="bg-white rounded-3xl border border-sand p-4 shadow-sm">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta">Confirmed Reservation</span>
            <h3 class="font-serif text-[22px] font-semibold text-espresso leading-tight mt-0.5">${state.payment.roomType}</h3>
            <p class="text-xs text-espresso-muted mt-0.5">${state.payment.dates}</p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-sage-soft text-sage text-[10px] font-semibold border border-sage/20 shrink-0">${state.payment.confirmation}</span>
        </div>

        <!-- Payment Plan Tracker -->
        <div class="mt-4 pt-3.5 border-t border-sand/80">
          <div class="flex items-center justify-between text-xs mb-1.5">
            <span class="font-medium text-espresso">Payment Plan Progress</span>
            <span class="font-semibold text-sage">${pct}% Paid</span>
          </div>
          <div class="w-full h-2.5 bg-sand/70 rounded-full overflow-hidden">
            <div class="progress-fill h-full rounded-full bg-gradient-to-r from-sage to-terracotta" style="width: ${pct}%"></div>
          </div>
          <div class="flex items-center justify-between text-[11px] text-espresso-muted mt-2">
            <span>Paid: <strong class="text-espresso">$${state.payment.paid.toLocaleString()}</strong></span>
            <span>Remaining: <strong class="text-terracotta">$${remaining.toLocaleString()}</strong></span>
          </div>
          <button
            onclick="openPaymentModal()"
            class="w-full mt-3 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-xs font-semibold shadow-sm transition flex items-center justify-center gap-1.5"
          >
            <i data-lucide="credit-card" class="w-3.5 h-3.5"></i>
            ${remaining > 0 ? `Make Payment (Due ${state.payment.dueDate})` : 'Paid in Full • View Receipt'}
          </button>
        </div>
      </div>

      <!-- Flight & Private Non-Stop Transfer Voucher -->
      <div class="bg-white rounded-3xl border border-sand p-4 shadow-sm">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-sage-soft text-sage flex items-center justify-center">
              <i data-lucide="car-front" class="w-4 h-4"></i>
            </div>
            <div>
              <h3 class="text-xs font-semibold text-espresso">Private Airport Transfer</h3>
              <p class="text-[10px] text-espresso-muted">Non-Stop Shared SUV • Voucher #TX-884</p>
            </div>
          </div>
          <span class="text-[10px] font-semibold text-sage bg-sage-soft px-2 py-0.5 rounded-full">Confirmed</span>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs bg-ivory rounded-2xl p-3 border border-sand/80">
          <div>
            <div class="text-[10px] uppercase tracking-wider text-espresso-soft">Flight</div>
            <div class="font-semibold text-espresso mt-0.5">AA 1492 • CLT → CUN</div>
          </div>
          <div>
            <div class="text-[10px] uppercase tracking-wider text-espresso-soft">Pickup Time</div>
            <div class="font-semibold text-espresso mt-0.5">Jun 12 • 1:45 PM</div>
          </div>
          <div class="col-span-2 pt-2 border-t border-sand/70">
            <div class="text-[10px] uppercase tracking-wider text-espresso-soft">Meeting Spot</div>
            <div class="font-medium text-espresso mt-0.5">Terminal 4, Outside Friends &amp; Family Door • Look for “Ariana &amp; Leo” sign</div>
          </div>
        </div>
      </div>

      <!-- Expandable Resort FAQ Accordion -->
      <div class="bg-white rounded-3xl border border-sand overflow-hidden shadow-sm">
        <div class="px-4 py-3 border-b border-sand/80">
          <h3 class="font-serif text-xl font-semibold text-espresso">Resort FAQs</h3>
        </div>
        <div class="divide-y divide-sand/70">
          ${faqs.map((f) => {
            const isOpen = state.openFaq === f.key;
            return `
              <div class="faq-item ${isOpen ? 'open' : ''}">
                <button onclick="toggleFaq('${f.key}')" class="w-full px-4 py-3 text-left flex items-center justify-between gap-3">
                  <span class="text-xs font-medium text-espresso">${f.q}</span>
                  <i data-lucide="chevron-down" class="faq-chevron w-4 h-4 text-espresso-soft shrink-0"></i>
                </button>
                <div class="faq-body px-4">
                  <p class="text-[11px] text-espresso-muted leading-relaxed pb-3.5">${f.a}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Prominent 24/7 Concierge Button -->
      <div class="rounded-3xl bg-espresso text-white p-4 shadow-md">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-full bg-terracotta flex items-center justify-center shrink-0">
            <i data-lucide="headphones" class="w-5 h-5 text-white"></i>
          </div>
          <div>
            <h3 class="text-xs font-semibold">24/7 Barefoot Bridal Concierge</h3>
            <p class="text-[11px] text-white/75">Need flight help or last-minute changes?</p>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button onclick="showToast('Calling Barefoot Bridal 24/7 desk...', 'phone')" class="py-2.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition">
            <i data-lucide="phone" class="w-3.5 h-3.5"></i>
            Call Support
          </button>
          <button onclick="showToast('Opening SMS to specialist Diana...', 'message-square')" class="py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition">
            <i data-lucide="message-square" class="w-3.5 h-3.5"></i>
            Text Us
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderChatView() {
  const msgs = state.messages[state.activeChannel] || [];
  return `
    <div class="view-enter flex flex-col h-full">
      <div class="px-4 pt-4 pb-2 shrink-0">
        <h2 class="font-serif italic text-[28px] leading-none font-semibold text-espresso">Guest Chat</h2>
        <p class="text-xs text-espresso-muted mt-1">Connect with wedding guests &amp; your travel specialist</p>

        <!-- Channel Pills -->
        <div class="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          ${state.channels.map((ch) => {
            const active = ch === state.activeChannel;
            return `
              <button
                onclick="switchChannel('${ch}')"
                class="shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-medium border transition ${
                  active
                    ? 'bg-terracotta text-white border-terracotta shadow-sm'
                    : 'bg-white text-espresso-muted border-sand hover:border-terracotta/40'
                }"
              >
                ${ch}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Message Feed -->
      <div id="chat-feed" class="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-3">
        ${msgs.map((m) => `
          <div class="flex items-end gap-2 ${m.mine ? 'justify-end' : 'justify-start'}">
            ${!m.mine ? `
              <div class="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[11px] font-semibold ${m.isStaff ? 'bg-sage text-white' : 'bg-gold-soft text-espresso border border-gold/30'}">
                ${m.avatar}
              </div>
            ` : ''}
            <div class="max-w-[78%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
              m.mine
                ? 'bg-terracotta text-white rounded-br-sm'
                : 'bg-white text-espresso border border-sand rounded-bl-sm'
            }">
              ${!m.mine ? `<div class="text-[10px] font-semibold ${m.isStaff ? 'text-sage' : 'text-gold'} mb-0.5">${m.sender}</div>` : ''}
              <p class="text-xs leading-relaxed">${m.text}</p>
              <div class="text-[9px] mt-1 ${m.mine ? 'text-white/75 text-right' : 'text-espresso-soft'}">${m.time}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Input Box -->
      <form onsubmit="sendMessage(event)" class="px-4 py-3 bg-white border-t border-sand flex items-center gap-2 shrink-0">
        <input
          id="chat-input"
          type="text"
          placeholder="Message ${state.activeChannel}..."
          class="flex-1 px-4 py-2.5 rounded-full bg-ivory border border-sand text-xs focus:outline-none focus:border-terracotta"
        />
        <button
          type="submit"
          class="w-10 h-10 rounded-full bg-sage hover:bg-sage-dark text-white flex items-center justify-center shrink-0 shadow-sm transition"
          aria-label="Send message"
        >
          <i data-lucide="send" class="w-4 h-4"></i>
        </button>
      </form>
    </div>
  `;
}

function renderGalleryView() {
  const filters = ['All', 'Arrivals', 'Welcome Party', 'Ceremony'];
  const filtered = state.galleryFilter === 'All'
    ? state.photos
    : state.photos.filter((p) => p.category === state.galleryFilter);

  return `
    <div class="view-enter p-4 space-y-4">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h2 class="font-serif italic text-[28px] leading-none font-semibold text-espresso">Photo Gallery</h2>
          <p class="text-xs text-espresso-muted mt-1">Shared memories from Costa Mujeres</p>
        </div>
        <button
          onclick="openUploadModal()"
          class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-[11px] font-semibold shadow-sm transition"
        >
          <i data-lucide="plus" class="w-3.5 h-3.5"></i>
          Upload Photo
        </button>
      </div>

      <!-- Filter Pills -->
      <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        ${filters.map((f) => {
          const active = f === state.galleryFilter;
          return `
            <button
              onclick="setGalleryFilter('${f}')"
              class="shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-medium border transition ${
                active
                  ? 'bg-espresso text-white border-espresso shadow-sm'
                  : 'bg-white text-espresso-muted border-sand hover:border-espresso/30'
              }"
            >
              ${f}
            </button>
          `;
        }).join('')}
      </div>

      <!-- 2-Column Photo Grid -->
      <div class="grid grid-cols-2 gap-3">
        ${filtered.map((p) => `
          <div class="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm flex flex-col">
            <button onclick="openLightbox('${p.id}')" class="relative aspect-[4/3.6] w-full text-left overflow-hidden group" style="background: ${p.bg}">
              ${p.svg}
              <span class="absolute top-2 left-2 text-[9px] font-semibold uppercase tracking-wider bg-white/90 text-espresso px-2 py-0.5 rounded-full">${p.category}</span>
            </button>
            <div class="p-2.5 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="text-[11px] font-medium text-espresso truncate">${p.caption}</p>
                <p class="text-[9px] text-espresso-soft truncate">${p.author}</p>
              </div>
              <button onclick="togglePhotoLike('${p.id}')" class="shrink-0 flex items-center gap-1 text-[11px] ${p.liked ? 'text-terracotta' : 'text-espresso-soft'}">
                <i data-lucide="heart" class="w-3.5 h-3.5 ${p.liked ? 'fill-terracotta' : ''}"></i>
                <span>${p.likes}</span>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCoupleView() {
  const q = state.guestSearch.trim().toLowerCase();
  const filteredGuests = state.roomingList.filter((g) =>
    !q || g.name.toLowerCase().includes(q) || g.room.toLowerCase().includes(q) || g.status.toLowerCase().includes(q)
  );

  const badgeStyle = (status) => {
    if (status === 'Paid') return 'bg-sage-soft text-sage border-sage/25';
    if (status === 'Deposit') return 'bg-gold-soft text-gold border-gold/25';
    return 'bg-terracotta-soft text-terracotta border-terracotta/25';
  };

  return `
    <div class="view-enter p-4 space-y-4">
      <div class="mb-1">
        <span class="text-[10px] font-semibold uppercase tracking-[0.18em] text-sage">Couple Admin Studio</span>
        <h2 class="font-serif italic text-[28px] leading-none font-semibold text-espresso mt-0.5">Dashboard</h2>
      </div>

      <!-- KPI Metric Cards -->
      <div class="grid grid-cols-2 gap-2.5">
        <div class="bg-white rounded-2xl border border-sand p-3.5 shadow-sm">
          <div class="text-[10px] uppercase tracking-wider text-espresso-soft font-medium">Guests Booked</div>
          <div class="font-serif text-3xl font-semibold text-espresso leading-tight mt-0.5">82 <span class="font-sans text-xs font-normal text-sage">/ 90</span></div>
        </div>
        <div class="bg-white rounded-2xl border border-sand p-3.5 shadow-sm">
          <div class="text-[10px] uppercase tracking-wider text-espresso-soft font-medium">App Active</div>
          <div class="font-serif text-3xl font-semibold text-espresso leading-tight mt-0.5">74 <span class="font-sans text-xs font-normal text-sage">90%</span></div>
        </div>
        <div class="col-span-2 bg-white rounded-2xl border border-sand p-3.5 shadow-sm">
          <div class="flex items-center justify-between text-xs mb-1.5">
            <span class="font-medium text-espresso">Room nights toward Free (generic) promo</span>
            <span class="font-semibold text-gold">76 / 80</span>
          </div>
          <div class="w-full h-2.5 bg-sand/70 rounded-full overflow-hidden">
            <div class="progress-fill h-full rounded-full bg-gradient-to-r from-gold to-terracotta" style="width: 95%"></div>
          </div>
          <p class="text-[10px] text-espresso-muted mt-1.5">Just 4 room nights away from unlocking your Free (generic) promo perk!</p>
        </div>
        <div class="col-span-2 bg-terracotta-soft rounded-2xl border border-terracotta/25 p-3 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i data-lucide="clock-alert" class="w-4 h-4 text-terracotta"></i>
            <span class="text-xs font-medium text-espresso">Pending Event RSVPs</span>
          </div>
          <span class="px-2.5 py-0.5 rounded-full bg-terracotta text-white text-xs font-semibold">8</span>
        </div>
      </div>

      <!-- Live Broadcast Alert Composer -->
      <form onsubmit="sendBroadcast(event)" class="bg-white rounded-3xl border border-sand p-4 shadow-sm">
        <div class="flex items-center gap-2 mb-2">
          <i data-lucide="megaphone" class="w-4 h-4 text-terracotta"></i>
          <h3 class="text-xs font-semibold text-espresso">Broadcast Alert Composer</h3>
        </div>
        <p class="text-[11px] text-espresso-muted mb-2.5">Updates the live announcement banner on Guest View immediately.</p>
        <textarea
          id="broadcast-input"
          rows="2"
          placeholder="e.g., Shuttles for the Welcome Party leave the lobby at 5:45 PM sharp!"
          class="w-full p-3 rounded-2xl bg-ivory border border-sand text-xs focus:outline-none focus:border-terracotta resize-none"
        ></textarea>
        <button
          type="submit"
          class="w-full mt-2.5 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-xs font-semibold shadow-sm transition flex items-center justify-center gap-1.5"
        >
          <i data-lucide="send" class="w-3.5 h-3.5"></i>
          Send Live Broadcast
        </button>
      </form>

      <!-- Itinerary Events Manager Card (Admin & Agent) -->
      <div class="bg-white rounded-2xl p-4 border border-porcelain shadow-sm space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <h3 class="font-semibold text-sm text-espresso">Itinerary Events</h3>
              <span class="text-[9px] font-semibold uppercase tracking-wider text-sage bg-sage/10 px-2 py-0.5 rounded-full">
                Admin / Agent
              </span>
            </div>
            <p class="text-[11px] text-charcoal-muted mt-0.5">Manage events shown on the guest schedule.</p>
          </div>

          <button
            type="button"
            onclick="openAddEventModal()"
            class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sage text-white text-xs font-semibold shadow-sm hover:opacity-95 active:scale-95 transition shrink-0"
          >
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            Event
          </button>
        </div>

        <!-- Current Scheduled Events List -->
        <div class="border-t border-porcelain pt-3 space-y-2">
          ${state.days.flatMap((d) =>
            (state.events[d.id] || []).map((ev, idx) => `
              <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-ivory/70 border border-sand/70">
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-espresso truncate">${ev.title}</p>
                  <p class="text-[10px] text-charcoal-muted truncate mt-0.5">
                    ${d.label} (${d.short}) • ${ev.time} • ${ev.location}
                  </p>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onclick="openAddEventModal('${d.id}', '${ev.id}')"
                    class="p-1.5 rounded-lg text-charcoal-muted hover:text-sage hover:bg-sage-soft transition"
                    aria-label="Edit event"
                  >
                    <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                  </button>
                  <button
                    type="button"
                    onclick="deleteItineraryEvent('${d.id}', ${idx})"
                    class="p-1.5 rounded-lg text-charcoal-muted hover:text-red-600 hover:bg-red-50 transition"
                    aria-label="Delete event"
                  >
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `)
          ).join('') || `<p class="text-[11px] text-charcoal-muted italic py-1">No events scheduled yet. Tap <strong>+ Event</strong> to add one.</p>`}
        </div>
      </div>
      
      <!-- Searchable Rooming List -->
      <div class="bg-white rounded-3xl border border-sand p-4 shadow-sm">
        <div class="flex items-center justify-between mb-2.5">
          <h3 class="font-serif text-xl font-semibold text-espresso">Rooming List</h3>
          <span class="text-[10px] text-espresso-soft">${filteredGuests.length} shown</span>
        </div>
        <div class="relative mb-3">
          <i data-lucide="search" class="w-3.5 h-3.5 text-espresso-soft absolute left-3 top-1/2 -translate-y-1/2"></i>
          <input
            id="rooming-search"
            type="text"
            value="${state.guestSearch}"
            oninput="updateGuestSearch(this.value)"
            placeholder="Search guest, room, or status..."
            class="w-full pl-8 pr-3 py-2 rounded-full bg-ivory border border-sand text-xs focus:outline-none focus:border-sage"
          />
        </div>
        <div class="divide-y divide-sand/70">
          ${filteredGuests.map((g) => `
            <div class="py-2.5 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-semibold text-espresso truncate">${g.name}</div>
                <div class="text-[10px] text-espresso-muted truncate">${g.room} • Arrives ${g.arrival}</div>
              </div>
              <span class="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${badgeStyle(g.status)}">
                ${g.status}
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// MAIN RENDER
// =========================================================================
function render() {
  const container = document.getElementById('app-content');
  if (state.viewMode === 'couple') {
    container.innerHTML = renderCoupleView();
  } else {
    if (state.activeTab === 'home') container.innerHTML = renderHomeView();
    else if (state.activeTab === 'travel') container.innerHTML = renderTravelView();
    else if (state.activeTab === 'chat') container.innerHTML = renderChatView();
    else if (state.activeTab === 'gallery') container.innerHTML = renderGalleryView();
  }
  lucide.createIcons();
}

window.addEventListener('DOMContentLoaded', () => {
  render();
});

// =========================================================================
// SPLASH / AUTH GATE (PROTOTYPE MOCK)
// =========================================================================
function handleGroupLogin() {
  const input = document.getElementById('group-code-input');
  const errorEl = document.getElementById('auth-error');
  const code = (input.value || '').trim().toUpperCase();

  if (code === 'GUEST') {
    errorEl.classList.add('hidden');
    unlockHub('guest', false);
  } else if (code === 'COUPLE') {
    errorEl.classList.add('hidden');
    unlockHub('couple', false);
  } else {
    errorEl.classList.remove('hidden');
  }
}

function enterDemoMode() {
  document.getElementById('auth-error').classList.add('hidden');
  unlockHub('guest', true);
}

function unlockHub(mode, showToggles) {
  const authScreen = document.getElementById('auth-screen');
  if (authScreen) {
    authScreen.classList.add('hidden');
    authScreen.style.display = 'none';
  }

  // Keep the header toggle hidden for real-code logins; show in Demo mode only
  const desktopToggle = document.getElementById('desktop-guest-btn')?.parentElement;
  const mobileToggle = document.getElementById('mobile-mode-btn');
  if (desktopToggle) desktopToggle.classList.toggle('hidden', !showToggles);
  if (mobileToggle) mobileToggle.classList.toggle('hidden', !showToggles);

  // Show the 5th "Admin" bottom nav tab for Couple logins and Demo mode
  const adminNavBtn = document.getElementById('nav-admin-btn');
  const allowAdmin = showToggles || mode === 'couple';
  if (adminNavBtn) adminNavBtn.classList.toggle('hidden', !allowAdmin);

  if (mode === 'couple') {
    switchTab('admin');
  } else {
    switchTab('home');
  }
  if (window.lucide) lucide.createIcons();
}

function logoutToSplash() {
  const authScreen = document.getElementById('auth-screen');
  if (authScreen) {
    authScreen.classList.remove('hidden');
    authScreen.style.display = '';
  }

  document.getElementById('group-code-input').value = '';
  document.getElementById('auth-error').classList.add('hidden');
}

// =========================================================================
// ITINERARY EVENTS MANAGER (ADMIN & ASSIGNED AGENT)
// =========================================================================
function openAddEventModal(dayId = null, eventId = null) {
  const modal = document.getElementById('add-event-modal');
  const form = document.getElementById('add-event-form');
  const titleEl = document.getElementById('event-modal-title');
  const submitBtn = document.getElementById('event-submit-btn');
  if (!modal || !form) return;

  form.reset();
  document.getElementById('event-edit-id').value = '';
  document.getElementById('event-edit-day').value = '';
  document.getElementById('event-rsvp-enabled').checked = true;

  if (dayId && eventId && state.events[dayId]) {
    const ev = state.events[dayId].find((item) => item.id === eventId);
    if (ev) {
      titleEl.textContent = 'Edit Itinerary Event';
      submitBtn.textContent = 'Update Event';
      document.getElementById('event-edit-id').value = ev.id;
      document.getElementById('event-edit-day').value = dayId;
      document.getElementById('event-title-input').value = ev.title || '';
      document.getElementById('event-date-input').value = ev.date || '';
      document.getElementById('event-time-input').value = ev.startTimeRaw || '';
      document.getElementById('event-end-time-input').value = ev.endTimeRaw || '';
      document.getElementById('event-location-input').value = ev.location || '';
      document.getElementById('event-dress-input').value = ev.dress || '';
      document.getElementById('event-desc-input').value = ev.desc || '';
      document.getElementById('event-rsvp-enabled').checked = ev.rsvpEnabled !== false;
    }
  } else {
    titleEl.textContent = 'Add Itinerary Event';
    submitBtn.textContent = 'Save Event';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (window.lucide) lucide.createIcons();
}

function closeAddEventModal() {
  const modal = document.getElementById('add-event-modal');
  const form = document.getElementById('add-event-form');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (form) form.reset();
}

function formatEventTime(timeStr) {
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${ampm}`;
}

function saveDemoEvents() {
  try {
    localStorage.setItem('bfb_demo_events', JSON.stringify(state.events));
    localStorage.setItem('bfb_demo_days', JSON.stringify(state.days));
  } catch (err) {
    console.warn('Could not save events to localStorage', err);
  }
}

function ensureDayForDate(dateStr) {
  if (!dateStr) return state.selectedDay || 'thu';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const shortLabel = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const weekdayShort = dateObj.toLocaleDateString('en-US', { weekday: 'short' });

  // Reuse an existing day pill if its date matches
  const existing = state.days.find((day) => day.date === dateStr || day.short === shortLabel);
  if (existing) return existing.id;

  // Otherwise create a brand-new day pill and sort chronologically
  const newId = `day-${dateStr}`;
  state.days.push({
    id: newId,
    label: weekdayShort,
    short: shortLabel,
    date: dateStr,
  });
  state.days.sort((a, b) => (a.date || a.short).localeCompare(b.date || b.short));
  return newId;
}

function saveItineraryEvent(e) {
  e.preventDefault();

  const editId = document.getElementById('event-edit-id').value;
  const editDay = document.getElementById('event-edit-day').value;

  const title = document.getElementById('event-title-input').value.trim();
  const date = document.getElementById('event-date-input').value;
  const startTimeRaw = document.getElementById('event-time-input').value;
  const endTimeRaw = document.getElementById('event-end-time-input').value;
  const location = document.getElementById('event-location-input').value.trim();
  const dress = document.getElementById('event-dress-input').value.trim() || 'Resort Attire';
  const desc = document.getElementById('event-desc-input').value.trim();
  const rsvpEnabled = document.getElementById('event-rsvp-enabled').checked;

  if (!title || !date || !startTimeRaw || !location) return;

  const timeDisplay = endTimeRaw
    ? `${formatEventTime(startTimeRaw)} – ${formatEventTime(endTimeRaw)}`
    : formatEventTime(startTimeRaw);

  const targetDayId = ensureDayForDate(date);
  if (!state.events[targetDayId]) state.events[targetDayId] = [];

  if (editId && editDay && state.events[editDay]) {
    const idx = state.events[editDay].findIndex((item) => item.id === editId);
    if (idx !== -1) {
      const existing = state.events[editDay][idx];
      const updated = {
        ...existing,
        date,
        startTimeRaw,
        endTimeRaw,
        time: timeDisplay,
        title,
        location,
        dress,
        desc,
        rsvpEnabled,
      };
      if (editDay === targetDayId) {
        state.events[editDay][idx] = updated;
      } else {
        state.events[editDay].splice(idx, 1);
        state.events[targetDayId].push(updated);
      }
    }
    showToast('Event updated!', 'check-circle');
  } else {
    state.events[targetDayId].push({
      id: `e-${Date.now()}`,
      date,
      startTimeRaw,
      endTimeRaw,
      time: timeDisplay,
      title,
      location,
      dress,
      desc,
      rsvpEnabled,
      going: 0,
      maybe: 0,
      decline: 0,
      rsvp: null,
    });
    showToast('Event added to itinerary!', 'calendar-check');
  }

  state.selectedDay = targetDayId;
  saveDemoEvents();
  closeAddEventModal();
  render();
  if (window.lucide) lucide.createIcons();
}

function deleteItineraryEvent(dayId, index) {
  if (!state.events[dayId]) return;
  state.events[dayId].splice(index, 1);
  saveDemoEvents();
  showToast('Event removed from itinerary', 'trash-2');
  render();
  if (window.lucide) lucide.createIcons();
}