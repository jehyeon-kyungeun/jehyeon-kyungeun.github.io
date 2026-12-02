/* ===== 여기만 수정하세요 ===== */
const CONFIG = {
  groom: { name: '이제현', father: '이정희', mother: '', order: '장남' },
  bride: { name: '장경은', father: '장상훈', mother: '송미정', order: '장녀' },
  date: '2027-03-07T13:40:00+09:00',
  venue: {
    name: 'DMC타워웨딩 3층 라피네홀',
    address: '서울특별시 마포구 성암로 189 중소기업DMC타워',
    tel: '1899-1221',
    naverUrl: '', kakaoUrl: '',
    transport: [
      ['지하철', '6호선 · 공항철도 · 경의중앙선 디지털미디어시티역 8번 출구 (건물 연결)'],
      ['버스', '지선 6715, 7013A, 7013B, 7737 — 디지털미디어시티역 정류장 하차 (DMC타워웨딩 앞)\n간선 771 — 디지털미디어시티역 2번 출구 하차'],
      ['자가용', '주소: 서울 마포구 성암로 189\n내비게이션 검색: "DMC타워웨딩" 또는 "중소기업DMC타워"']
    ]
  },
  greeting: '서로 다른 길을 걸어온 두 사람이\n이제 같은 길을 함께 걸어가려 합니다.\n\n저희의 첫걸음에 함께하시어\n따뜻한 축복으로 자리를 빛내주시면\n더없는 기쁨이겠습니다.',
  closing: '바쁘신 중에도 참석하여\n축복해 주시면 감사하겠습니다.',
  cover: 'images/cover.jpg',
  gallery: ['images/cover.jpg'],
  accounts: {
    '신랑측': [['신랑 이제현','우리은행','1002-181-543002']],
    '신부측': [['신부 장경은','우리은행','1002-765-112326']]
  }
};
/* ============================= */

const $ = s => document.querySelector(s);
const d = new Date(CONFIG.date);
const DOW = ['일','월','화','수','목','금','토'];
const names = `${CONFIG.groom.name} · ${CONFIG.bride.name}`;
const h = d.getHours(), ampm = h < 12 ? '오전' : '오후';
const timeStr = `${ampm} ${h % 12 || 12}시${d.getMinutes() ? ' ' + d.getMinutes() + '분' : ''}`;
const dateStr = `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${DOW[d.getDay()]}요일 ${timeStr}`;

document.title = `${CONFIG.groom.name} ♥ ${CONFIG.bride.name} 결혼합니다`;
$('#coverNames').textContent = names;
$('#coverDate').textContent = dateStr;
$('#coverPlace').textContent = CONFIG.venue.name;
$('#footNames').textContent = names;
$('#greeting').textContent = CONFIG.greeting;
$('#closing').innerHTML = CONFIG.closing.replace(/\n/g, '<br>');
$('#dateTitle').textContent = dateStr;

// 혼주
const p = (g) => `<span><b>${g.father}</b>${g.mother ? ' · <b>' + g.mother + '</b>' : ''}</span><span><span class="rel">의 ${g.order}</span> <b>${g.name}</b></span>`;
$('#parents').innerHTML = p(CONFIG.groom) + p(CONFIG.bride);

// 사진 (없으면 placeholder 유지)
function setPhoto(el, src) {
  const img = new Image();
  img.onload = () => el.style.backgroundImage = `url(${src})`;
  img.src = src;
}
setPhoto($('[data-photo=cover]'), CONFIG.cover);
document.querySelector('meta[property="og:image"]').content = CONFIG.cover;

// 달력
const first = new Date(d.getFullYear(), d.getMonth(), 1).getDay();
const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
let cal = DOW.map((x, i) => `<div class="dow ${i === 0 ? 'sun' : ''}">${x}</div>`).join('');
cal += '<div></div>'.repeat(first);
for (let i = 1; i <= last; i++) {
  const dw = (first + i - 1) % 7;
  cal += `<div class="day ${dw === 0 ? 'sun' : ''}"><span class="${i === d.getDate() ? 'day on' : ''}">${i}</span></div>`;
}
$('#calendar').innerHTML = cal;

// D-day
const today = new Date(); today.setHours(0,0,0,0);
const target = new Date(d); target.setHours(0,0,0,0);
const diff = Math.round((target - today) / 864e5);
$('#dday').innerHTML = diff > 0 ? `${CONFIG.groom.name}, ${CONFIG.bride.name}의 결혼식이 <b>${diff}일</b> 남았습니다.`
  : diff === 0 ? '<b>오늘</b>, 결혼합니다.' : '저희의 결혼식에 함께해 주셔서 감사합니다.';

// 갤러리 + 뷰어
const photos = CONFIG.gallery;
$('#gallery').innerHTML = photos.map((_, i) => `<div data-photo data-i="${i}"></div>`).join('');
document.querySelectorAll('#gallery div').forEach((el, i) => setPhoto(el, photos[i]));
let cur = 0;
const viewer = $('#viewer');
function show(i) { cur = (i + photos.length) % photos.length; viewer.querySelector('img').src = photos[cur]; viewer.hidden = false; }
$('#gallery').onclick = e => { const t = e.target.closest('[data-i]'); if (t) show(+t.dataset.i); };
viewer.querySelector('.close').onclick = () => viewer.hidden = true;
viewer.querySelector('.prev').onclick = () => show(cur - 1);
viewer.querySelector('.next').onclick = () => show(cur + 1);
let sx = 0;
viewer.addEventListener('touchstart', e => sx = e.touches[0].clientX);
viewer.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });

// 장소
const v = CONFIG.venue, q = encodeURIComponent(v.name);
$('#venueName').textContent = v.name;
$('#venueAddr').textContent = v.address;
$('#venueTel').innerHTML = `<a href="tel:${v.tel}" style="color:inherit">${v.tel}</a>`;
$('#mapBox').innerHTML = `<iframe loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(v.address)}&z=16&output=embed"></iframe>`;
$('#mapBtns').innerHTML = `
  <a class="btn ghost" target="_blank" href="${v.naverUrl || 'https://map.naver.com/p/search/' + q}">네이버지도</a>
  <a class="btn ghost" target="_blank" href="${v.kakaoUrl || 'https://map.kakao.com/?q=' + q}">카카오맵</a>
  <a class="btn ghost" target="_blank" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.address)}">구글맵</a>`;
$('#transport').innerHTML = v.transport.map(([t, x]) => `<h3>${t}</h3><p>${x.split('\n').join('<br>')}</p>`).join('');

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
$('#copyLink').onclick = () => copy(location.href, '링크가 복사되었습니다');
$('#shareBtn').onclick = () => navigator.share
  ? navigator.share({ title: document.title, url: location.href }).catch(() => {})
  : copy(location.href, '링크가 복사되었습니다');

// 스크롤 등장 효과
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
document.querySelectorAll('.fade').forEach(el => io.observe(el));
