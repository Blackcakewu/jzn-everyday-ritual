const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '關閉' : '選單';
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '選單';
}));

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((item) => observer.observe(item));

const products = {
  seasons: { title: '四季糕禮盒', copy: '杏仁糕・芝麻糕・綠豆糕・梅子糕', price: 360, priceLabel: 'NT$360', diet: '奶素', image: 'assets/product-seasons.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/four-seasons-pastry-gift-box' },
  joy: { title: '喜悅禮盒', copy: '無麩質米餅乾 10 片', price: 500, priceLabel: 'NT$500', diet: '不限', image: 'assets/product-joy.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/joy-gift-box' },
  complete: { title: '喜事圓滿禮盒', copy: '十二兩漢餅 1 入・口味任選', price: 520, priceLabel: 'NT$520 起', diet: '不限', image: 'assets/product-complete.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/new-we-do-gift-box' },
  suncake: { title: '太陽餅禮盒－鹽之花款', copy: '鹽之花太陽餅 8 入・春節限定', price: 520, priceLabel: 'NT$520', diet: '奶蛋素', image: 'assets/product-suncake.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/lunarnewyear-2027-fleurdesel-suncake-gift-box' },
  karasumi: { title: '烏魚子起司煎餅禮盒－經典原味', copy: '烏魚子起司煎餅 10 入・春節限定', price: 700, priceLabel: 'NT$700', diet: '葷食', image: 'assets/product-karasumi.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/lunarnewyear-2027-karasumi-cheesepari-gift-box' },
  exquisite: { title: '巧饌禮盒春節款', copy: '鳳梨酥・胚芽太陽餅・鹽之花太陽餅', price: 700, priceLabel: 'NT$700', diet: '奶蛋素', image: 'assets/product-exquisite.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/lunarnewyear-2027-exquisite-pastry-gift-box' },
  thsr: { title: '時光漢餅 8 入禮盒', copy: '鳳梨小漢餅 4 入・烏豆沙小漢餅 4 入', price: 750, priceLabel: 'NT$750', diet: '不限', image: 'assets/product-thsr.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/thsr-mini-pastry-collection' },
  harmony: { title: '喜事好合禮盒', copy: '八兩漢餅 2 入・棗泥核桃糕', price: 880, priceLabel: 'NT$880', diet: '不限', image: 'assets/product-harmony.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/new-double-hapiness-joy-wedding-gift-box' },
  yuan: { title: '緣禮盒', copy: '小漢餅・米餅乾・棗泥核桃糕', price: 1500, priceLabel: 'NT$1,500', diet: '不限', image: 'assets/product-yuan.webp', url: 'https://shop.jzn.com.tw/zh-hant/products/new-deluxe-joy-wedding-gift-box' }
};

const recommendations = {
  '完成挑戰': { value: '陪伴與肯定', detail: '你想慶祝的不只是成果，而是彼此一路接住對方的默契。', tags: ['陪伴','成就','感謝'], products: ['thsr','exquisite','suncake'], message: '你做到了，而我很開心一路都在。' },
  '久別重逢': { value: '連結與珍惜', detail: '時間讓你們走向不同生活，但再見面時仍想好好接住彼此。', tags: ['重逢','陪伴','回憶'], products: ['exquisite','thsr','seasons'], message: '日子各自忙碌，見到你還是很好。' },
  '新的開始': { value: '勇氣與祝福', detail: '你想讓對方知道，新的選擇有人理解，也有人真心期待。', tags: ['勇氣','成長','祝福'], products: ['harmony','complete','yuan'], message: '新的日子，願每一步都有好事發生。' },
  '單純想念': { value: '思念與在乎', detail: '不需要特殊理由，你只是想讓對方在普通的一天感受到被記得。', tags: ['想念','日常','溫柔'], products: ['seasons','suncake','joy'], message: '沒有特別的日子，只是今天剛好想起你。' }
};

let selectedOccasion = '完成挑戰';
let currentStory = '';
let selectedProductKey = 'thsr';
let currentPreferences = { recipient: '朋友', budget: 900, diet: '不限', tone: '溫柔', wish: '' };
const stepNumber = document.querySelector('#step-number');
const steps = document.querySelectorAll('.finder-step');
const flowSteps = document.querySelectorAll('.demo-flow span');

