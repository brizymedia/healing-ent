# -*- coding: utf-8 -*-
"""학교 행사관(/school/) 만들기 — 2026-12-17 대표님 지시 "지금 홈페이지 안에 학교 행사관으로 만들어 줘"

  python tools/make_school.py

- youth.html 의 머리말 · 메뉴 · 바닥글을 그대로 빌려 school/index.html 을 만든다(경로는 ../ 를 붙임).
- sitemap.xml · llms.txt 에 한 줄씩 넣고, 첫 화면 · youth.html 에서 학교 행사관으로 가는 링크를 넣는다.
- 규칙: 금액 없음, 학교 · 회사 이름 없음, "직접 갑니다/직접 진행" 없음, 사실표 밖 숫자 없음.
여러 번 돌려도 같은 결과(이미 들어간 줄은 다시 넣지 않음).
"""
import datetime
import html
import json
import os
import re

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://www.healingenter.co.kr/'
URL = BASE + 'school/'
TITLE = '학교 행사관 — 유치원 · 초등 · 중고등 1년 행사 준비 | 힐링엔터테인먼트'
DESC = ('학교 행사 담당 선생님을 위한 1년 달력과 대상별 안내. 입학식 · 운동회 · 체육대회 · 수련회 · 축제 · 학예회 · 졸업식까지 '
        '이번 달에 준비할 것, 유치원 · 초등 · 중고등 진행 기준, 견적서 · 계약서 서류 안내를 한곳에 모았습니다.')
IMG = BASE + 'assets/img/works/w2.webp'
ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" '
         'stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>')


def rd(p):
    return open(os.path.join(SITE, p), encoding='utf-8').read()


def wr(p, s):
    full = os.path.join(SITE, p)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, 'w', encoding='utf-8', newline='\n').write(s)


e = html.escape

# ── 1년 달력: (월, 많은 행사, 지금 준비할 것, [(링크 이름, 주소)]) ──
CAL = [
    (1, '겨울방학 캠프 · 졸업식', '3월 입학식 · 새 학기 레크와 봄 운동회 날짜를 미리 상담하세요.',
     [('졸업식 레크리에이션', 'blog/nowon-elementary-graduation-pre-ceremony-recreation/'), ('중고등 수련회', 'teen-camp-sports.html'), ('신년회 · 시무식 사회', 'new-year-ceremony.html')]),
    (2, '졸업식 · 종업식 · 교직원 연수', '새 학년 행사 계획을 세우는 때입니다. 운동회 · 체육대회 상담도 2월 말부터 받습니다.',
     [('종업식 레크리에이션', 'blog/dongdaemun-closing-day-recreation-one-hour-hall/'), ('교직원 연수 레크', 'blog/seongbuk-teacher-training-year-end-team-time/')]),
    (3, '입학식 · 신입생 오리엔테이션 · 새 학기 레크', '봄 운동회 날짜와 업체를 정하고, 비 오는 날 장소(강당 · 체육관)를 함께 잡아 두세요.',
     [('학교 운동회 대행', 'school-sports-day.html')]),
    (4, '수련회 · 현장체험학습 · 봄 운동회 준비', '운동회 종목표와 학년별 시간, 음향 · 장비 목록을 확정할 때입니다.',
     [('중고등 수련회 · 체육대회', 'teen-camp-sports.html'), ('에어바운스 · 놀이 장비', 'air-bounce-rental.html')]),
    (5, '운동회 · 체육대회 · 어린이날 행사', '날씨 확인 시각과 B안 결정 담당자를 정해 두세요.',
     [('학교 운동회 대행', 'school-sports-day.html'), ('유치원 · 어린이집 행사', 'kindergarten-events.html')]),
    (6, '체육대회 · 수련회', '2학기 축제 · 가을 운동회 상담을 시작하면 날짜를 고르기 쉽습니다.',
     [('중고등 수련회 · 체육대회', 'teen-camp-sports.html')]),
    (7, '방학식 · 여름 캠프', '가을 운동회와 축제 날짜를 먼저 알려 주시면 진행 가능 여부부터 확인해 드립니다.',
     [('행사 사회자 · 레크리에이션', 'event-mc.html')]),
    (8, '여름방학 캠프', '2학기 행사(운동회 · 축제 · 수학여행 레크)를 확정할 때입니다.',
     [('중고등 수련회 · 체육대회', 'teen-camp-sports.html')]),
    (9, '가을 운동회 · 체육대회', '운동장 크기에 맞춘 스피커 위치와 무선 마이크 수를 미리 정하세요.',
     [('학교 운동회 대행', 'school-sports-day.html')]),
    (10, '학교 축제 · 체육대회 · 수학여행 레크', '학예회 · 발표회 계획과 강당 음향 · 조명 점검을 시작하세요.',
     [('축제 · 행사 기획', 'festival-planning.html')]),
    (11, '학예회 · 발표회 · 수능 뒤 고3 프로그램', '학년말 레크와 졸업식 순서를 미리 잡아 두면 12월이 편합니다.',
     [('초등학교 학예회', 'blog/gangbuk-elementary-stage-class-or-theme-program/'), ('유치원 재롱잔치 음향', 'blog/dobong-kindergarten-recital-sound-rental/')]),
    (12, '학예회 · 크리스마스 행사 · 학년말 레크 · 졸업식', '겨울방학 캠프와 내년 1학기 행사 날짜를 상담하세요.',
     [('학년말 레크리에이션', 'blog/gangbuk-year-end-hall-programs-by-budget/'), ('어린이집 크리스마스 행사', 'blog/nursery-christmas-show-and-play/')]),
]

