/* ===== 여기만 수정하세요 ===== */
const CONFIG = {
  groom: { name: '이제현', father: '이정희', mother: '', order: '장남' },
  bride: { name: '장경은', father: '장상훈', mother: '송미정', order: '장녀' },
  coverNames: 'JeHyeon & KyungEun',
  date: '2027-03-07T13:40:00+09:00',
  venue: {
    name: 'DMC타워웨딩 3층 라피네홀',
    address: '서울특별시 마포구 성암로 189',
    tel: '1899-1221',
    naverUrl: '', kakaoUrl: '',
    kakaoJsKey: '31f270cba1ed976df7e7abfe2c871e88', // 카카오 지도 JavaScript 키
    transport: [
      ['지하철', '6호선 · 공항철도 · 경의중앙선 디지털미디어시티역 8번 출구 (건물 연결)'],
      ['버스', '지선 6715, 7013A, 7013B, 7737 — 디지털미디어시티역 정류장 하차 (DMC타워웨딩 앞)\n간선 771 — 디지털미디어시티역 2번 출구 하차'],
      ['자가용', '주소: 서울 마포구 성암로 189\n내비게이션 검색: "DMC타워웨딩"']
    ]
  },
  greeting: '8번의 해가 바뀌는 동안\n서로의 곁을 지켜온 두 사람이\n지금처럼 서로를 아끼고 사랑하며\n평생을 함께 걸어가려 합니다.\n\n소중한 걸음으로 함께해 주시어\n저희의 앞날을 따듯하게\n축복해 주신다면 감사하겠습니다.',
  closing: '바쁘신 중에도 참석하여\n축복해 주시면 감사하겠습니다.',
  cover: 'images/cover-main.webp',
  // 갤러리 사진 (images/gallery 안의 파일 번호, 순서대로 3·2·3장 격자로 배치됩니다)
  gallery: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16].map(n => `images/gallery/${String(n).padStart(2, '0')}.jpg`),
  accounts: {
    '신랑측': [['신랑 이제현','우리은행','1002-181-543002']],
    '신부측': [['신부 장경은','우리은행','1002-765-112326']]
  }
};
/* ============================= */

const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const d = new Date(CONFIG.date);
const DOW = ['일','월','화','수','목','금','토'];
const h = d.getHours(), ampm = h < 12 ? '오전' : '오후';
const timeStr = `${h % 12 || 12}시${d.getMinutes() ? ' ' + d.getMinutes() + '분' : ''}`;
const G = CONFIG.groom, B = CONFIG.bride;

document.title = `${G.name} ♥ ${B.name} 결혼합니다`;

// 표지
$('#coverNames').innerHTML = `${G.name.slice(1)} <i>&amp;</i> ${B.name.slice(1)}`;
$('#coverDate').textContent = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 ${DOW[d.getDay()]}요일 ${timeStr}`;
$('#coverVenue').textContent = CONFIG.venue.name;

// 사진 (없으면 placeholder 유지)
function setPhoto(el, src) {
  const img = new Image();
  img.onload = () => el.style.backgroundImage = `url(${src})`;
  img.src = src;
}
setPhoto($('[data-photo=cover]'), CONFIG.cover);

// 인사말 · 혼주
$('#greeting').textContent = CONFIG.greeting;
const p = g => `<span><b>${g.father}</b>${g.mother ? '<br><b>' + g.mother + '</b>' : ''}</span><span><span class="rel">의 ${g.order}</span> <b>${g.name}</b></span>`;
$('#parents').innerHTML = p(G) + p(B);

// 예식 일정 · 달력
$('#dateTitle').textContent = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 ${DOW[d.getDay()]}요일 · ${timeStr}`;
$('#month').textContent = `${d.getMonth() + 1}월`;
const first = new Date(d.getFullYear(), d.getMonth(), 1).getDay();
const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
$('#calendar').innerHTML = DOW.map((w, i) => `<span class="dow${i === 0 ? ' sun' : i === 6 ? ' sat' : ''}">${w}</span>`).join('')
  + '<span></span>'.repeat(first)
  + [...Array(last)].map((_, i) => `<span class="${i + 1 === d.getDate() ? 'on' : ''}${(first + i) % 7 ? '' : ' sun'}">${i + 1}</span>`).join('');

// 카운트다운 · D-day
const cd = [...document.querySelectorAll('#countdown [data-u]')];
const tickDown = () => {
  const s = Math.max(0, Math.floor((d - Date.now()) / 1000));
  const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  cd.forEach(el => el.textContent = pad(v[el.dataset.u]));
};
tickDown(); setInterval(tickDown, 1000);
const today = new Date(); today.setHours(0,0,0,0);
const target = new Date(d); target.setHours(0,0,0,0);
const diff = Math.round((target - today) / 864e5);
$('#dday').innerHTML = diff > 0 ? `${G.name.slice(1)} ♥ ${B.name.slice(1)}의 결혼식까지 <b>${diff}일</b> 남았습니다`
  : diff === 0 ? '<b>오늘</b>, 결혼합니다' : '저희의 결혼식에 함께해 주셔서 감사합니다';

