function renderStatusBarAndHeader(title = 'VIBE STUDIO', showBack = false) {
  return `
    <div class="flex justify-between items-center px-6 pt-3 pb-1 text-xs font-bold text-black bg-white z-10">
      <span>9:41</span>
      <div class="w-24 h-5 bg-black rounded-full"></div>
      <div class="flex gap-1.5 items-center text-[11px]">
        <span>5G</span>
        <span>100%</span>
      </div>
    </div>
    <header class="px-5 py-2.5 flex justify-between items-center bg-white border-b border-gray-50">
      ${
        showBack
          ? `<button onclick="history.back()" class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">←</button>`
          : `<a href="index.html" class="text-lg font-extrabold tracking-tight text-black">${title}</a>`
      }
      ${showBack ? `<span class="text-sm font-extrabold uppercase tracking-wide">${title}</span>` : ''}
      <div class="flex gap-3.5 items-center">
        <a href="shop.html" class="text-lg">🔍</a>
        <a href="cart.html" class="relative text-lg">
          🛍️
          <span class="cart-badge absolute -top-1 -right-1.5 w-4 h-4 rounded-full bg-[#EF4444] text-white text-[10px] font-bold flex items-center justify-center">0</span>
        </a>
      </div>
    </header>
  `;
}

function renderBottomNav(activePage) {
  const tabs = [
    { id: 'home', label: 'Home', icon: '⌂', href: 'index.html' },
    { id: 'shop', label: 'Shop', icon: '🛍️', href: 'shop.html' },
    { id: 'wishlist', label: 'Wishlist', icon: '♡', href: 'wishlist.html' },
    { id: 'cart', label: 'Cart', icon: '🛒', href: 'cart.html' },
    { id: 'profile', label: 'Profile', icon: '👤', href: 'profile.html' }
  ];

  return `
    <nav class="bg-white border-t border-gray-100 px-6 py-2.5 flex justify-between items-center text-[10px] z-20">
      ${tabs
        .map(
          (t) => `
        <a href="${t.href}" class="flex flex-col items-center ${
            activePage === t.id ? 'text-black font-bold' : 'text-gray-400 font-medium'
          }">
          <span class="text-sm">${t.icon}</span>
          <span>${t.label}</span>
        </a>
      `
        )
        .join('')}
    </nav>
  `;
}