AUD = [
    ('유치원 · 어린이집', 'kindergarten-events.html', [
        '재롱잔치 · 학예회 · 졸업식 · 수료식, 가족 운동회',
        '게임 하나는 12~13분, 중간 쉬는 시간 10분으로 아이들이 지치지 않게 짭니다',
        '원아 달리기 · 부모님 달리기 같은 가족 참여 순서를 꼭 넣습니다']),
    ('초등학교', 'school-sports-day.html', [
        '운동회 · 학예회 · 학년말 레크 · 졸업식',
        '오전 행사는 12시 10분에 끝나는 시간표로 짭니다(급식 시간에 맞춤)',
        '학년별 종목과 대기 · 출발 · 교대 위치를 미리 정합니다']),
    ('중학교 · 고등학교', 'teen-camp-sports.html', [
        '체육대회 · 축제 · 수련회 · 수학여행 레크 · 졸업 축제',
        '중학교 체육대회는 8종목, 종목마다 15분 안팎으로 짭니다',
        '선생님은 학생 지도에 집중하시고, 무대에 오르실 일은 요청하실 때만 넣습니다']),
]

FAQ = [
    ('학교 행사는 언제 문의하면 좋나요?',
     '날짜가 정해지면 바로 알려 주세요. 봄 운동회 · 체육대회는 2월 말부터 상담을 받고, 날짜 · 장소 · 인원을 보내 주시면 그날 진행 가능 여부부터 확인해 드립니다.'),
    ('선생님이 무대에 올라가거나 게임에 참여해야 하나요?',
     '아니요. 진행은 저희가 맡고, 선생님이 무대에 오르는 순서는 학교에서 요청하실 때만 넣습니다.'),
    ('유치원 · 초등 · 중고등 프로그램이 다른가요?',
     '네. 유아는 게임당 12~13분과 쉬는 시간 10분, 초등은 12시 10분에 끝나는 오전 시간표, 중학교 체육대회는 8종목 · 종목당 15분 안팎을 기준으로 나이에 맞춰 짭니다.'),
    ('운동회 날 비가 오면 어떻게 하나요?',
     '행사 전에 운동장 A안과 강당 · 체육관 B안, 결정할 사람, 연락 순서를 정해 둡니다. 학교가 확정한 장소에 맞춰 장비와 진행 순서를 조정합니다.'),
    ('학교와 계약할 때 필요한 서류를 받을 수 있나요?',
     '네. 나라장터에 등록된 업체이며 견적서 · 계약서 · 거래명세서를 발급합니다. 학교에서 정한 계약 방식에 맞춰 준비합니다.'),
    ('정해진 예산이 크지 않은데 문의해도 되나요?',
     '네. 학교 예산에 따라 음향 · 조명 · 장비 구성이 달라집니다. 큰 장비 없이 간단하게 진행하는 경우도 있으니 날짜 · 인원과 함께 먼저 문의해 주세요.'),
]