// 갤러리 + 뷰어
const photos = CONFIG.gallery;
$('#gallery').innerHTML = photos.map((_, i) => `<div data-i="${i}"><div data-photo></div></div>`).join('');
document.querySelectorAll('#gallery [data-photo]').forEach((el, i) => setPhoto(el, photos[i]));
const galleryMore = $('#galleryMore');
galleryMore.hidden = photos.length <= 8;
galleryMore.onclick = () => {
  const expanded = $('#gallery').classList.toggle('expanded');
  galleryMore.classList.toggle('expanded', expanded);
  galleryMore.setAttribute('aria-label', expanded ? '갤러리 접기' : '갤러리 더보기');
  galleryMore.setAttribute('aria-expanded', String(expanded));
};
let cur = 0;
const viewer = $('#viewer');
function show(i) { cur = (i + photos.length) % photos.length; viewer.querySelector('img').src = photos[cur]; viewer.hidden = false; }
$('#gallery').onclick = e => {
  const t = e.target.closest('[data-i]');
  if (t) {
    e.stopPropagation();
    show(+t.dataset.i);
  }
};
viewer.querySelector('.close').onclick = () => viewer.hidden = true;
viewer.onclick = e => { if (e.target === viewer) viewer.hidden = true; };
document.addEventListener('click', e => {
  if (!viewer.hidden && !viewer.contains(e.target)) viewer.hidden = true;
});
viewer.querySelector('.prev').onclick = () => show(cur - 1);
viewer.querySelector('.next').onclick = () => show(cur + 1);
let sx = 0;
viewer.addEventListener('touchstart', e => sx = e.touches[0].clientX);
viewer.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });

// 오시는 길
const v = CONFIG.venue, q = encodeURIComponent('DMC타워웨딩');
$('#venueName').textContent = v.name;
$('#venueAddr').textContent = v.address;
$('#venueTel').innerHTML = `<a href="tel:${v.tel}" style="color:inherit">${v.tel}</a>`;
// 지도: 카카오 지도 (불러오지 못하면 구글 지도로 대체)
const googleMap = () => $('#mapBox').innerHTML = `<iframe loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(v.address)}&z=16&output=embed"></iframe>`;
const sdk = document.createElement('script');
sdk.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${v.kakaoJsKey}&libraries=services&autoload=false`;
sdk.onerror = googleMap;
sdk.onload = () => kakao.maps.load(() => {
  new kakao.maps.services.Geocoder().addressSearch(v.address, (res, status) => {
    if (status !== kakao.maps.services.Status.OK) return googleMap();
    const pos = new kakao.maps.LatLng(res[0].y, res[0].x);
    const map = new kakao.maps.Map($('#mapBox'), { center: pos, level: 3 });
    map.setZoomable(false); // 스크롤하다 지도가 확대·축소되지 않게
    new kakao.maps.Marker({ map, position: pos });
  });
});
document.head.append(sdk);
$('#mapBtns').innerHTML = `
  <a class="btn" target="_blank" href="${v.kakaoUrl || 'https://map.kakao.com/?q=' + q}">카카오맵</a>
  <a class="btn" target="_blank" href="${v.naverUrl || 'https://map.naver.com/p/search/' + q}">네이버지도</a>`;
$('#transport').innerHTML = v.transport.map(([t, x]) => `<div><dt>${t}</dt><dd>${x.split('\n').join('<br>')}</dd></div>`).join('');

// 계좌
$('#accounts').innerHTML = Object.entries(CONFIG.accounts).map(([side, list]) => `
  <details class="acc-group"><summary>${side} 계좌번호</summary>
  ${list.map(([who, bank, no]) => `<div class="acc"><div><small>${who}</small>${bank} ${no}</div><button data-copy="${no}">복사</button></div>`).join('')}
  </details>`).join('');

// 토스트 / 복사 / 공유
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1800); };
const copy = async (text, msg) => {
  try { await navigator.clipboard.writeText(text); }
  catch { const a = document.createElement('textarea'); a.value = text; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast(msg);
};
$('#accounts').onclick = e => { const b = e.target.closest('[data-copy]'); if (b) copy(b.dataset.copy, '계좌번호가 복사되었습니다'); };
$('#shareBtn').onclick = () => navigator.share
  ? navigator.share({ title: document.title, url: location.href }).catch(() => {})
  : copy(location.href, '링크가 복사되었습니다');

// 스크롤 등장 효과
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
document.querySelectorAll('.fade').forEach(el => io.observe(el));

// 모바일 확대(핀치·더블탭) 막기 — iOS Safari는 viewport 설정을 무시하므로 제스처를 직접 차단
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
