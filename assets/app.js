/* 힐링엔터테인먼트 홈페이지 — 공통 스크립트 (외부 라이브러리 없음) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================================================================
     여기부터 사장님 · 큰길브리지가 고치는 곳
     ================================================================ */

  /* 문의 폼 전송처 — 큰길브리지 공용 문의 서버(앱스 스크립트). 서버가 page 주소의 레포 이름(healing-ent)으로 회사를 알아보고
     leehh2153@gmail.com 으로 메일을 보낸다. 비우거나 서버가 실패하면 폰은 문자 앱, PC 는 내용 복사 + 전화 안내. */
  var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwvQ4UJRZklRX7bZB6C0s1yZgSvBAMCVccT580L_1BtiVDyh0DIxShCAvN9McZIB0b7FA/exec';
  var SMS_TO = '010-5620-2153';
  var COMPANY = '힐링엔터테인먼트';
  /* 카카오톡 주소 — 지금은 리틀리(litt.ly/healingmc)에 걸린 오픈채팅 주소.
     카카오톡 채널을 따로 만들면 바꾼다 (예: 'https://pf.kakao.com/_xxxxx/chat'). 비우면 카톡 단추가 문의 페이지 안내로 간다. */
  var KAKAO_URL = 'https://open.kakao.com/me/vvipevent';

  /* 유튜브 영상 — 리틀리(litt.ly/healingmc)의 영상 레퍼런스를 옮김.
     id: 유튜브 영상 주소의 11자리, s: true = 쇼츠(세로), c: 분류(VCATS 의 키). 맨 앞에 넣으면 먼저 보인다.
     주의: 여기서 영상을 빼면 data-vlist 에 그 id 를 쓰는 페이지(서비스 페이지 · 학교 행사관 · 대문 · tools/make_services.py)도 같이 바꾼다.
     목록에 없는 id 는 화면에서 말없이 빠진다(2026-12-21 에 서비스 페이지 8곳이 이렇게 비었음). */
  var PROMO_ID = 'bIoatdv9iYw';   // 힐링엔터 홍보영상 — 대문 · 영상 페이지 맨 위
  var VCATS = { school: '학교행사 · 수학여행', sportsday: '명랑 운동회', sports: '체육대회', corp: '기업행사', gov: '지자체 · 관공서', abroad: '해외 행사', ceo: '최고경영자과정 · 동문회 · 골프', plan: '축제 · 행사 기획' };
  var VIDEOS = [
    { id: 'NQOjWnBCLx4', t: '청량리종합시장 축제 — 제4회 달빛 나들이 (기획 · 진행)', c: 'plan' },
    { id: '3wyULWQDaYY', t: '성남청년회의소 가족사랑 사진전 하이라이트', c: 'plan' },
    { id: 'bYobjAL8z3g', t: '노원 달빛 야시장 — 상계중앙시장 축제 (저녁)', c: 'plan' },
    { id: 'nKUrLrdDmI8', t: '노원 가족문화예술제 하이라이트', c: 'plan', s: true },
    { id: 'vX7UPCX1Yi8', t: '3,000명 대형 컨벤션 행사 기획 (TF팀 감독)', c: 'plan' },
    { id: '0Li2oNlEELo', t: '창립 기념식 토탈 기획 · 연출 · 진행 (2018~2024)', c: 'plan' },
    { id: '3KId3zPRN_A', t: '상계1동 주민축제 — 상1하나로 한마당 (기획 · 장비 · 진행)', c: 'gov' },
    { id: 'EAbiZJNvvV4', t: '상계3·4동 주민축제 — 어울림 한마당 (기획 · 장비 · 진행)', c: 'gov' },
    { id: 'Vkgo57l1Bfg', t: '상계2동 주민축제 — 원터마을문화축제 (기획 · 장비 · 진행)', c: 'gov' },
    { id: 'Qxjkq8KKn8g', t: '국공립 어린이집 보육인 대회', c: 'gov', s: true },
    { id: 'n_Q_zNMjNW8', t: '공무원 워크숍, 분위기가 바뀌는 순간', c: 'gov', s: true },
    { id: 'TXIOv8rgoJ8', t: '조명 켜지자 모두 스탠딩 — 수학여행 레크리에이션', c: 'school', s: true },
    { id: 'RkjZ2NdhWkU', t: '수련회 밤, 강당이 클럽이 되는 순간 — 디스코 타임', c: 'school', s: true },
    { id: 'oD5ZcQDxndI', t: '수학여행 밤, 무대는 우리가 채웁니다 — 장기자랑', c: 'school', s: true },
    { id: 'mcvvby0HiW4', t: '수학여행 마지막 밤, 강당이 클럽이 됩니다', c: 'school', s: true },
    { id: 'EftCT64aOAw', t: '수학여행 350명 떼창', c: 'school', s: true },
    { id: 'DMWRK0NsyvY', t: '수학여행 레크리에이션 — 대학 축제 같은 밤', c: 'school' },
    { id: 'aO4i56pN9jI', t: '학예회 끝나고 불이 꺼지면 — 디스코 타임', c: 'school', s: true },
    { id: 'eeLEoHrRMF8', t: '고등학교 레크리에이션 — 춤과 응원', c: 'school' },
    { id: 'Y9aFsYtwrqM', t: '청소년 행사 — 댄스 & 합창', c: 'school' },
    { id: 'nqRhVqQhmn8', t: '기업 체육대회 하이라이트', c: 'sports' },
    { id: 'L2EL8vwy5cc', t: '중학교 체육대회 · 대동놀이 하이라이트', c: 'sports' },
    { id: 'ThmYlwNnXlQ', t: '금융회사 체육대회', c: 'sports' },
    { id: '2GSlY8UPsAk', t: '기업 체육대회 & 워크숍', c: 'sports' },
    { id: 'wHW-2wgG32E', t: '몸빼바지 달리기 계주 하이라이트', c: 'sports', s: true },
    { id: 's3PcFC81jaA', t: '말 달리자 — 에어 말 타고 달리는 주민 체육대회', c: 'sports', s: true },
    { id: 'RjdXPZvBRF0', t: '초등학교 운동회 · 대동놀이 하이라이트', c: 'sportsday' },
    { id: '5rcHe3y3VXw', t: '어린이집 가족 운동회, 이렇게 진행해요', c: 'sportsday' },
    { id: 'xkU8s19CmC8', t: '튜브 토끼 달리기 — 어린이집 가족 운동회', c: 'sportsday', s: true },
    { id: 'a0pbudpjBFY', t: '온 가족이 손잡고 — 유치원 가족 운동회', c: 'sportsday', s: true },
    { id: 'Vl_Ye_uxJgI', t: '청팀 백팀 응원전 — 초등학교 운동회', c: 'sportsday', s: true },
    { id: 'xV-iV1XEVPU', t: '운동회 대동놀이 댄스 타임', c: 'sportsday' },
    { id: 'VI1fjwWhiyw', t: '3일 동안 진행한 실내 운동회 (학년 청백 대항전)', c: 'sportsday' },
    { id: '_Lo2yS8CG0c', t: '운동회 하이라이트 대동놀이 — 떼창', c: 'sportsday' },
    { id: 'GBgIQj8iRqY', t: '회사 송년회 — 처음부터 끝까지', c: 'corp' },
    { id: 'W-4P_qAYZUQ', t: '전원 응원봉 번쩍 — 회사 송년회', c: 'corp', s: true },
    { id: 'QpTONYMqceM', t: '한화손해보험 매니저 신년회', c: 'corp' },
    { id: '7LKBtDztj3s', t: '노래 시작되자 전원 기립 — 회사 송년회', c: 'corp', s: true },
    { id: 'bFtKKUZEgJ4', t: '남이섬 회사 야유회 — 디스코 타임 · 대동놀이', c: 'corp' },
    { id: '5qubTOPNR1k', t: '기업행사 오프닝 — 기획 · 영상 · 연출', c: 'corp' },
    { id: 'NDNnrQJF7oc', t: '호치민 · 무이네 해외 행사 하이라이트', c: 'abroad' },
    { id: 'Y-yJqvtdULI', t: '호치민 사이공 강 선상 파티', c: 'abroad' },
    { id: 'OEVB78cYQRI', t: '무이네 리조트 갈라 디너', c: 'abroad' },
    { id: 'I-ocQGKW26Q', t: '방콕 · 파타야 해외 행사 하이라이트', c: 'abroad' },
    { id: '0n__6dGL3dM', t: '코타키나발루 초대 행사 하이라이트', c: 'abroad' },
    { id: 'P_cGSFXpq9w', t: '해외 연수의 밤 — 배 위에서도 연회장에서도', c: 'abroad', s: true },
    { id: '9OIc36SVovA', t: '총동문회 한마음 체육대회', c: 'ceo' },
    { id: 'yo5dU3rtGu4', t: '창립기념식 · 회원대회', c: 'ceo' },
    { id: 'jqtQhuqhSKU', t: '동문 송년의 밤 — 가발 쓰고 춤판', c: 'ceo', s: true },
    { id: 'JIqo4EcOT9k', t: '건축 최고위과정 총동문 봄 야유회', c: 'ceo' }
  ];

  /* 공지사항 — 맨 앞에 한 줄 추가하면 대문 · 공지 페이지에 바로 뜬다. n: true = NEW 표시, pin: true = 상단 고정 */
  var NOTICES = [
    { d: '2026.09.30', t: '힐링엔터테인먼트 홈페이지를 새로 열었습니다.', n: true, pin: true,
      b: '기업행사 · 체육대회 · 학교행사 · 지역축제 · 워크숍 상담을 홈페이지에서도 받습니다. 견적 문의에 날짜 · 지역 · 인원 · 행사 종류만 남겨 주세요.' },
    { d: '2026.09.30', t: '행사 중에는 전화 연결이 어렵습니다. 카카오톡 · 문자를 남겨 주시면 확인 후 연락드립니다.', n: true,
      b: '상담 가능 시간은 평일 10시~18시입니다. 행사는 연중무휴로 진행합니다.' },
    { d: '2026.09.30', t: '가을 체육대회 · 운동회 · 워크숍 일정 상담을 받고 있습니다.',
      b: '행사 날짜가 정해지면 먼저 알려 주세요. 장소 · 인원 · 진행 시간에 맞춰 프로그램을 함께 구성합니다.' }
  ];

  /* 자료실 — 내려받을 파일. u 는 사이트 안의 파일 경로 */
  var FILES = [
    { d: '2026.09.30', t: '행사 문의 준비표 (인쇄용 PDF)', u: 'assets/files/healing-checklist.pdf', s: 'PDF', b: '날짜 · 장소 · 인원 · 행사 종류 · 진행 시간 · 필요한 장비를 미리 적어 두는 한 장짜리 표입니다.' }
  ];

  /* 현장 사진 (assets/img/works/w1~ ↔ 제목)
     c: school 학교행사 · corp 기업·단체 · fest 지역축제 · stage 무대·음향 */
  var WORKS = [
    {"f": "w1.webp", "t": "연합 워크숍, MC 이현호 진행", "o": "워크숍 · 체육관", "c": "corp"},
    {"f": "w2.webp", "t": "전교생이 함께하는 운동회 준비 체조", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w3.webp", "t": "상권 활성화 축제 무대 공연", "o": "지역축제 · 서울 동대문구", "c": "fest stage"},
    {"f": "w4.webp", "t": "팀 대항 과녁 게임", "o": "워크숍 · 체육관", "c": "corp"},
    {"f": "w5.webp", "t": "대형 공 굴리기 · 단체 게임", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w6.webp", "t": "MC와 함께하는 운동장 게임", "o": "학교 체육대회 · 운동장", "c": "school"},
    {"f": "w7.webp", "t": "동별 팀 응원 · 오프닝", "o": "워크숍 · 체육관", "c": "corp"},
    {"f": "w8.webp", "t": "거리 축제 음향 · 관람석 운영", "o": "지역축제 · 서울 동대문구", "c": "fest stage"},
    {"f": "w9.webp", "t": "만국기 아래 단체 줄다리기 준비", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w10.webp", "t": "팀별 대형으로 모인 참가자들", "o": "워크숍 · 체육관", "c": "corp"},
    {"f": "w11.webp", "t": "무대 앞 주민 관람석", "o": "지역축제 · 서울 동대문구", "c": "fest"},
    {"f": "w12.webp", "t": "어깨동무로 함께 움직이는 대동놀이", "o": "학교 체육대회 · 운동장", "c": "school"},
    {"f": "w13.webp", "t": "색색의 경기용품으로 꾸민 경기장", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w14.webp", "t": "축제 무대 음향 · 조명 세팅", "o": "지역축제 · 음향 · 조명", "c": "fest stage"},
    {"f": "w15.webp", "t": "내빈석 · 에어 아치 세팅", "o": "워크숍 · 준비", "c": "corp"},
    {"f": "w16.webp", "t": "학년별 이어달리기 · 단체 경기", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w17.webp", "t": "주민 참여 판매 · 체험 부스", "o": "지역축제 · 체험 부스", "c": "fest"},
    {"f": "w18.webp", "t": "운동장 전체를 쓰는 체육대회 구성", "o": "학교 체육대회 · 운동장", "c": "school"},
    {"f": "w19.webp", "t": "마지막 단체 경기 준비", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w20.webp", "t": "축제 무대와 음향 장비", "o": "지역축제 · 무대", "c": "fest stage"},
    {"f": "w21.webp", "t": "행사 전 체육관 경기장 세팅", "o": "워크숍 · 준비", "c": "corp"},
    {"f": "w22.webp", "t": "반환점 달리기 경기", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w23.webp", "t": "축제장 입구 아치 · 동선", "o": "지역축제 · 서울 동대문구", "c": "fest"},
    {"f": "w24.webp", "t": "본부석 · 음향 · 캐릭터 풍선 세팅", "o": "학교 운동회 · 준비", "c": "school stage"},
    {"f": "w25.webp", "t": "팀별로 모여 앉은 학생들", "o": "학교 체육대회 · 운동장", "c": "school"},
    {"f": "w26.webp", "t": "대형 공과 함께하는 개회 순서", "o": "학교 운동회 · 운동장", "c": "school"},
    {"f": "w27.webp", "t": "팀별 간식 · 물품 준비", "o": "워크숍 · 준비", "c": "corp"},
    {"f": "w28.webp", "t": "운동장 경기 사이 정리 시간", "o": "학교 운동회 · 운동장", "c": "school"}
  ];
  var IMG = 'assets/img/works/';

  /* 행사 이야기 — 네이버 블로그 글 (새 글은 맨 앞에 추가) */
  var BLOG = [
    {"d": "2026.09.21", "t": "학교체육대회, 지금 준비해도 늦지 않을 5단계", "u": "https://blog.naver.com/leehh2153/224419005274"},
    {"d": "2026.09.14", "t": "초등학교운동회업체, 우리 학교에 어울리는 게임과 대동놀이", "u": "https://blog.naver.com/leehh2153/224410849320"},
    {"d": "2026.09.13", "t": "학교체육대회업체, 선택 전 실제 현장부터 비교해보세요", "u": "https://blog.naver.com/leehh2153/224410240152"},
    {"d": "2026.09.11", "t": "초등학교 운동회 업체, 현장 사진으로 살펴보는 5가지 준비 기준", "u": "https://blog.naver.com/leehh2153/224408721656"},
    {"d": "2025.09.24", "t": "서울 노원 어린이집·유치원 운동회 업체, 20년간 3,000회 진행으로 증명된 5가지 이유", "u": "https://blog.naver.com/leehh2153/224019779149"},
    {"d": "2025.09.12", "t": "서울 청소년 행사 사회자·레크레이션, 20년 경력 MC가 공개하는 실패 없는 진행 비법 3가지", "u": "https://blog.naver.com/leehh2153/224005087379"},
    {"d": "2025.07.14", "t": "노원구 초등학교 운동회업체는 기획력 싸움! 20년 노하우 대동놀이로 확실히 다릅니다", "u": "https://blog.naver.com/leehh2153/223932999152"},
    {"d": "2025.07.07", "t": "해외연수 사회자, 기업 워크숍 MC, 팀빌딩 진행자? 이 5가지 체크 없이 섭외하지 마세요", "u": "https://blog.naver.com/leehh2153/223924512794"},
    {"d": "2025.05.19", "t": "관공서 행사MC, 3,000회 진행자가 밝히는 성공 공식", "u": "https://blog.naver.com/leehh2153/223870476811"},
    {"d": "2025.04.17", "t": "중고등학교 레크레이션, 10분 만에 분위기 터진 비법 BEST 3", "u": "https://blog.naver.com/leehh2153/223837170436"},
    {"d": "2025.02.14", "t": "수학여행MC? 저렴한 비용만 보고 선택했다가 망친 사례", "u": "https://blog.naver.com/leehh2153/223760278913"},
    {"d": "2025.01.08", "t": "MC 섭외부터 레크레이션 강사까지, 완벽한 행사 MC 선택 가이드 5가지", "u": "https://blog.naver.com/leehh2153/223718514042"},
    {"d": "2025.01.06", "t": "신년회 사회자 섭외방법과 주의사항", "u": "https://blog.naver.com/leehh2153/223715996954"},
    {"d": "2024.12.27", "t": "전국 국공립 어린이집 보육인대회: 준비 팁과 성공 전략", "u": "https://blog.naver.com/leehh2153/223706695894"},
    {"d": "2024.12.25", "t": "대동놀이와 함께한 500명, 국공립 어린이집 보육인들의 특별한 하이라이트", "u": "https://blog.naver.com/leehh2153/223704847391"},
    {"d": "2024.12.23", "t": "전농동 상권 활성화 축제, 추운 날씨 속 뜨거운 열정의 기록", "u": "https://blog.naver.com/leehh2153/223702427949"},
    {"d": "2024.12.19", "t": "전농동 상권 활성화 프로젝트, 특별한 하루를 즐기다!", "u": "https://blog.naver.com/leehh2153/223698887175"},
    {"d": "2024.12.18", "t": "신년회와 회사 연말파티를 완벽하게! 송년회 사회자 선택 꿀팁", "u": "https://blog.naver.com/leehh2153/223697453432"},
    {"d": "2024.12.16", "t": "송년회의 밤, 기업 연말 행사 사회자와 레크레이션으로 성공적인 모임을 완성하는 꿀팁 3가지", "u": "https://blog.naver.com/leehh2153/223694938674"},
    {"d": "2024.12.11", "t": "기업 연회장에서 송년의 밤 행사, 송영회 전문 사회자가 완벽한 식순으로 마무리하다", "u": "https://blog.naver.com/leehh2153/223689556576"},
    {"d": "2024.12.10", "t": "송년회 식전행사? 레크리에이션 강사만 아는 특별한 아이디어 3가지", "u": "https://blog.naver.com/leehh2153/223688366013"}
  ];

  /* ================================================================ */

  /* ---------- 카톡 단추 ---------- */
  $$('[data-kakao]').forEach(function (a) {
    if (KAKAO_URL) { a.href = KAKAO_URL; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.href = 'contact.html#ways'; a.removeAttribute('target'); var s = a.querySelector('.kstate'); if (s) s.textContent = '채널 준비 중 — 지금은 문자로 남겨 주세요'; }
  });

  /* ---------- 유튜브 영상 (썸네일만 먼저, 누르면 재생 — 페이지가 무거워지지 않게) ---------- */
  var PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function thumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
  function embed(id) { return 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1'; }
  function watch(v) { return v.s ? 'https://www.youtube.com/shorts/' + v.id : 'https://www.youtube.com/watch?v=' + v.id; }
  function vcard(v) {
    return '<button type="button" class="vcard" data-yt="' + v.id + '"' + (v.s ? ' data-short' : '') + ' data-c="' + v.c + '">' +
      '<span class="th" style="background-image:url(' + thumb(v.id) + ')"><i class="pl">' + PLAY_SVG + '</i>' + (v.s ? '<em>쇼츠</em>' : '') + '</span>' +
      '<small>' + esc(VCATS[v.c] || '') + '</small><b>' + esc(v.t) + '</b></button>';
  }
  // 대표 영상(홍보영상): 그 자리에서 재생
  $$('[data-promo]').forEach(function (el) {
    el.innerHTML = '<span class="th" style="background-image:url(' + thumb(PROMO_ID) + ')"></span><i class="pl big">' + PLAY_SVG + '</i><span class="cap"><small>힐링엔터테인먼트</small><b>홍보영상 보기</b></span>';
    el.addEventListener('click', function () {
      el.innerHTML = '<iframe src="' + embed(PROMO_ID) + '" title="힐링엔터테인먼트 홍보영상" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      el.classList.add('on');
    }, { once: true });
  });
  // 영상 카드 목록: data-vlist="all" 또는 "id,id,id"
  $$('[data-vlist]').forEach(function (box) {
    var want = box.getAttribute('data-vlist'), list = VIDEOS;
    if (want !== 'all') list = want.split(',').map(function (id) { return VIDEOS.filter(function (v) { return v.id === id; })[0]; }).filter(Boolean);
    box.innerHTML = list.map(vcard).join('');
  });
  // 분류 단추
  var vf = $('#vfilters');
  if (vf) {
    vf.innerHTML = '<button class="act" data-f="all" aria-pressed="true">전체 <small>' + VIDEOS.length + '</small></button>' +
      Object.keys(VCATS).map(function (k) { var n = VIDEOS.filter(function (v) { return v.c === k; }).length; return n ? '<button data-f="' + k + '" aria-pressed="false">' + VCATS[k] + ' <small>' + n + '</small></button>' : ''; }).join('');
    vf.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', vf).forEach(function (x) { x.classList.toggle('act', x === b); x.setAttribute('aria-pressed', x === b); });
      var f = b.getAttribute('data-f');
      $$('#vgrid .vcard').forEach(function (c) { c.hidden = f !== 'all' && c.getAttribute('data-c') !== f; });
    });
    var vh = location.hash.replace('#', ''), vb = vh && vf.querySelector('[data-f="' + vh + '"]');
    if (vb) {
      vb.click();
      // 명함 등에서 video.html#corp 로 들어오면 고른 분야 영상 목록이 바로 보이게 내려 줌(위 고정 머리글 높이만큼 띄움)
      var vgo = function () { var hd = document.querySelector('header'), off = hd && getComputedStyle(hd).position.match(/fixed|sticky/) ? hd.offsetHeight : 0; window.scrollTo(0, vf.getBoundingClientRect().top + window.pageYOffset - off - 12); vf.scrollLeft = Math.max(0, vb.offsetLeft - vf.offsetLeft - 16); };
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      setTimeout(vgo, 50); window.addEventListener('load', function () { setTimeout(vgo, 50); });
    }
  }

  /* ---------- 행사 분류 (영상 분류 VCATS 와 같은 이름으로 갤러리 · 행사 이야기도 나눔) ----------
     글자(행사 이름 · 분류 표시)를 보고 분류를 정한다. old = 사진 칸(school · corp · fest · stage) */
  function evCats(s, old) {
    var r = [], add = function (k) { if (r.indexOf(k) < 0) r.push(k); };
    var schoolFest = /학교축제|학교 축제|충암제/.test(s);
    if (/해외|호주|시드니|베트남|호치민|무이네|방콕|태국|일본|괌|싱가포르|필리핀|크루즈/.test(s)) add('abroad');
    if (/동문|최고경영자|최고위|골프/.test(s)) add('ceo');
    if (!schoolFest && !/운동회/.test(s) && /지역축제|주민축제|주민총회|전통시장|시장 축제|시장 행사|중앙시장|종합시장|야시장|달빛|가요제|푸드페|페스티벌|페스타|문화예술|어울림 한마당|하나로|원터마을|명절 이벤트|설맞이|기념식|창립/.test(s)) add('plan');
    if (/보육인|어린이집연합회|정책포럼|포럼|복지관|생신잔치|구지회|동 연합|새마을|주민자치|자유총연맹|청소년수련관|청소년 연합|공무원|구민|시민/.test(s)) add('gov');
    var sport = /운동회|체육대회|체육활동|놀이 한마당|튼튼한마당|숲 한마당/.test(s);
    var kid = /초등|중학교|중 |고등|학교|어린이집|유치원|가족|육아|학년|연합운동회|연합 운동회/.test(s) || old === 'school';
    var biz = /기업|한화|임직원|직원|축산|BNI|SK|가족동반/.test(s);
    if (sport) add(kid && !biz ? 'sportsday' : 'sports');
    if (!sport && !/기념식/.test(s) && (schoolFest || /수학여행|레크리에이션|레크레이션|대학|학과|청소년|MT/.test(s)) && (old === 'school' || /학교|초등|중학|고등|대학|학과|청소년|레크리에이션 ·/.test(s))) add('school');
    if (biz || /팀빌딩|워크숍|워크샵|세미나|야유회|송년|만찬|패밀리|컨벤션|컨퍼런스|청년회의소|JC|회원대회|경영설명회|산악회|풀파티|캠프|연수|아빠의 날|소상공인|가족동반|초대/.test(s)) { if (!r.length || biz) add('corp'); }
    if (!r.length) add(old === 'school' ? 'school' : old === 'fest' ? 'plan' : 'corp');
    return r;
  }
  // 분류 단추 묶음 만들기: items = [{c:'school corp'}...], extra = 분류 외 단추(무대·음향 등)
  function catButtons(box, items, extra) {
    var n = function (k) { return items.filter(function (w) { return (' ' + w.c + ' ').indexOf(' ' + k + ' ') >= 0; }).length; };
    var act = box.getAttribute('data-built') ? box.querySelector('.act') : null, cur = act ? act.getAttribute('data-f') : (location.hash.replace('#', '') || 'all');
    var keys = Object.keys(VCATS).concat(Object.keys(extra || {})), lab = function (k) { return VCATS[k] || extra[k]; };
    if (cur !== 'all' && (keys.indexOf(cur) < 0 || !n(cur))) cur = 'all';
    box.setAttribute('data-built', '1');
    box.innerHTML = '<button data-f="all" class="' + (cur === 'all' ? 'act' : '') + '" aria-pressed="' + (cur === 'all') + '">전체 <small>' + items.length + '</small></button>' +
      keys.map(function (k) { var c = n(k); return c ? '<button data-f="' + k + '" class="' + (cur === k ? 'act' : '') + '" aria-pressed="' + (cur === k) + '">' + lab(k) + ' <small>' + c + '</small></button>' : ''; }).join('');
  }

  /* 행사 이야기 목록(stories/index.html) — 카드 위에 분류 단추 */
  var sbig = $('.scards.big');
  if (sbig && /\/stories\/(index\.html)?$/.test(location.pathname)) {
    var scs = $$('a.scard', sbig), sitems = scs.map(function (a) {
      var sm = $('small', a), lab = sm ? sm.textContent : '', ttl = (a.textContent || '').replace(lab, '');
      var im = $('img', a), old = im && /\/photos\/(school|corp|fest|stage)\//.exec(im.src); old = old ? old[1] : '';
      var c = evCats(lab.split(' · ')[0] + ' ' + ttl, old).join(' '); a.setAttribute('data-c', c); return { c: c };
    });
    var sf = document.createElement('div'); sf.className = 'filters'; sf.id = 'sfilters'; sf.setAttribute('role', 'group'); sf.setAttribute('aria-label', '행사 분류');
    sbig.parentNode.insertBefore(sf, sbig); catButtons(sf, sitems);
    var sApply = function () { var a = $('.act', sf), f = a ? a.getAttribute('data-f') : 'all'; scs.forEach(function (x) { x.hidden = f !== 'all' && (' ' + x.getAttribute('data-c') + ' ').indexOf(' ' + f + ' ') < 0; }); };
    sf.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', sf).forEach(function (x) { x.classList.toggle('act', x === b); x.setAttribute('aria-pressed', x === b); }); sApply(); });
    sApply();
  }
  // 재생 창
  var ym = null;
  function openYT(id, isShort) {
    var v = VIDEOS.filter(function (x) { return x.id === id; })[0] || { id: id, s: isShort, t: '' };
    if (!ym) {
      ym = document.createElement('div'); ym.className = 'ym'; ym.setAttribute('role', 'dialog'); ym.setAttribute('aria-modal', 'true');
      ym.innerHTML = '<div class="ymb"><button type="button" class="x" aria-label="닫기">×</button><div class="fr"></div><p class="meta"><b></b><a target="_blank" rel="noopener">유튜브에서 보기 ↗</a></p></div>';
      document.body.appendChild(ym);
      ym.addEventListener('click', function (e) { if (e.target === ym || e.target.closest('.x')) closeYT(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ym.classList.contains('on')) closeYT(); });
    }
    ym.classList.toggle('short', !!v.s);
    $('.fr', ym).innerHTML = '<iframe src="' + embed(v.id) + '" title="' + esc(v.t || '영상') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    $('.meta b', ym).textContent = v.t || '';
    $('.meta a', ym).href = watch(v);
    ym.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    $('.x', ym).focus();
  }
  function closeYT() { ym.classList.remove('on'); $('.fr', ym).innerHTML = ''; document.documentElement.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-yt]'); if (!c) return;
    e.preventDefault(); openYT(c.getAttribute('data-yt'), c.hasAttribute('data-short'));
  });

  /* ---------- 머리 · 모바일 메뉴 · 맨 위로 ---------- */
  var hd = $('.hd'), totop = $('#totop');
  function onScroll() {
    var y = window.scrollY;
    if (hd) hd.classList.toggle('stuck', y > 8);
    if (totop) totop.classList.toggle('on', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (totop) totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  var cur = (location.pathname.split('/').pop() || 'index.html');
  $$('.hd .menu a, .sheet nav a').forEach(function (a) { if ((a.getAttribute('href') || '').split('#')[0] === cur) a.classList.add('act'); });

  var burger = $('#burger'), sheet = $('#sheet');
  function closeSheet() { if (!sheet) return; sheet.classList.remove('on'); burger.classList.remove('x'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', '메뉴 열기'); document.body.style.overflow = ''; }
  if (burger && sheet) {
    burger.addEventListener('click', function () {
      var on = sheet.classList.toggle('on'); burger.classList.toggle('x', on); burger.setAttribute('aria-expanded', on);
      burger.setAttribute('aria-label', on ? '메뉴 닫기' : '메뉴 열기');
      document.body.style.overflow = on ? 'hidden' : '';
    });
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', closeSheet); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet.classList.contains('on')) closeSheet(); });
  }

  /* ---------- 히어로 영상 (폭을 보고 파일 고르기 · 줄인 동작이면 포스터만) ---------- */
  // mp4(H.264)를 못 트는 브라우저는 webm 으로
  function pickSrc(v, w) {
    if (!v.canPlayType('video/mp4; codecs="avc1.42E01E"') && v.getAttribute('data-src-webm')) return v.getAttribute('data-src-webm');
    return w < 900 ? v.getAttribute('data-src-sm') : v.getAttribute('data-src');
  }
  var video = $('#heroVideo'), vbtn = $('#vbtn');
  if (video) {
    if (reduce) { video.removeAttribute('autoplay'); video.preload = 'none'; if (vbtn) vbtn.hidden = true; }
    else {
      var vw = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
      video.src = pickSrc(video, vw);
      video.muted = true; video.setAttribute('muted', '');
      var tryPlay = function () { var p = video.play(); if (p && p.catch) p.catch(function () {}); };
      tryPlay(); video.addEventListener('canplay', tryPlay, { once: true });
      video.addEventListener('playing', function () { if (vbtn) vbtn.classList.add('playing'); });
      video.addEventListener('pause', function () { if (vbtn) vbtn.classList.remove('playing'); });
      document.addEventListener('pointerdown', function () { if (video.paused && !video.dataset.userPaused) tryPlay(); }, { once: true });
      if (vbtn) vbtn.addEventListener('click', function () {
        if (video.paused) { video.dataset.userPaused = ''; tryPlay(); } else { video.dataset.userPaused = '1'; video.pause(); }
      });
    }
  }
  /* ---------- 히어로 숫자 올라가기 (20 · 3,000) ---------- */
  if (!reduce) $$('.hero .cnt').forEach(function (el) {
    // rAF 가 멈춘 창(백그라운드 · 미리보기)에서도 끝값에 닿도록 타이머로 돌린다
    var to = +el.getAttribute('data-to'), dur = to > 100 ? 1800 : 1300, t0 = Date.now() + 350;
    el.textContent = '0';
    var id = setInterval(function () {
      var k = Math.max(0, Math.min(1, (Date.now() - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e).toLocaleString('ko-KR');
      if (k >= 1) clearInterval(id);
    }, 30);
  });

  // 영상 페이지의 두 번째 영상도 같은 방식
  $$('video[data-src-sm]:not(#heroVideo)').forEach(function (v) {
    if (reduce) return;
    var w = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    v.src = pickSrc(v, w); v.muted = true;
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .25 }).observe(v);
  });

  /* ---------- 키워드 띠 (내용을 두 번 이어 붙여 끊김 없이) ---------- */
  $$('.marq .track').forEach(function (t) { t.innerHTML += t.innerHTML; });

  /* ---------- 등장 ---------- */
  var rvEls = $$('.rv');
  function checkRv() {
    var h = window.innerHeight;
    rvEls = rvEls.filter(function (el) { if (el.getBoundingClientRect().top < h * .94) { el.classList.add('in'); return false; } return true; });
  }
  if (reduce) rvEls.forEach(function (el) { el.classList.add('in'); });
  else { window.addEventListener('scroll', checkRv, { passive: true }); window.addEventListener('resize', checkRv); window.addEventListener('load', checkRv); checkRv(); setTimeout(checkRv, 500); }

  /* ---------- 갤러리 (대문 일부 · 현장 갤러리 전체) ---------- */
  /* 현장 갤러리 페이지는 WORKS(위 배열) + 대표님이 upload.html 로 올린 사진(photos 가지의 photos.json)을 합쳐 보여준다.
     UP_CAT 키 = upload.html 의 사진 칸 slug = WORKS 의 c 값 · 갤러리 필터(data-f) */
  var UP_LIST = 'https://raw.githubusercontent.com/brizymedia/healing-ent/photos/photos/photos.json';
  var UP_IMG = 'https://cdn.jsdelivr.net/gh/brizymedia/healing-ent@photos/';
  var UP_CAT = { school: '학교행사', corp: '기업 · 단체 워크숍', fest: '지역축제', stage: '무대 · 음향' };
  function srcT(w) { return w.u || IMG + 'th/' + w.f; }
  function srcP(w) { return w.u || IMG + w.f; }
  function workCard(w, k) {
    return '<figure data-k="' + k + '" data-c="' + esc(w.k || w.c) + '" tabindex="0" role="button" aria-label="' + esc(w.t) + ' 크게 보기">' +
      '<img src="' + srcT(w) + '" alt="' + esc(w.t) + '" loading="lazy" width="800" height="600">' +
      '<figcaption><em>' + esc(w.o) + '</em><b>' + esc(w.t) + '</b></figcaption></figure>';
  }
  var gal = $('#gal'), pf = $('#pfGrid'), list = [], figs = [];
  // 사진마다 행사 분류(영상과 같은 이름) 붙이기 — 무대·음향 사진은 따로 단추 하나 더
  function tagWorks(a) { a.forEach(function (w) { if (w.k) return; var old = (w.c || '').split(' '), k = evCats(w.t + ' ' + (w.u ? w.o.replace(/기업 · 단체 워크숍|학교행사|지역축제|무대 · 음향/g, '') : w.o), old[0]); if (old.indexOf('stage') >= 0) k.push('stage'); w.k = k.join(' '); }); return a; }
  function counts() {
    var fb = $('#filters'); if (!fb) return;
    catButtons(fb, list.map(function (w) { return { c: w.k || w.c }; }), { stage: '무대 · 음향' });
  }
  function applyFilter() {
    var act = $('#filters .act'), f = act ? act.getAttribute('data-f') : 'all';
    figs.forEach(function (fg) { fg.classList.toggle('hide', f !== 'all' && fg.getAttribute('data-c').split(' ').indexOf(f) < 0); });
  }
  if (gal) { var pick = (gal.getAttribute('data-pick') || '').split(',').map(Number); list = pick.map(function (k) { return WORKS[k]; }).filter(Boolean); gal.innerHTML = list.map(workCard).join(''); figs = $$('figure', gal); }
  if (pf) {
    list = tagWorks(WORKS.slice()); pf.innerHTML = list.map(workCard).join(''); figs = $$('figure', pf); counts(); applyFilter();
    fetch(UP_LIST + '?t=' + Math.floor(Date.now() / 300000), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.photos || !j.photos.length) return;
      var up = j.photos.filter(function (x) { return x && x.path; }).map(function (x) {
        return { u: UP_IMG + x.path.split('/').map(encodeURIComponent).join('/'), t: x.event || '행사 현장', o: [UP_CAT[x.cat] || '현장', x.place, (x.date || '').replace(/-/g, '.')].filter(Boolean).join(' · '), c: x.cat || 'etc' };
      });
      list = tagWorks(up.concat(WORKS)); pf.innerHTML = list.map(workCard).join(''); figs = $$('figure', pf); counts(); applyFilter();
    }).catch(function () {});
  }
  var grid = gal || pf, lb = $('#lb');
  if (grid && lb) {
    var lbImg = $('#lbImg'), lbT = $('#lbTitle'), lbM = $('#lbMeta'), lbK = 0, lastFocus = null;
    var visible = function () { return figs.filter(function (f) { return !f.classList.contains('hide'); }).map(function (f) { return +f.getAttribute('data-k'); }); };
    var openLb = function (k) { var w = list[k]; lbK = k; lbImg.src = srcP(w); lbImg.alt = w.t; lbT.textContent = w.t; lbM.textContent = w.o; if (!lb.classList.contains('on')) lastFocus = document.activeElement; lb.classList.add('on'); document.body.style.overflow = 'hidden'; $('#lbX').focus(); };
    var closeLb = function () { lb.classList.remove('on'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
    var stepLb = function (d) { var v = visible(), i = v.indexOf(lbK); openLb(v[(i + d + v.length) % v.length]); };
    grid.addEventListener('click', function (e) { var f = e.target.closest('figure'); if (f) openLb(+f.getAttribute('data-k')); });
    grid.addEventListener('keydown', function (e) { var f = e.target.closest('figure'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openLb(+f.getAttribute('data-k')); } });
    $('#lbX').addEventListener('click', closeLb); $('#lbPrev').addEventListener('click', function () { stepLb(-1); }); $('#lbNext').addEventListener('click', function () { stepLb(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') stepLb(-1); if (e.key === 'ArrowRight') stepLb(1); });
    var sx = 0;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1); }, { passive: true });
    var filters = $('#filters');
    if (filters) {
      filters.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        $$('button', filters).forEach(function (x) { x.classList.remove('act'); x.setAttribute('aria-pressed', 'false'); }); b.classList.add('act'); b.setAttribute('aria-pressed', 'true');
        applyFilter();
      });
    }
  }

  /* ---------- 공지 (대문 요약) ---------- */
  var nl = $('#noticeList');
  if (nl) nl.innerHTML = NOTICES.length ? NOTICES.slice(0, 4).map(function (n) { return '<li><b>' + n.t + (n.n ? '<span class="new">NEW</span>' : '') + '</b><small>' + n.d + '</small></li>'; }).join('') : '<li class="empty">등록된 공지가 없습니다.</li>';

  /* ---------- 공지 · 게시판 · 자료실 (notice.html) ---------- */
  var bN = $('#boardNotice'), bB = $('#boardBlog'), bF = $('#boardFiles');
  if (bN) bN.innerHTML = NOTICES.length ? NOTICES.map(function (n, i) {
    return '<li><span class="no' + (n.pin ? ' pin' : '') + '">' + (n.pin ? '공지' : NOTICES.length - i) + '</span><b>' + n.t + (n.n ? ' <span class="new" style="display:inline-block;padding:1px 7px;border-radius:6px;background:var(--or);color:#fff;font-size:11px;font-family:var(--en)">NEW</span>' : '') + '</b><small>' + n.d + '</small>' + (n.b ? '<p>' + n.b + '</p>' : '') + '</li>';
  }).join('') : '<li class="empty">등록된 공지가 없습니다.</li>';
  if (bB) {
    var LIM = 10, shown = LIM;
    bB.innerHTML = BLOG.map(function (b, i) { return '<li' + (i >= shown ? ' hidden' : '') + '><span class="no">' + (BLOG.length - i) + '</span><a href="' + b.u + '" target="_blank" rel="noopener"><b>' + b.t + '</b></a><small>' + b.d + '</small></li>'; }).join('');
    var mb = $('#blogMore');
    if (mb) { if (BLOG.length <= LIM) mb.hidden = true; mb.addEventListener('click', function () { shown += LIM; $$('li', bB).forEach(function (li, i) { li.hidden = i >= shown; }); if (shown >= BLOG.length) mb.hidden = true; }); }
  }
  if (bF) bF.innerHTML = FILES.length ? FILES.map(function (f, i) {
    return '<li><span class="no">' + (FILES.length - i) + '</span><b>' + f.t + '</b><small><a class="dl" href="' + f.u + '" download><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>' + (f.s || '받기') + '</a></small>' + (f.b ? '<p>' + f.b + '</p>' : '') + '</li>';
  }).join('') : '<li class="empty">등록된 자료가 없습니다.</li>';

  var tabs = $('#tabs');
  if (tabs) {
    var tb = $$('button', tabs), panes = $$('.pane');
    var show = function (i) { tb.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); }); panes.forEach(function (p, k) { p.classList.toggle('on', k === i); }); };
    tb.forEach(function (b, i) { b.addEventListener('click', function () { show(i); history.replaceState(null, '', '#' + b.getAttribute('data-t')); }); });
    var h = location.hash.replace('#', ''); tb.forEach(function (b, i) { if (b.getAttribute('data-t') === h) show(i); });
  }

  /* ---------- 문의 버튼 누른 수 ----------
     전화 · 카톡 · 톡톡 · 문의 · 견적 버튼을 누르면 계약 서버에 「어느 버튼 · 어느 페이지」만 보낸다.
     이름 · 전화번호 · IP 같은 개인정보는 보내지 않는다. 대표님은 견적서 관리자 화면에서 숫자를 본다. */
  var HIT_SERVER = 'https://script.google.com/macros/s/AKfycbwm8qkj9FgIwX3NOJiLdkTwJp8F8ncf1UwRqn-XJMg2HYXIOYBuZjleIiUt_J2DvL1O/exec';
  function hit(k) {
    if (!HIT_SERVER || /^(localhost|127\.)/.test(location.hostname) || /[?&](admin|preview)=1/.test(location.search)) return;
    var body = JSON.stringify({ action: 'hit', k: k, p: location.pathname });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(HIT_SERVER, new Blob([body], { type: 'text/plain;charset=utf-8' }))) return;
    } catch (e) {}
    try { fetch(HIT_SERVER, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body }); } catch (e) {}
  }
  window.healingHit = hit;
  /* 방문 수(쪽마다 한 번) — 블로그 쪽은 visit.js를 직접 불러온다 */
  (function () { var s = document.createElement('script'); s.src = '/assets/visit.js'; s.defer = true; document.head.appendChild(s); })();
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/^tel:/i.test(h)) hit('전화');
    else if (/kakao\.com/i.test(h)) hit('카카오톡');
    else if (/talk\.naver\.com/i.test(h)) hit('네이버톡톡');
    else if (/(^|\/)contact\.html/i.test(h)) hit('문의하기');
    else if (/(^|\/)quote\.html/i.test(h) && !/(^|\/)quote\.html/i.test(location.pathname)) hit('자동견적');
  }, true);

  /* ---------- 문의 보내기 ---------- */
  function isMobile() { return /iPhone|iPad|Android/i.test(navigator.userAgent); }
  function send(text, data, done) {
    function local() {
      if (isMobile()) { var ios = /iPhone|iPad/i.test(navigator.userAgent); location.href = 'sms:' + SMS_TO + (ios ? '&' : '?') + 'body=' + encodeURIComponent(text); done(true); return; }
      try { if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {}); } catch (e) {}
      done(false);
    }
    if (!FORM_ENDPOINT) { local(); return; }
    /* 문의 서버(큰길브리지와 함께 쓰는 앱스 스크립트) → 대표님 메일 + 큰길브리지 메일. 서버가 「ok」라고 답할 때만 보낸 것으로 친다 */
    data.at = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }); data.page = location.href; data.service = '[' + COMPANY + '] ' + (data.type || '행사') + ' 문의';
    data.message = text + (data.quoteLink ? '\n\n▶ 견적 짜기 (대표님용, 위 내용이 미리 채워짐)\n' + data.quoteLink : ''); data.phone = data.tel || ''; data.website = '';
    fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) done(true); else local(); })
      .catch(local);
  }
  $$('form.qform').forEach(function (form) {
    var done = $('.done', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements.website && form.elements.website.value) return; // 스팸 봇 함정
      var v = function (k) { var el = form.elements[k]; if (!el) return ''; if (el.length && !el.tagName) { var c = Array.prototype.filter.call(el, function (x) { return x.checked; })[0]; return c ? c.value : ''; } return (el.value || '').trim(); };
      var d = { name: v('name'), tel: v('tel'), email: v('email'), type: v('type'), date: v('date'), region: v('region'), people: v('people'), msg: v('msg'), ref: v('ref') };
      if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { alert('이메일 주소를 다시 확인해 주세요.'); form.elements.email.focus(); return; }
      if (!d.name || !d.tel) { alert('성함과 연락처는 꼭 적어 주세요.'); (d.name ? form.elements.tel : form.elements.name).focus(); return; }
      var ag = $('input[name=agree]', form); if (ag && !ag.checked) { alert('개인정보 수집 · 이용에 동의해 주세요.'); ag.focus(); return; }
      hit('문의폼보내기');
      var text = '[' + COMPANY + ' 견적문의]\n성함: ' + d.name + '\n연락처: ' + d.tel + '\n이메일: ' + (d.email || '-') + '\n행사 종류: ' + (d.type || '-') + '\n날짜: ' + (d.date || '-') + '\n지역: ' + (d.region || '-') + '\n인원: ' + (d.people || '-') + (d.ref ? '\n알게 된 곳: ' + d.ref : '') + (d.msg ? '\n요청: ' + d.msg : '');
      /* 대표님용 「견적 짜기」 바로가기 — 손님이 적은 내용이 견적 화면(관리자)에 미리 채워진다. 순서: 기관·이름·전화·이메일·행사명·날짜·장소·인원·메모 */
      if (FORM_ENDPOINT) {
        try {
          var qi = ['', d.name, d.tel, d.email, d.type ? d.type + ' 견적' : '', d.date, d.region, d.people, d.msg];
          while (qi.length && !qi[qi.length - 1]) qi.pop();
          var code = btoa(unescape(encodeURIComponent(JSON.stringify({ i: qi })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
          var qurl = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '') + 'quote.html?admin=1#q=' + code;
          d.quoteLink = qurl;
        } catch (e) {}
      }
      send(text, d, function (sent) {
        if (!done) { alert(sent ? '문의가 접수되었습니다.' : '문의 내용을 복사해 두었습니다. ' + SMS_TO + ' 로 문자 주세요.'); return; }
        done.classList.add('on');
        if (!sent) $('p', done).innerHTML = '문의 내용을 복사해 두었습니다.<br><b>' + SMS_TO + '</b> 로 문자에 붙여 넣어 보내 주시거나 전화 주세요.<br><small>행사 중엔 통화가 어려울 수 있어요. 문자 · 카톡을 남겨 주시면 연락드립니다.</small>';
      });
    });
    var again = $('.again', form);
    if (again) again.addEventListener('click', function () { done.classList.remove('on'); form.reset(); });
  });
})();