STORIES = [
    ('stories/elementary-sportsday.html', 'assets/img/works/th/w2.webp', '학교 운동회', '초등학교 가을 운동회, 준비 체조부터 단체 게임까지 운동장 이야기'),
    ('stories/school-sports-daedong.html', 'assets/img/works/th/w12.webp', '학교 체육대회', '학교 체육대회 대동놀이, 어깨동무로 하나가 된 운동장 이야기'),
    ('stories/jongno-nursery-sports-setup.html', 'https://raw.githubusercontent.com/brizymedia/healing-ent/photos/photos/school/20261009-h4xo-006.jpg', '어린이집 운동회', '어린이집 연합 운동회 준비 현장: 천막과 안내 표지, 인조잔디 공간'),
]


def blog_title(slug):
    p = os.path.join(SITE, '_blog', 'posts')
    for f in os.listdir(p):
        if f.endswith('.json'):
            d = json.load(open(os.path.join(p, f), encoding='utf-8'))
            if d.get('slug') == slug:
                return d.get('title', slug)
    return None


BLOG = ['nowon-elementary-graduation-pre-ceremony-recreation', 'gangbuk-elementary-stage-class-or-theme-program',
        'eunpyeong-kindergarten-graduation-mc-names-and-photo-time', 'uijeongbu-middle-graduation-festival-stage-random-dance',
        'dongdaemun-closing-day-recreation-one-hour-hall', 'gangbuk-year-end-hall-programs-by-budget']


def rel(s):
    """루트 기준 상대 경로에 ../ 붙이기"""
    return re.sub(r'(href|src)="(?!https?:|#|tel:|mailto:|/|data:|\.\./)([^"]*)"', r'\1="../\2"', s)