function showStep(step) {
  steps.forEach((item) => item.classList.toggle('active', Number(item.dataset.step) === step));
  stepNumber.textContent = String(step).padStart(2, '0');
  flowSteps.forEach((item, index) => item.classList.toggle('active', index + 1 <= step));
}

document.querySelectorAll('.occasion').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.occasion').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    selectedOccasion = button.dataset.occasion;
  });
});

document.querySelectorAll('.tone').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tone').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
  });
});

function buildBlessing(pick) {
  const wish = currentPreferences.wish.trim();
  if (!wish) {
    const endings = {
      溫柔: pick.message,
      俏皮: `${pick.message.replace('。', '')}，今天就用一塊餅認真慶祝！`,
      熱血: `${pick.message.replace('。', '')}，接下來的每一步也一起衝。`,
      簡潔: `${pick.message.replace('。', '')}。這份心意，只送給你。`
    };
    return endings[currentPreferences.tone] || pick.message;
  }
  const endings = {
    溫柔: `${wish}。日子很普通，但有你就值得好好記住。`,
    俏皮: `${wish}！今天不只要說，還要配一塊餅才算數。`,
    熱血: `${wish}！你走的每一步都算數，下一站也一起衝。`,
    簡潔: `${wish}。這份心意，送給最值得的你。`
  };
  return endings[currentPreferences.tone] || endings.溫柔;
}

function applyRecommendation() {
  const pick = recommendations[selectedOccasion];
  const blessing = buildBlessing(pick);
  const dietNeed = currentPreferences.diet.trim() || '不限';
  const matchesDiet = (product) => dietNeed === '不限' || dietNeed.includes(product.diet) || product.diet.includes(dietNeed);
  document.querySelector('#value-title').textContent = pick.value;
  document.querySelector('#value-copy').textContent = pick.detail;
  document.querySelector('#value-tags').innerHTML = pick.tags.map((tag) => `<span>${tag}</span>`).join('');
  const matching = pick.products.filter((key) => {
    const product = products[key];
    return matchesDiet(product) && product.price <= currentPreferences.budget;
  });
  const profileMatches = Object.keys(products).filter((key) => {
    const product = products[key];
    return matchesDiet(product) && product.price <= currentPreferences.budget;
  }).sort((a, b) => products[b].price - products[a].price);
  const productKeys = [...new Set([...matching, ...profileMatches, ...pick.products])].slice(0, 3);
  selectedProductKey = productKeys[0];
  document.querySelector('#recommendation-reason').textContent = `為${currentPreferences.recipient}挑選，參考飲食需求「${dietNeed}」與 NT$${currentPreferences.budget.toLocaleString()} 內的預算。`;
  renderRecommendationOptions(productKeys);
  updateSelectedProduct();
  document.querySelector('#blessing-preview-text').textContent = blessing;
  document.querySelector('#ritual-message').textContent = `「${blessing}」`;
  document.querySelector('#memory-occasion').textContent = `${selectedOccasion}的日子`;
  document.querySelector('#memory-title').textContent = blessing;
  document.querySelector('#memory-page-title').textContent = blessing;
  document.querySelector('#memory-page-story').textContent = currentStory;
  document.querySelector('#memory-page-message').textContent = `「${blessing}」`;
}

function renderRecommendationOptions(productKeys) {
  const container = document.querySelector('#recommendation-options');
  container.innerHTML = productKeys.map((key) => {
    const product = products[key];
    return `<article class="recommendation-option${key === selectedProductKey ? ' selected' : ''}" data-product="${key}"><a class="recommendation-product-link" href="${product.url}" target="_blank" rel="noopener noreferrer" aria-label="前往舊振南官方商城查看${product.title}"><img src="${product.image}" alt="舊振南${product.title}"><span class="recommendation-copy"><span class="product-name">${product.title}</span><span class="product-detail">${product.copy}<br>${product.diet}</span><strong>${product.priceLabel}</strong><span class="view-product-label">點擊卡片查看官方商品頁</span></span></a><button class="select-product-action" type="button" aria-pressed="${key === selectedProductKey}">選為儀式搭配</button></article>`;
  }).join('');
  container.querySelectorAll('.recommendation-option').forEach((option) => {
    const selectButton = option.querySelector('.select-product-action');
    const select = () => {
      selectedProductKey = option.dataset.product;
      container.querySelectorAll('.recommendation-option').forEach((item) => {
        const isSelected = item === option;
        item.classList.toggle('selected', isSelected);
        item.querySelector('.select-product-action').setAttribute('aria-pressed', String(isSelected));
      });
      updateSelectedProduct();
    };
    selectButton.addEventListener('click', select);
  });
}

