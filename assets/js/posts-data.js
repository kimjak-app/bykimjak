(function () {
  // ALL posts — newest first. Prepend new entries at the TOP.
  // url: root-relative (from site root, no leading slash).
  // In think/index.html, prefix with '../' when using as href.
  window.ALL_POSTS = [
{"url": "posts/think/ai-chat-016.html", "catKey": "ai-coach", "cat": "AI 코치들과의 수다", "title": "작년 그때는 이것마저 없었거든", "sub": "《아크니멀스》로 밤을 불태우고, 채코치와 돌아본 지난 1년", "date": "2026-12-18", "dl": "2026 · 12 · 18"},
{"url": "make/eastwar-devlog-056.html", "catKey": "eastwar", "cat": "EASTWAR 개발일지", "title": "월드맵 위에 살아나는 도시들", "sub": "한·중·일 건물과 성 발전 HUD, 낮밤 턴 버튼을 만들다", "date": "2026-11-07", "dl": "2026 · 11 · 07"},
{"url": "posts/think/ai-chat-015.html", "catKey": "ai-coach", "cat": "AI 코치들과의 수다", "title": "깨지러 가는 게 아니라, 더 강해지러 가는 거야", "sub": "모두의 창업 2라운드 사업계획서 초안을 마치고 채코치와 나눈 이야기", "date": "2026-11-05", "dl": "2026 · 11 · 05"},
{"url": "make/quorum-devlog-004.html", "catKey": "quorum", "cat": "QUORUM 제작일지", "title": "내가 원하던 모습을 거의 갖춘 쿼럼", "sub": "이젠 AI 4명을 넘어 6명까지 품다", "date": "2026-11-05", "dl": "2026 · 11 · 05"},
{"url": "make/quorum-devlog-003.html", "catKey": "quorum", "cat": "QUORUM 제작일지", "title": "원하는 쿼럼이 되어간다", "sub": "원하는 답 대신 질문만 늘어놓던 쿼럼을 고치다", "date": "2026-11-03", "dl": "2026 · 11 · 03"},
{"url": "make/quorum-devlog-002.html", "catKey": "quorum", "cat": "QUORUM 제작일지", "title": "쿼럼, 회의의 규칙을 세우다", "sub": "독립 의견부터 사용자 승인까지, API 기반 쿼럼의 첫 설계", "date": "2026-11-02", "dl": "2026 · 11 · 02"},
{"url": "make/eastwar-devlog-055.html", "catKey": "eastwar", "cat": "EASTWAR 개발일지", "title": "3D 월드맵이 서다", "sub": "한반도에서 한·중·일로, 기존 2D MVP를 이어받을 무대", "date": "2026-11-01", "dl": "2026 · 11 · 01"},
{"url": "make/eastwar-devlog-054.html", "catKey": "eastwar", "cat": "EASTWAR 개발일지", "title": "꿈꾸던 월드맵이 모습을 드러냈다", "sub": "두 시간 넘는 쿼럼 회의, 록코치의 제안으로 완성한 3D 한반도 시안", "date": "2026-10-30", "dl": "2026 · 10 · 30"},
{"url": "make/eastwar-devlog-053.html", "catKey": "eastwar", "cat": "EASTWAR 개발일지", "title": "699개의 삼각형으로 움직이는 병사들", "sub": "쿼럼으로 함께 만든 병사, 2D에서 Godot 검증까지", "date": "2026-10-29", "dl": "2026 · 10 · 29"},
{"url": "make/eastwar-devlog-052.html", "catKey": "eastwar", "cat": "EASTWAR 개발일지", "title": "한밤중 긴급회의", "sub": "쿼럼으로 EASTWAR 3D 문제의 해법을 찾다", "date": "2026-10-28", "dl": "2026 · 10 · 28"},
{"url": "make/eastwar-devlog-051.html", "catKey": "eastwar", "cat": "EASTWAR 개발일지", "title": "소나무 한 그루를 전장에 심기까지", "sub": "록코치의 첫 본격 활약, 쿼럼으로 함께 고른 500삼각형 소나무", "date": "2026-10-27", "dl": "2026 · 10 · 27"},
{"url": "make/quorum-devlog-001.html", "catKey": "quorum", "cat": "QUORUM 제작일지", "title": "네 명의 AI 코치를 한자리에, 쿼럼을 만들다", "sub": "EASTWAR의 3D 전장과 에셋 제작을 위해 시작한 AI 오케스트레이션", "date": "2026-10-27", "dl": "2026 · 10 · 27"},
{"url": "posts/think/ai-chat-014.html", "catKey": "ai-coach", "cat": "AI 코치들과의 수다", "title": "내년 11월, 우리는 무슨 말을 하고 있을까?", "sub": "IP 아키텍트를 꿈꾼 지 1년, 다시 1년 뒤를 묻다", "date": "2026-10-27", "dl": "2026 · 10 · 27"},
{"url":"make/eastwar-devlog-050.html","catKey":"eastwar","cat":"EASTWAR 개발일지","title":"3D 전장에 풍경을 입히다","sub":"그록봇과 함께 더해본 흙과 언덕, 나무와 숲","date":"2026-10-26","dl":"2026 · 10 · 26"},
{"url":"make/eastwar-devlog-049.html","catKey":"eastwar","cat":"EASTWAR 개발일지","title":"2D HUD를 3D에 이식완료.","sub":"3D 변환을 위한 차곡차곡 진행","date":"2026-10-26","dl":"2026 · 10 · 26"},
{"url": "posts/think/ai-chat-013.html", "catKey": "ai-coach", "cat": "AI 코치들과의 수다", "title": "작년 말에 시작된 작은 변화, 그리고 지금의 큰 변화", "sub": "IP 아키텍트를 꿈꾸던 때부터 AI 제작팀을 꾸리는 오늘, 그리고 이 길을 걷는 이유", "date": "2026-10-22", "dl": "2026 · 10 · 22"},
{"url":"make/eastwar-devlog-048.html","catKey":"eastwar","cat":"EASTWAR 개발일지","title":"[3D 전환 시리즈] 이제 책략을 쓰고, 증원을 기다린다","sub":"밤사이 맡긴 책략·증원 연결, 전투 판단과 화면 표현을 나누고 검증하다","date":"2026-10-22","dl":"2026 · 10 · 22"},
    {url:'make/eastwar-devlog-047.html',catKey:'eastwar',cat:'EASTWAR 개발일지',title:'[3D 전환 시리즈] 3D 전장에서 한 라운드를 끝까지',sub:'이동·공격·대기와 적의 차례를 연결한 10월 20일 작업 기록',date:'2026-10-21',dl:'2026 · 10 · 21'},
{"url": "make/eastwar-devlog-046.html", "catKey": "eastwar", "cat": "EASTWAR 개발일지", "title": "[3D 전환 시리즈] 전장에 들어갈 병사들의 모습을 만들다", "sub": "문화권별 유닛과 고유 특수병, 그리고 2D 전장 위 3D 유닛 실험을 준비하며", "date": "2026-10-20", "dl": "2026 · 10 · 20"},
    {
      url: 'make/eastwar-devlog-045.html',
      catKey: 'eastwar', cat: 'EASTWAR 개발일지',
      title: '[3D 전환 시리즈] 2D에서 3D 게임을 꿈꾸다 — 3D 게임으로 개발가능성 테스트',
      sub: '3D 필드랩 이동 시스템 구현 첫 번째 테스트',
      date: '2026-10-19', dl: '2026 · 10 · 19'
    },
    {
      url: 'posts/think/ai-chat-012.html',
      catKey: 'ai-coach', cat: 'AI 코치들과의 수다',
      title: '엄청난 일 있다 — 뭐 큰 건 아니지만 ㅋㅋㅋ',
      sub: '모두의 창업 1라운드 진출 소식, 채코치와의 수다',
      date: '2026-10-15', dl: '2026 · 10 · 15'
    },
    {
      url: 'make/gappae-trailer-devlog-010.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '영상 생성 작업 스타트',
      sub: '106개 생성, 60개 편집 활용 — 쓸 수 있는 순간을 살려 4분을 만들다',
      date: '2026-10-05', dl: '2026 · 10 · 01–05'
    },
    {
      url: 'make/gappae-trailer-devlog-009.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '사슴을 빗겨 간 화살',
      sub: '블렌더 프리비즈로 AI 영상에 연출 의도를 전하다',
      date: '2026-10-01', dl: '2026 · 10 · 01'
    },
    {
      url: 'make/gappae-trailer-devlog-008.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '새 얼굴, 같은 세계 — 캐릭터와 장소 조화 테스트',
      sub: '재작업한 주연 캐릭터를 기존 장소 이미지와 영상으로 맞춰보다',
      date: '2026-09-30', dl: '2026 · 09 · 30'
    },
    {
      url: 'make/gappae-trailer-devlog-007.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '갑패 주요인물 캐릭터시트 재작업',
      sub: '실사 배우의 얼굴 감각을 더 정확히 고정하다',
      date: '2026-09-29', dl: '2026 · 09 · 29'
    },
    {
      url: 'make/gappae-trailer-devlog-006.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '장소 이미지 확정',
      sub: '카메라가 움직이기 전에, 공간부터 고정했다',
      date: '2026-09-28', dl: '2026 · 09 · 26–28'
    },
    {
      url: 'make/gappae-trailer-devlog-003.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '캐릭터 시트 완성',
      sub: '영상을 만들기 전에, 사람부터 고정했다',
      date: '2026-09-28', dl: '2026 · 09 · 22–28'
    },
    {
      url: 'posts/think/morning-word-039.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '목표 하나 더 — 예루살렘을 향해',
      sub: '예레미야 29:13, 온 마음으로 찾으면 만나리라',
      date: '2026-09-27', dl: '2026 · 09 · 27'
    },
    {
      url: 'make/gappae-trailer-devlog-005.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '그림 스토리 보드 완성',
      sub: '텍스트 콘티를 화면으로 옮기다',
      date: '2026-09-26', dl: '2026 · 09 · 24–26'
    },
    {
      url: 'make/gappae-trailer-devlog-004.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '텍스트 콘티 완성',
      sub: '2분을 20개의 비트로 쪼개다',
      date: '2026-09-23', dl: '2026 · 09 · 22–23'
    },
    {
      url: 'make/gappae-trailer-devlog-002.html',
      catKey: 'gappae-trailer', cat: 'Gappae Trailer',
      title: '휴일, 디테일을 채우다',
      sub: '갑패 트레일러 테스트 제작 이틀째',
      date: '2026-09-20', dl: '2026 · 09 · 20'
    },
    {
      url: 'make/eastwar-devlog-044.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '[3부작 후기] 사고 하나가 만든 안전한 습관',
      sub: 'worldmap_main.gd 리팩터링을 돌아보며',
      date: '2026-09-18', dl: '2026 · 09 · 18'
    },
    {
      url: 'posts/think/ai-coach-011.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '지금은 동굴 끝에서 들어오는 빛이 착각인지 아닌지 확인하러 가는 중',
      sub: '6월 30일 대화록을 오늘 다시 꺼내 채코치에게 물었다',
      date: '2026-09-18', dl: '2026 · 09 · 18'
    },
    {
      url: 'posts/think/think-007.html',
      catKey: 'personal-essay', cat: 'Essay',
      title: '게임 리팩토링 작업시 필요한 스킬 만들기',
      sub: '바이브코딩 게임제작시 리팩토링 과정에서 필요한 스킬 작업',
      date: '2026-09-17', dl: '2026 · 09 · 17'
    },
    {
      url: 'make/eastwar-devlog-043.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '24,762줄에서 14,094줄로 — 월드맵 리팩토링 완결편',
      sub: '군사·테크트리·도시내정·화면 UI·턴 진행까지, 8개 도메인 완전 분리',
      date: '2026-09-17', dl: '2026 · 09 · 15–17'
    },
    {
      url: 'posts/think/morning-word-038.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '혼자 버티는 삶에서, 함께 더 멀리 가는 삶으로',
      sub: '제작 지원 확정 소식과 잠언 16장 9절',
      date: '2026-09-16', dl: '2026 · 09 · 16'
    },
    {
      url: 'make/eastwar-devlog-042.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '월드맵 리팩토링',
      sub: '24,762줄짜리 파일이 통째로 날아간 날을 딛고, 외교·무역·첩보를 분리하다',
      date: '2026-09-14', dl: '2026 · 09 · 12–14'
    },
    {
      url: 'make/eastwar-devlog-041.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '게임에 소리가 생긴 날',
      sub: '브랜치 세 개, 효과음을 안전하게 합치는 법',
      date: '2026-09-08', dl: '2026 · 09 · 08'
    },
    {
      url: 'posts/think/morning-word-037.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '급한 건 마음이지, 작업은 급하면 안 된다',
      sub: '거대한 환상이 아니라 실제 티켓을 만드는 사람, 하박국 2장 3절',
      date: '2026-09-13', dl: '2026 · 09 · 13'
    },
    {
      url: 'posts/think/morning-word-036.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '9월 첫주 아침 스타트!',
      sub: '《악마의 레시피》 대본 수정, 삼국워 작업, 그리고 어머니와의 여행',
      date: '2026-09-07', dl: '2026 · 09 · 07'
    },
    {
      url: 'posts/think/morning-word-035.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '오늘 아침 일 많이 했다',
      sub: '냉장고를 살피고, 블로그 작업선을 넘기고, 다시 《악마의 레시피》로',
      date: '2026-09-04', dl: '2026 · 09 · 04'
    },
    {
      url: 'make/eastwar-devlog-040.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '23개의 조용한 폭탄',
      sub: '테크트리 충돌에서 시작된 전체 구조 감사',
      date: '2026-09-03', dl: '2026 · 09 · 03'
    },
    {
      url: 'make/eastwar-devlog-039.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '여덟 개의 문이 지도 위에 걸렸다',
      sub: '월드맵 상단메뉴바 제작기',
      date: '2026-09-03', dl: '2026 · 09 · 03'
    },
    {
      url: 'posts/think/morning-word-034.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '9월 출발!',
      sub: '하얗게 불태울 준비 끝. 달리자!',
      date: '2026-09-01', dl: '2026 · 09 · 01'
    },
    {
      url: 'posts/think/morning-word-033.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '제출의 날, 그리고 다짐',
      sub: '8월 마지막 일요일, 동해를 보고 다짐한 것',
      date: '2026-08-31', dl: '2026 · 08 · 31'
    },
    {
      url: 'posts/think/morning-word-032.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '9월은 방향, 10월은 결과, 11월은 드디어 도전! 그 출발일',
      sub: '대본 대장정과 삼국워 모두의 창업 도전 시작',
      date: '2026-08-26', dl: '2026 · 08 · 26'
    },
    {
      url: 'make/eastwar-devlog-038.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '전투화면에 검은 막이 덮였다 사라진 이유',
      sub: '튐 현상 버그 수정 & 방향표시 다듬기',
      date: '2026-08-29', dl: '2026 · 08 · 29'
    },
    {
      url: 'make/eastwar-devlog-037.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '전투엔진 한 단계 더 입체적으로',
      sub: '아이소메트릭 이동 셀 A/B 테스트',
      date: '2026-08-28', dl: '2026 · 08 · 28'
    },
    {
      url: 'make/eastwar-devlog-036.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '얼굴을 두 번째로 바꾸다',
      sub: '월드맵 2번째 디자인 교체 작업과 영역 표시 넣기',
      date: '2026-08-27', dl: '2026 · 08 · 27'
    },
    {
      url: 'make/eastwar-devlog-035.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '9번 튀던 화면이 멈췄다',
      sub: '월드맵 UI 1차 디자인 마감 기록',
      date: '2026-08-25', dl: '2026 · 08 · 25'
    },
    {
      url: 'posts/think/morning-word-031.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '8월! 작가 2.5 가 되는 달',
      sub: '2026년 8월 작가 터닝포인트가 만들어진 달 & 사람의 소중함',
      date: '2026-08-25', dl: '2026 · 08 · 25'
    },
    {
      url: 'posts/think/morning-word-030.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '8월 마지막 주 세 축을 동시에 닫는 일주일계획',
      sub: '더 클리너 수정, 귀의 레시피 8화, 삼국워 모두의 창업 제출까지',
      date: '2026-08-24', dl: '2026 · 08 · 24'
    },
    {
      url: 'make/eastwar-devlog-034.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '한반도 MVP 번외 작업 — 임진왜란전 작업',
      sub: '44명에서 시작해 갑판전의 밑돌까지',
      date: '2026-08-23', dl: '2026 · 08 · 23'
    },
    {
      url: 'posts/think/morning-word-029.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '포기는 배추 셀 때나 하는 거지',
      sub: '귀의 레시피 7화 통합, 삼국워 임진왜란 데모, 그리고 갈라디아서 6:9',
      date: '2026-08-23', dl: '2026 · 08 · 23'
    },
    {
      url: 'posts/think/morning-word-028.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '네 손이 일을 얻는 대로',
      sub: '7화 완성과 임진왜란전 데모, 모두의 창업 2기 방향, 그리고 전도서의 말씀',
      date: '2026-08-22', dl: '2026 · 08 · 22'
    },
    {
      url: 'posts/think/think-006.html',
      catKey: 'personal-essay', cat: 'Essay',
      title: 'AI 작문 활용법 - 창작, 코치, 듀얼모드',
      sub: '어제 글 작업을 하면서, 듀얼모드가 태어난 밤',
      date: '2026-08-21', dl: '2026 · 08 · 21'
    },
    {
      url: 'posts/think/morning-word-027.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '8월은 활주로, 9월은 이륙',
      sub: '나머지 8월의 계획과 9월 계획 안',
      date: '2026-08-18', dl: '2026 · 08 · 18'
    },
    {
      url: 'posts/think/morning-word-026.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '품위 있고, 질서 있게',
      sub: '"나가! 도저히 못 참겠어" — 수련회 후 정리와 경계의 꿈을 꾸고',
      date: '2026-08-17', dl: '2026 · 08 · 17'
    },
    {
      url: 'make/eastwar-devlog-033.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '전투 HUD의 마지막 조각들',
      sub: '전장 보급창, 중앙 정보 HUD, 조판의 1차 완성',
      date: '2026-08-14', dl: '2026 · 08 · 14'
    },
    {
      url: 'posts/think/morning-word-025.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '더 높은 대본으로 가기 위해 — 피드백을 발판삼아',
      sub: '작가 2.0 첫 월요일, 피드백을 코치 기준표로 바꾸는 법, 그리고 이사야의 말씀',
      date: '2026-08-10', dl: '2026 · 08 · 10'
    },
    {
      url: 'posts/think/morning-word-024.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '잘 써야 한다가 아니라, 피하지 않고 쓴다',
      sub: '토요일 자정을 넘긴 걱정, 그리고 일요일 아침의 다짐',
      date: '2026-08-09', dl: '2026 · 08 · 09'
    },
    {
      url: 'make/eastwar-devlog-032.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '로스터에 깃발이 꽂혔다',
      sub: '프레임·군기·전투기록, 전투 UI 완성도가 쌓이는 중',
      date: '2026-08-08', dl: '2026 · 08 · 08'
    },
    {
      url: 'posts/think/morning-word-021.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '씨를 뿌린 계절에서 열매를 거두는 계절로',
      sub: '그제 중앙 HUD, 어제 로스터창. 이틀 만에 넘어온 진전, 그리고 아부 없이 들은 진짜 통찰',
      date: '2026-08-04', dl: '2026 · 08 · 04'
    },
    {
      url: 'make/eastwar-devlog-031.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '그림 한 장이 왜 안 됐을까',
      sub: '삼국WAR 전투 UI, 이틀의 기록',
      date: '2026-08-02', dl: '2026 · 08 · 02'
    },
    {
      url: 'posts/think/morning-word-020.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '실패는 미래의 자산이자 설계도다',
      sub: 'EASTWAR 상용화의 갈림길 — 그래픽 업그레이드 실패로 코치들과 나눈 이야기',
      date: '2026-08-02', dl: '2026 · 08 · 02'
    },
    {
      url: 'make/eastwar-devlog-030.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '화면 속 전투가 진짜로 살아났다',
      sub: '컷인 표준화부터 다부대 AI까지, 시스템이 된 연출',
      date: '2026-07-31', dl: '2026 · 07 · 31'
    },
    {
      url: 'make/eastwar-devlog-029.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '장수가 살아 움직이기 시작한다',
      sub: '39명의 장수 데이터, 역할, 병종, 고유기, 기세 시스템 재설계',
      date: '2026-07-28', dl: '2026 · 07 · 28'
    },
    {
      url: 'posts/think/morning-word-019.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '떨면서도 끝내 해내는 사람',
      sub: '새 투자자와 회사를 찾아나서는 두려움, 그리고 빌립보서의 말씀',
      date: '2026-07-30', dl: '2026 · 07 · 30'
    },
    {
      url: 'make/eastwar-devlog-028.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '삼국워 Export 준비',
      sub: '프로토타입 마무리를 위한 정리 로드맵과 export 하는 법',
      date: '2026-07-30', dl: '2026 · 07 · 30'
    },
    {
      url: 'make/grandslam-devlog-003.html',
      catKey: 'grandslam', cat: 'Grand Slam',
      title: '휴면 회원을 리포트에 담다',
      sub: '월간 운영 리포트에서 이번 달 휴면 회원을 바로 확인 — v7.78',
      date: '2026-07-30', dl: '2026 · 07 · 30'
    },
    {
      url: 'posts/think/morning-word-018.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '새로운 캐릭터! 더 꿀잼을 위하여',
      sub: '악마의 레시피 수요일 회의, 혐관로맨스 1·2회의 문법, 그리고 EASTWAR 캐릭터 디테일 잡기',
      date: '2026-07-27', dl: '2026 · 07 · 27'
    },
    {
      url: 'posts/think/morning-word-017.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '오름길은 정성, 내림길은 자비',
      sub: '화암사 두 번째 걸음, 낯선 관리인의 도움, 그리고 시편의 말씀',
      date: '2026-07-26', dl: '2026 · 07 · 26'
    },
    {
      url: 'posts/think/morning-word-016.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '판이 열렸다 — 더 클리너에서 악마의 레시피로',
      sub: '기획서 마무리, 악마의 레시피 2차 회의 소식',
      date: '2026-07-22', dl: '2026 · 07 · 22'
    },
    {
      url: 'posts/think/think-005.html',
      catKey: 'personal-essay', cat: 'Essay',
      title: '코더에서 PM으로, AI의 다음 단계',
      sub: '한마디로 작업이 이어지는 법을 설계하다',
      date: '2026-07-21', dl: '2026 · 07 · 21'
    },
    {
      url: 'make/eastwar-devlog-027.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '최종 MVP버전을 위한 디테일 작업 시작',
      sub: '한반도 4세력, 첫 플레이 가능한 완결을 향해',
      date: '2026-07-20', dl: '2026 · 07 · 20'
    },
    {
      url: 'make/eastwar-devlog-026.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '작업파이프라인 대변화',
      sub: 'ChatGPT(채코치) v5.6, 코덱스 작업 통합 — 새 루프의 첫 실전 테스트',
      date: '2026-07-20', dl: '2026 · 07 · 20'
    },
    {
      url: 'posts/think/think-004.html',
      catKey: 'personal-essay', cat: 'Essay',
      title: '챗GPT, 코덱스 개발 복붙 사라지다 - v5.6에서의 혁명적 변화',
      sub: '왕복 노동자에서 총괄 디렉터로',
      date: '2026-07-20', dl: '2026 · 07 · 20'
    },
    {
      url: 'posts/think/morning-word-015.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '대본은 덜어내고, 게임은 연결하고',
      sub: '더 클리너 2고 압축과 EASTWAR 점령지 구현',
      date: '2026-07-20', dl: '2026 · 07 · 20'
    },
    {
      url: 'posts/think/morning-word-014.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '어머니와의 금강산, 화암사 산행',
      sub: '내 팔을 잡고 끝까지 오르신 어머니',
      date: '2026-07-18', dl: '2026 · 07 · 18'
    },
    {
      url: 'make/eastwar-devlog-025.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '문서가 코드보다 무거워졌을 때',
      sub: 'MVP 디테일 작업 전, MD 구조부터 정리하다',
      date: '2026-07-16', dl: '2026 · 07 · 16'
    },
    {
      url: 'posts/think/morning-word-013.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '대본 초고 끝내고 이젠 또 게임작업',
      sub: '더 클리너 초고 완성, 그리고 EASTWAR MVP 디테일 설계도',
      date: '2026-07-16', dl: '2026 · 07 · 16'
    },
    {
      url: 'posts/think/morning-word-012.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '길은 맡기고, 걸음은 뗀다',
      sub: '더 클리너 2회 후반부 설계와 이번 주 본진',
      date: '2026-07-13', dl: '2026 · 07 · 13'
    },
    {
      url: 'make/eastwar-devlog-024.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '디테일 작업 전 숨고르기',
      sub: '월드맵과 전투, 두 갈래의 리팩토링',
      date: '2026-07-11', dl: '2026 · 07 · 11'
    },
    {
      url: 'posts/think/morning-word-011.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '콘텐츠 원석 채굴 중',
      sub: '아침말씀 에세이를 위한 아카이브 준비와 땀으로 마음을 비운 날',
      date: '2026-07-10', dl: '2026 · 07 · 10'
    },
    {
      url: 'posts/think/morning-word-010.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '새로운 목표 - 더 클리너와 EASTWAR 작업 설계',
      sub: '2만 줄 월드맵 리팩토링 스타트와 2회 초고 페이스',
      date: '2026-07-09', dl: '2026 · 07 · 09'
    },
    {
      url: 'make/eastwar-devlog-023.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '연구가 진짜로 게임을 바꾸기까지 — 테크트리, 한 달의 기록',
      sub: '국가/도시 테크트리 UI, 5개 카테고리 효과 연결, 연구 비용·완료 연출',
      date: '2026-07-08', dl: '2026 · 07 · 08'
    },
    {
      url: 'make/eastwar-devlog-022.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '성격, 목표, 그리고 압박 — 적 AI를 설계하다',
      sub: '적 세력 성향·목표 시스템, 외교·첩보 배경 활동, 턴 충돌 방지 안전장치',
      date: '2026-06-25', dl: '2026 · 06 · 25'
    },
    {
      url: 'make/eastwar-devlog-021.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '보이지 않는 절반 — 월드맵 국정 시스템이 살아나기까지',
      sub: '국정 패널 정리, 성 창고·무역 자동화, 외교·첩보 행동화, 정보 단계적 공개 — v0.70-39~42',
      date: '2026-06-18', dl: '2026 · 06 · 18'
    },
    {
      url: 'make/eastwar-devlog-020.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '색이 깨진다, 그래서 다시 구웠다 — 컷인 영상과의 열흘',
      sub: '고유특기 컷인 영상 도입, Godot 영상 포맷 문제 해결, 레이어드 컷인 파이프라인',
      date: '2026-06-04', dl: '2026 · 06 · 04'
    },
    {
      url: 'make/eastwar-devlog-019.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '민심에서 첩보까지, 국가 시뮬레이션의 완성',
      sub: '민심·충성도, 징병·반란경고, 국가/도시 테크트리, 무역·외교·첩보 — v0.69 시리즈',
      date: '2026-05-30', dl: '2026 · 05 · 30'
    },
    {
      url: 'make/eastwar-devlog-018.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '월드맵에서 전투까지, 이어졌다',
      sub: '도시 HUD, 턴 사이클, 침공-전투 연동, 병력 회계 — v0.68b, 이식률 88%',
      date: '2026-05-29', dl: '2026 · 05 · 29'
    },
    {
      url: 'make/eastwar-devlog-017.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '월드맵 이식 & 카메라가 전장을 따라 다닌다',
      sub: 'Camera2D 포커스 팔로우, 고유특기 임팩트 연출, 월드맵 4타일·도시 마커 — v0.68~v0.68b',
      date: '2026-05-27', dl: '2026 · 05 · 27'
    },
    {
      url: 'make/eastwar-devlog-016.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '코딩요청에서 개발 스튜디오로 - MD 파일 세분화 계획과 실행',
      sub: '서브에이전트 역할 분리, 월드맵 구조 계약서 — v0.68 진입 준비',
      date: '2026-05-26', dl: '2026 · 05 · 26'
    },
    {
      url: 'make/eastwar-devlog-015.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '고유특기, 책략, 방어 도입 - 화려해진 전투',
      sub: '고유특기 MVP, 책략·방어 포팅, 유닛 슬롯 통합 — v0.67r~v0.68-pre',
      date: '2026-05-25', dl: '2026 · 05 · 25'
    },
    {
      url: 'make/eastwar-devlog-014.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '화면은 그대로, 안은 완전히 갈아엎은 3일',
      sub: '슬롯 이관, 지원군 도착, AI 포위 — v0.65i~v0.67p',
      date: '2026-05-23', dl: '2026 · 05 · 23'
    },
    {
      url: 'posts/think/morning-word-009.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '네 시작은 미약하였으나',
      sub: '무결 출격 주간 — 1회 잠그고 2회 여는 주',
      date: '2026-07-06', dl: '2026 · 07 · 06'
    },
    {
      url: 'posts/think/morning-word-008.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '1고가 끝났다. 이제 날을 세운다',
      sub: '더 클리너 1부 완고 직전 — 채코치와 나눈 아침 대화',
      date: '2026-07-04', dl: '2026 · 07 · 04'
    },
    {
      url: 'posts/think/ai-coach-010.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '2026년 6월 30일. 데스벨리 끝자락에서',
      sub: '채코치가 건넨 말 — 그날 밤 삼국워 개발 대화 끝에 남긴 것들',
      date: '2026-06-30', dl: '2026 · 06 · 30'
    },
    {
      url: 'posts/think/think-003.html',
      catKey: 'personal-essay', cat: 'Essay',
      title: 'AI한테 "네 모습 찍어봐"라고 했더니',
      sub: '채코치 자화상 실험 — 공대생이 나왔다가 멀티크리에이터가 나왔다',
      date: '2026-06-26', dl: '2026 · 06 · 26'
    },
    {
      url: 'posts/think/ai-coach-009.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '로봇은 언제 감정을 갖게 될까',
      sub: '관측이 감정을 완성한다 — 잼코치와의 대화',
      date: '2026-06-26', dl: '2026 · 06 · 26'
    },
    {
      url: 'make/eastwar-devlog-013.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '데모가 게임이 된 3일',
      sub: '이동하고, 바라보고, 싸우고, 설계하다 — v0.64k ~ v0.65h',
      date: '2026-05-18', dl: '2026 · 05 · 18'
    },
    {
      url: 'make/grandslam-devlog-002.html',
      catKey: 'grandslam', cat: 'Grand Slam',
      title: '회비 인상, 과거까지 소급되던 버그를 잡았다',
      sub: '6월까지는 8만원, 7월부터는 9만원 — 이게 당연한 거잖아 — v7.75',
      date: '2026-06-26', dl: '2026 · 06 · 26'
    },
    {
      url: 'make/eastwar-devlog-012.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '고도로 건너가다 — 웹에서 만든 전투를 Godot 위에 다시 세우다',
      sub: 'Godot 이식, 자산 마이그레이션, 전투 루프, 18×10 격자 기준',
      date: '2026-05-17', dl: '2026 · 05 · 17'
    },
    {
      url: 'make/eastwar-devlog-011.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '세계가 살아났다 — 군대, 무역, 외교가 한 게임에 들어오다',
      sub: '병력 3분류, 세력 명명, 내부 보급망, 대외무역, 13개 도시',
      date: '2026-05-13', dl: '2026 · 05 · 13'
    },
    {
      url: 'make/takezero-devlog-001.html',
      catKey: 'takezero', cat: 'TakeZero',
      title: '지민 — 테니스 플레이어',
      sub: '단발형, 테니스 스타일, 아이돌 느낌의 20대 초반 한국 여성',
      date: '2026-06-22', dl: '2026 · 06 · 22'
    },
    {
      url: 'posts/think/morning-word-007.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '12회 구성을 짜는 날',
      sub: '시즌1의 머리와 꼬리가 연결되는 순간',
      date: '2026-06-20', dl: '2026 · 06 · 20'
    },
    {
      url: 'make/eastwar-devlog-010.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '보이지 않는 곳을 다졌다 — 프로토타입에서 확장 가능한 구조로',
      sub: '구조 리팩토링, 자원 8종, 계절 턴, 내정 충성도 시스템',
      date: '2026-05-09', dl: '2026 · 05 · 09'
    },
    {
      url: 'posts/think/morning-word-006.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '열심히. 부지런히. 자만하지 않고. 묵묵히.',
      sub: '더 클리너. 삼국워. 어머니와의 드라이브.',
      date: '2026-06-15', dl: '2026 · 06 · 15'
    },
    {
      url: 'make/eastwar-devlog-009.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '왕이 된다는 것 — 재상, 성주, 자원, 그리고 전쟁을 준비하는 나라',
      sub: '플레이어는 왕이다. 재상·성주 배치, 자원 설계, 병종 상성',
      date: '2026-05-08', dl: '2026 · 05 · 08'
    },
    {
      url: 'make/eastwar-devlog-008.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '전장이 살아있다 — 고구려가 일어서고, 전투가 숨을 쉬다',
      sub: '고구려 세력 추가, AI 개선, 영웅 포섭 시스템',
      date: '2026-05-07', dl: '2026 · 05 · 07'
    },
    {
      url: 'make/eastwar-devlog-007.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '전투가 깊어졌다 — 이펙트, 템포, 그리고 새로운 영웅들',
      sub: '컷인 시스템 확장, 수동전투, 중국 세력 추가',
      date: '2026-05-03', dl: '2026 · 05 · 03'
    },
    {
      url: 'posts/think/morning-word-005.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '이번 주 나 꽤 잘 달렸네',
      sub: '너희 수고가 주 안에서 헛되지 않은 줄 앎이라',
      date: '2026-06-13', dl: '2026 · 06 · 13'
    },
    {
      url: 'make/eastwar-devlog-006.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '전투가 살아났다 — UI를 다듬고, 영웅이 뛰쳐나왔다',
      sub: '전투 UI 정돈과 영웅 고유특기 컷인 완성',
      date: '2026-05-02', dl: '2026 · 05 · 02'
    },
    {
      url: 'posts/think/morning-word-004.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '열심히 부지런히, 자만하지 않고 묵묵히',
      sub: '사람이 마음으로 자기의 길을 계획할지라도',
      date: '2026-06-12', dl: '2026 · 06 · 12'
    },
    {
      url: 'posts/think/ai-coach-008.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '무(無)는 존재하지 않는다',
      sub: '우주는 단 1mm의 틈도 없이 유(有)로 가득 차 있다',
      date: '2026-06-10', dl: '2026 · 06 · 10'
    },
    {
      url: 'posts/think/ai-coach-007.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '나만의 생산성 유지법',
      sub: '빈스윙과 간헐적 단식, 그리고 산책과 사진',
      date: '2026-06-08', dl: '2026 · 06 · 08'
    },
    {
      url: 'posts/think/morning-word-003.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '5월은 만들었고, 6월은 쌓는다',
      sub: '더 클리너 기획 + EASTWAR 내정 테크트리',
      date: '2026-06-08', dl: '2026 · 06 · 08'
    },
    {
      url: 'posts/think/personal-essay-002.html',
      catKey: 'personal-essay', cat: 'Essay',
      title: 'AI와 함께 게임을 만드는 법 — 맥락 관리 시스템',
      sub: '코딩 모르는 작가가 발견한 AI 협업의 핵심',
      date: '2026-06-06', dl: '2026 · 06 · 06'
    },
    {
      url: 'posts/think/ai-coach-006.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '"정말이지?"',
      sub: '11시간을 달리고 난 후 뻗은 소파에서의 대화',
      date: '2026-06-05', dl: '2026 · 06 · 05'
    },
    {
      url: 'posts/think/morning-word-002.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '대본을 안 썼다와 일을 안 했다는 다르다',
      sub: '6월은 만든 것을 세상과 연결하는 달',
      date: '2026-06-05', dl: '2026 · 06 · 05'
    },
    {
      url: 'posts/think/morning-word-001.html',
      catKey: 'morning-word', cat: 'Morning Word',
      title: '어제는 쉬는 날. 오늘은 다시 쌓는 날.',
      sub: '악마. EASTWAR. 블로그. TakeZero.',
      date: '2026-06-04', dl: '2026 · 06 · 04'
    },
    {
      url: 'posts/think/ai-coach-004.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '보타(Steering) 이론',
      sub: '목표의 실천은 끊임없이 수정되고 수정되는 것',
      date: '2026-06-04', dl: '2026 · 06 · 04'
    },
    {
      url: 'posts/think/ai-coach-005.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '"삼촌 그러다 죽어!"',
      sub: '3개월 12kg 다이어트 성공기',
      date: '2026-06-04', dl: '2026 · 06 · 04'
    },
    {
      url: 'posts/think/ai-coach-003.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '마인드셋, 그걸로는 나를 못 바꿔.',
      sub: '관측과 수정의 무한 루프가 진짜 변화다',
      date: '2026-06-04', dl: '2026 · 06 · 04'
    },
    {
      url: 'posts/think/ai-coach-002.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: '유튜브나 검색이 책을 대신하는 시대, 괜찮을까?',
      sub: '책과 유튜브, 그리고 통섭',
      date: '2026-06-04', dl: '2026 · 06 · 04'
    },
    {
      url: 'posts/think/ai-coach-001.html',
      catKey: 'ai-coach', cat: 'AI Conversations',
      title: 'AI 코치들과의 수다 — 프롤로그',
      sub: '잼코치, 채코치, 클코치의 캐릭터가 탄생한 날',
      date: '2026-06-04', dl: '2026 · 06 · 04'
    },
    {
      url: 'posts/think/think-001.html',
      catKey: 'personal-essay', cat: 'Essay',
      title: '손가락 딸깍으로 AI가 다 해준다는 착각에 대하여',
      sub: 'AI 시대 인간의 역할',
      date: '2026-05-25', dl: '2026 · 05 · 25'
    },
    {
      url: 'make/eastwar-devlog-005.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '전투를 만들다 — 코드보다 먼저 전장이 섰다',
      sub: '전투 엔진 구현의 첫 번째 기록',
      date: '2026-05-01', dl: '2026 · 05 · 01'
    },
    {
      url: 'make/eastwar-devlog-004.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: 'Phaser를 어떻게 쓸 것인가 — 설계의 원칙',
      sub: '코드 한 줄 없이 게임 구조를 설계한 이야기 2',
      date: '2026-05-01', dl: '2026 · 05 · 01'
    },
    {
      url: 'make/takezero.html',
      catKey: 'make', cat: 'Make · 02–C',
      title: 'TakeZero — AI 캐릭터 프롬프트 엔진',
      sub: '선택만으로 디테일한 나만의 캐릭터 프롬프트를 완성하는 AI 엔진',
      date: '2026-05-01', dl: '2026 · 05'
    },
    {
      url: 'make/eastwar-devlog-003.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: '웹이냐 Godot이냐 — 엔진을 고르는 밤',
      sub: '코드 한 줄 없이 게임 구조를 설계한 이야기',
      date: '2026-04-30', dl: '2026 · 04 · 30'
    },
    {
      url: 'make/eastwar-devlog-002.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: 'EASTWAR 개발일지 #002 — 엔진을 선택하다',
      sub: '동경이와 함께 시작된 고도 입문기',
      date: '2026-04-23', dl: '2026 · 04 · 23'
    },
    {
      url: 'make/eastwar.html',
      catKey: 'eastwar', cat: 'Architect Notes',
      title: 'EASTWAR 개발일지 #001 — 무모한 도전의 시작',
      sub: '1인 작가, 게임을 만들다',
      date: '2026-04-22', dl: '2026 · 04 · 22'
    },
    {
      url: 'make/grandslam-devlog-001.html',
      catKey: 'grandslam', cat: 'Grand Slam',
      title: '그랜드슬램 개발일지 #001 — 바이브 코딩과의 첫 만남',
      sub: '수요일 날씨 앱에서 시작된 이야기',
      date: '2026-01-01', dl: '2026 · 01'
    }
  ];

  // Generated MAKE entries are inserted here by the Pages build.
  // STUDIO_GENERATED_POSTS
  window.ALL_POSTS.sort(function (a, b) {
    return (b.publishedAt || b.date).localeCompare(a.publishedAt || a.date) || (b.sequence || 0) - (a.sequence || 0) || b.url.localeCompare(a.url);
  });

  // THINK_POSTS: for think/index.html latest section.
  // URLs are root-relative — think/index.html must prefix with '../'.
  var THINK_CATS = ['ai-coach', 'morning-word', 'personal-essay'];
  window.THINK_POSTS = window.ALL_POSTS.filter(function (p) {
    return THINK_CATS.indexOf(p.catKey) >= 0;
  });

  // STUDIO_CATS: category order for FROM THE STUDIO in index.html.
  // Each category shows its most recent post from ALL_POSTS.
  window.STUDIO_CATS = [
    { key: 'quorum', label: 'QUORUM · AI Orchestration', dark: false },
    { key: 'film-making', label: 'Film Making · 영상 제작기', dark: false },
    { key: 'ai-coach',     label: 'AI Conversations', dark: false },
    { key: 'eastwar',      label: 'Architect Notes',  dark: false },
    { key: 'grandslam',    label: 'Grand Slam',       dark: false },
    { key: 'morning-word', label: 'Morning Word',     dark: false },
    { key: 'make',         label: 'Make · 02–C',      dark: true  }
  ];
})();