def main_html():
    cal = ''.join(
        '<tr data-m="%d"><th>%d월</th><td>%s</td><td>%s</td><td>%s</td></tr>' % (
            m, m, e(ev), e(prep), ' · '.join('<a href="%s">%s</a>' % (u, e(n)) for n, u in links))
        for m, ev, prep, links in CAL)
    aud = ''.join(
        '<article class="rv d%d"><b>%s</b><ul class="chk">%s</ul><a class="more" href="%s">%s 행사 자세히%s</a></article>' % (
            i, e(n), ''.join('<li>%s</li>' % e(x) for x in items), u, e(n), ARROW)
        for i, (n, u, items) in enumerate(AUD))
    faq = ''.join('<details%s><summary>%s</summary><p>%s</p></details>' % (' open' if i == 0 else '', e(q), e(a))
                  for i, (q, a) in enumerate(FAQ))
    st = ''.join('<a class="scard" href="%s"><img src="%s" alt="" loading="lazy" width="800" height="600"><span><small>%s</small>%s</span></a>' % (u, img, e(c), e(t))
                 for u, img, c, t in STORIES)
    bl = ''.join('<li><a href="blog/%s/">%s</a></li>' % (s, e(blog_title(s))) for s in BLOG if blog_title(s))
    return (
        '<section class="ph-head"><div class="wrap"><div><p class="eyebrow">School events</p>'
        '<h1>학교 행사관,<br>1년 행사를 한곳에서.</h1>'
        '<p>입학식부터 운동회 · 수련회 · 축제 · 학예회 · 졸업식까지. 담당 선생님이 이번 달에 무엇을 준비하면 되는지 달력으로 정리했습니다. 대표 MC 이현호가 상담부터 함께합니다.</p>'
        '<div class="subnav"><a href="#calendar">1년 달력</a><a href="#age">유치원 · 초등 · 중고등</a><a href="#docs">서류 안내</a><a href="#faq">자주 묻는 질문</a></div>'
        '<div class="crumb"><a href="index.html">홈</a><span>›</span><a href="youth.html">학교 · 유아 · 청소년</a><span>›</span><span>학교 행사관</span></div></div>'
        '<div class="pimg" style="background-image:url(assets/img/works/w2.webp)" role="img" aria-label="학교 운동회 현장 사진"></div></div></section>'
        # 이번 달
        '<section class="sec" style="padding-top:40px"><div class="wrap"><div class="points" id="now"><b>이번 달 준비할 것</b>'
        '<p id="now-text">아래 1년 달력에서 이번 달 줄을 확인하세요.</p></div></div></section>'
        # 달력
        '<section class="sec" id="calendar"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Calendar</p><h2>학교 행사 <em>1년 달력</em></h2></div>'
        '<p>달마다 많이 하는 행사와, 그 달에 미리 준비하면 좋은 것입니다.</p></div>'
        '<div class="tbl-wrap"><table class="sch-cal"><thead><tr><th>달</th><th>많이 하는 행사</th><th>지금 준비할 것</th><th>더 보기</th></tr></thead><tbody>'
        + cal + '</tbody></table></div>'
        '<p class="snote">학교마다 학사 일정이 달라 달력은 대략의 흐름입니다. 날짜가 정해지면 그날 진행 가능 여부부터 확인해 드립니다.</p></div></section>'
        # 대상별
        '<section class="sec tint" id="age"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">By age</p><h2>나이에 맞춰 <em>따로 짭니다</em></h2></div>'
        '<p>유아 · 초등 · 중고등은 집중하는 시간과 좋아하는 놀이가 다릅니다.</p></div><div class="more-svc">' + aud + '</div></div></section>'
        # 서류
        '<section class="sec" id="docs"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Documents</p><h2>선생님 <em>서류 걱정</em> 덜기</h2></div>'
        '<p>품의 · 계약에 필요한 것을 먼저 챙겨 드립니다.</p></div><div class="more-svc">'
        '<article class="rv d0"><b>견적서 · 계약서 · 거래명세서</b><p>나라장터에 등록된 업체입니다. 학교에서 정한 계약 방식에 맞춰 서류를 준비합니다.</p></article>'
        '<article class="rv d1"><b>진행 계획서</b><p>날짜 · 장소 · 인원을 보내 주시면 시간표 · 종목표가 담긴 진행 계획서를 준비해 드립니다.</p></article>'
        '<article class="rv d2"><b>비 오는 날 B안</b><p>운동장 A안과 강당 · 체육관 B안, 결정할 사람과 연락 순서를 미리 정해 둡니다.</p></article>'
        '</div><p style="margin-top:20px"><a class="more" href="quote.html">자동 견적서 만들어 보기' + ARROW + '</a></p></div></section>'
        # 왜
        '<section class="sec tint"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Why Healing</p><h2>학교가 <em>믿고 맡기는</em> 이유</h2></div>'
        '<p>2006년부터 20년, 누적 3,000회 이상 행사를 진행했습니다.</p></div><div class="more-svc">'
        '<article class="rv d0"><b>청소년 전공 대표 MC</b><p>대표 MC 이현호는 청소년복지상담학과를 졸업했고, 수학여행 전문 여행사 총괄팀장을 지냈습니다.</p></article>'
        '<article class="rv d1"><b>안전 자격</b><p>국민안전교육 전문인력, 심폐소생술 · 자동심장충격기(CPR · AED), 수상구조원, 현장체험학습 안전교육 과정 수료.</p></article>'
        '<article class="rv d2"><b>장비 직접 보유</b><p>에어바운스 · 음향 · 게임도구 · 만국기 · 천막을 직접 갖고 있어 진행과 장비를 한 번에 준비합니다.</p></article>'
        '</div></div></section>'
        # 영상 (id 는 assets/app.js VIDEOS 에 있는 것만 — 없는 id 는 화면에서 빠진다)
        '<section class="sec" id="videos"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Videos</p><h2>영상으로 보는 <em>수학여행 · 수련회 레크리에이션</em></h2></div>'
        '<a class="more" href="video.html#school">학교 행사 영상 전체' + ARROW + '</a></div>'
        '<div class="vgrid v3 rv" data-vlist="TXIOv8rgoJ8,RkjZ2NdhWkU,oD5ZcQDxndI,mcvvby0HiW4,EftCT64aOAw,DMWRK0NsyvY"></div></div></section>'
        # 현장
        '<section class="sec sky"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Event stories</p><h2>실제 <em>학교 현장</em></h2></div>'
        '<a class="more" href="stories/index.html">행사 이야기 전체' + ARROW + '</a></div><div class="scards">' + st + '</div></div></section>'
        # 블로그
        '<section class="sec"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">Blog</p><h2>학교 행사 <em>준비 글</em></h2></div>'
        '<a class="more" href="blog/">블로그 전체' + ARROW + '</a></div><ul class="svc-blog">' + bl + '</ul></div></section>'
        # 질문
        '<section class="sec" id="faq"><div class="wrap"><div class="sh rv"><div><p class="eyebrow">FAQ</p><h2>선생님이 <em>자주 묻는 질문</em></h2></div>'
        '<p>더 많은 질문은 <a href="faq.html">자주 묻는 질문</a>에 있습니다.</p></div><div class="faq rv" style="max-width:none">' + faq + '</div></div></section>'
        # 문의
        '<section class="band"><div class="wrap"><div class="in rv"><div><h2>날짜 · 장소 · 인원만<br>먼저 알려 주세요.</h2>'
        '<p>그날 진행 가능 여부부터 확인하고, 학교 행사에 맞춘 견적서와 진행 계획서를 준비해 드립니다. 행사 중엔 통화가 어려우니 문자 · 카톡을 남겨 주세요.</p></div>'
        '<div class="acts"><a class="btn btn-white" href="tel:010-5620-2153">010-5620-2153</a><a class="btn btn-white" href="quote.html">자동 견적서</a>'
        '<a class="btn btn-or" href="contact.html#form">빠른 견적 문의' + ARROW + '</a></div></div></div></section>'
    )