function updateSelectedProduct() {
  const product = products[selectedProductKey];
  document.querySelector('#ritual-action').textContent = `一起打開「${product.title}」`;
}

document.querySelectorAll('.product-filter').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.product-filter').forEach((item) => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  document.querySelectorAll('.product-card').forEach((card) => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

document.querySelector('.demo-next').addEventListener('click', () => {
  currentStory = document.querySelector('#story-input').value.trim();
  currentPreferences = {
    recipient: document.querySelector('#recipient-input').value.trim() || '重要的人',
    budget: Number(document.querySelector('#budget-input').value),
    diet: document.querySelector('#diet-input').value.trim() || '不限',
    tone: document.querySelector('.tone.selected')?.dataset.tone || '溫柔',
    wish: document.querySelector('#wish-input').value.trim()
  };
  const error = document.querySelector('#story-error');
  if (!currentStory) {
    error.textContent = '請先輸入你們的故事。';
    return;
  }
  error.textContent = '';
  const button = document.querySelector('.demo-next');
  const label = button.querySelector('.button-label');
  try {
    label.textContent = '正在讀懂這份心意…';
    applyRecommendation();
    showStep(2);
  } catch (errorDetail) {
    console.error('推薦流程發生錯誤：', errorDetail);
    error.textContent = '剛剛沒有成功，請重新整理頁面後再試一次。';
  } finally {
    label.textContent = '讓 AI 讀懂這份心意';
  }
});

document.querySelectorAll('.back-button').forEach((button) => button.addEventListener('click', () => {
  const active = Number(document.querySelector('.finder-step.active').dataset.step);
  showStep(Math.max(1, active - 1));
}));

document.querySelector('.value-next').addEventListener('click', () => showStep(3));

function makeStoryUrl() {
  const data = btoa(unescape(encodeURIComponent(JSON.stringify({ story: currentStory, occasion: selectedOccasion, product: selectedProductKey, preferences: currentPreferences }))));
  return `${location.origin}${location.pathname}?memory=${encodeURIComponent(data)}#memory`;
}

document.querySelector('.story-next').addEventListener('click', () => {
  showStep(4);
  const url = makeStoryUrl();
  const qrTarget = document.querySelector('#story-qr');
  qrTarget.innerHTML = '';
  if (window.QRCode) {
    new QRCode(qrTarget, {
      text: url,
      width: 168,
      height: 168,
      colorDark: '#33261d',
      colorLight: '#fffaf0',
      correctLevel: QRCode.CorrectLevel.M,
    });
  } else {
    qrTarget.textContent = 'QR Code 載入失敗，請使用下方預覽連結。';
  }
  document.querySelector('.memory-preview').href = url;
});

document.querySelector('.download-qr').addEventListener('click', () => {
  const qrTarget = document.querySelector('#story-qr');
  const source = qrTarget.querySelector('canvas') || qrTarget.querySelector('img');
  const status = document.querySelector('#qr-status');
  if (!source) {
    status.textContent = 'QR Code 尚未產生，請稍後再試。';
    return;
  }
  const link = document.createElement('a');
  link.download = '舊振南-專屬故事QR.png';
  link.href = source.tagName === 'CANVAS' ? source.toDataURL('image/png') : source.src;
  link.click();
  status.textContent = 'QR 小卡已下載，可印出或傳給收禮者。';
});

document.querySelector('.restart-button').addEventListener('click', () => {
  document.querySelector('#story-input').value = '';
  document.querySelector('.memory-page').classList.remove('visible-memory');
  showStep(1);
});

const memoryParam = new URLSearchParams(location.search).get('memory');
if (memoryParam) {
  try {
    const saved = JSON.parse(decodeURIComponent(escape(atob(memoryParam))));
    currentStory = saved.story;
    selectedOccasion = saved.occasion;
    currentPreferences = saved.preferences || currentPreferences;
    applyRecommendation();
    if (saved.product && products[saved.product]) selectedProductKey = saved.product;
    updateSelectedProduct();
    document.querySelector('.memory-page').classList.add('visible-memory');
  } catch (error) {
    console.warn('無法讀取故事資料。', error);
  }
}