/* ---------- 관리자 모드 — 바닥글 맨 끝 작은 메뉴 → office.html (대표 암호로 열림, 큰길브리지 2026-10-04) ---------- */
(function () {
  var cs = document.currentScript, base = cs && cs.src ? cs.src.replace(/assets\/app\.js(\?.*)?$/, '') : '';
  function add() {
    var ft = document.querySelector('footer'); if (!ft || ft.querySelector('.admin-entry')) return;
    var d = document.createElement('div'); d.className = 'admin-entry';
    d.style.cssText = 'text-align:center;padding:12px 0 16px;font-size:12px;line-height:1';
    d.innerHTML = '<a href="' + base + 'office.html" rel="nofollow" style="color:inherit;opacity:.55;text-decoration:none;display:inline-flex;align-items:center;gap:5px">' +
      '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>관리자 모드</a>';
    ft.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

/* ---------- 문의 중복 전송 막기 (큰길브리지 2026-11-02) ----------
   문의 서버(구글 앱스 스크립트)가 답하는 데 몇 초 걸려, 그사이 「보내기」를 여러 번 누르면 메일이 여러 통 갔다.
   폼을 보낸 직후 서버로 가는 요청이 시작되면 그 폼을 잠그고 단추에 「보내는 중…」을 띄운다. 답이 오면 풀린다. */
(function () {
  if (window.__formGuard) return; window.__formGuard = true;
  var last = null, lastAt = 0;
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.getAttribute && f.getAttribute('data-sending')) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    last = f; lastAt = Date.now();
  }, true);
  function lock(f, on) {
    var bs = f.querySelectorAll('button[type="submit"], button:not([type]), input[type="submit"]');
    if (on) f.setAttribute('data-sending', '1'); else f.removeAttribute('data-sending');
    Array.prototype.forEach.call(bs, function (b) {
      if (on) { if (b.getAttribute('data-label') === null) b.setAttribute('data-label', b.innerHTML); b.disabled = true; b.style.opacity = '.6'; b.style.cursor = 'wait'; if (b.tagName === 'BUTTON') b.textContent = '보내는 중…'; }
      else if (b.getAttribute('data-label') !== null) { b.disabled = false; b.style.opacity = ''; b.style.cursor = ''; if (b.tagName === 'BUTTON') b.innerHTML = b.getAttribute('data-label'); b.removeAttribute('data-label'); }
    });
  }
  var of = window.fetch; if (!of) return;
  window.fetch = function (url, opt) {
    var p = of.apply(this, arguments);
    var f = last;
    if (f && Date.now() - lastAt < 3000 && opt && /post/i.test(opt.method || '') && /script\.google\.com\/macros/.test(String(url))) {
      last = null; lock(f, true);
      var un = function () { lock(f, false); };
      p.then(un, un);
    }
    return p;
  };
})();