def jsonld():
    g = [
        {'@type': 'WebPage', '@id': URL + '#page', 'url': URL, 'name': TITLE, 'description': DESC, 'inLanguage': 'ko',
         'about': {'@id': BASE + '#business'}, 'primaryImageOfPage': IMG},
        {'@type': 'FAQPage', '@id': URL + '#faq', 'mainEntity': [
            {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ]},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': '홈', 'item': BASE},
            {'@type': 'ListItem', 'position': 2, 'name': '학교 · 유아 · 청소년 행사', 'item': BASE + 'youth.html'},
            {'@type': 'ListItem', 'position': 3, 'name': '학교 행사관', 'item': URL}]},
    ]
    return '<script type="application/ld+json" data-seo="school-v1">' + json.dumps({'@context': 'https://schema.org', '@graph': g}, ensure_ascii=False) + '</script>'


CSS = ('<style data-seo="school-v1">.tbl-wrap{overflow-x:auto}.sch-cal{width:100%;border-collapse:collapse;min-width:640px}'
       '.sch-cal th,.sch-cal td{padding:12px 14px;border-bottom:1px solid #dbe5f5;text-align:left;vertical-align:top;line-height:1.6}'
       '.sch-cal thead th{background:#edf3ff;color:#173f78;font-weight:800}.sch-cal tbody th{white-space:nowrap;color:#173f78}'
       '.sch-cal tr.now{background:#fff6e5}.sch-cal tr.now th{color:#d45a00}.sch-cal td a{font-weight:700}'
       '.more-svc .chk{margin:10px 0 14px;padding-left:0}.more-svc .chk li{margin:.45em 0}</style>')

SCRIPT = ('<script>(function(){var m=new Date().getMonth()+1,r=document.querySelector(\'.sch-cal tr[data-m="\'+m+\'"]\');'
          'if(!r)return;r.classList.add("now");var c=r.children,t=document.getElementById("now-text");'
          't.innerHTML="<b>"+m+"월</b> 많이 하는 행사: "+c[1].innerHTML+"<br>지금 준비할 것: "+c[2].innerHTML+"<br>더 보기: "+c[3].innerHTML;})();</script>')


def build():
    y = rd('youth.html')
    head, rest = y.split('</head>', 1)
    body_top = rest.split('<main id="main">', 1)[0]
    foot = rest.split('</main>', 1)[1]
    # 머리: 대상 페이지 전용 스타일 · 서비스 JSON-LD 는 빼고 메타만 바꿈
    head = re.sub(r'<title>.*?</title>', '<title>' + e(TITLE) + '</title>', head)
    for k in ('name="description"', 'property="og:title"', 'property="og:description"'):
        val = TITLE if 'title' in k else DESC
        head = re.sub(r'<meta ' + k + r' content="[^"]*">', '<meta ' + k + ' content="' + e(val) + '">', head)
    head = head.replace(BASE + 'youth.html', URL)
    head = head.replace('<meta property="og:image" content="' + BASE + 'assets/img/works/w2.webp">', '<meta property="og:image" content="' + IMG + '">')
    head = re.sub(r'<style data-seo="audience-v1">.*?</style>', '', head)
    assert '<link rel="canonical" href="' + URL + '">' in head
    out = rel(head + CSS + '</head>' + body_top) + '<main id="main">' + rel(main_html()).replace('url(assets/', 'url(../assets/') + jsonld() + '</main>' + rel(foot)
    out = out.replace('</body>', SCRIPT + '</body>', 1)
    wr('school/index.html', out)


def links():
    today = datetime.date.today().isoformat()
    # 사이트맵
    s = rd('sitemap.xml')
    if '<loc>' + URL + '</loc>' not in s:
        m = re.search(r'  <url><loc>' + re.escape(BASE) + r'youth\.html</loc><lastmod>[^<]*</lastmod></url>\n', s)
        s = s[:m.end()] + '  <url><loc>%s</loc><lastmod>%s</lastmod></url>\n' % (URL, today) + s[m.end():]
        wr('sitemap.xml', s)
    # llms.txt
    t = rd('llms.txt')
    line = '- [학교 행사관](%s): 학교 행사 1년 달력(달마다 준비할 것), 유치원 · 초등 · 중고등 진행 기준, 견적서 · 계약서 서류 안내, 선생님 자주 묻는 질문\n' % URL
    if URL + ')' not in t:
        i = t.find('## 대상별 안내')
        j = t.find('\n\n', i) if i >= 0 else -1
        t = (t[:j + 1] + line + t[j + 1:]) if j >= 0 else t.rstrip('\n') + '\n\n' + line
        wr('llms.txt', t)
    # 첫 화면 대상별 안내 줄
    p = 'index.html'
    s = rd(p)
    if 'href="school/"' not in s:
        s = s.replace('<a href="youth.html">학교 · 유아 · 청소년</a>', '<a href="youth.html">학교 · 유아 · 청소년</a><a href="school/">학교 행사관</a>', 1)
        wr(p, s)
    # youth.html 맨 위 소개 아래 안내 상자
    s = rd('youth.html')
    if 'href="school/"' not in s:
        box = ('<section class="sec" style="padding:28px 0 0"><div class="wrap"><div class="points"><b>학교 행사 담당 선생님이세요?</b>'
               '<p>입학식부터 졸업식까지 달마다 준비할 것을 정리한 <a href="school/">학교 행사관</a>에서 1년 달력과 서류 안내를 보실 수 있습니다.</p></div></div></section>')
        s = s.replace('</section><section class="sec" style="padding-top:40px">', '</section>' + box + '<section class="sec" style="padding-top:40px">', 1)
        wr('youth.html', s)


if __name__ == '__main__':
    build()
    links()
    print('만듦: school/index.html')
