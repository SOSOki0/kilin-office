(function(){
  'use strict';

  /* ── 저장소 (file:// 에서도 안전하게) ─────────────────── */
  var mem = {};
  var K = 'girin.office.';
  function get(key, fb){
    try{
      var raw = localStorage.getItem(key);
      if(raw !== null){ return JSON.parse(raw); }
    }catch(e){}
    return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fb;
  }
  function set(key, val){
    mem[key] = val;
    try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){}
  }

  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>';

  /* ── 기본 데이터 & 저장본 버전 ───────────────────────── */
  var DATA_VERSION = 80;
  var DEFAULT_TASKS = [
    ['t1','운영팀','쿠팡 리뷰 23건 작성·등록','2026-11-29'],
    ['t2','운영팀','쿠팡 작성 가능한 리뷰 0건 확인','2026-11-29'],
    ['t3','운영팀','빅쏘 맥세이프 케이스 리뷰 작성','2026-11-29'],
    ['t4','운영팀','L2 퀵그립 밀대 리뷰 작성','2026-11-29'],
    ['t5','운영팀','네이버 캘린더 연결','2026-11-29'],
    ['t9','운영팀','아이폰 걸음 수 연결','2026-11-29'],
    ['t12','운영팀','아이폰 미리 알림 연동','2026-11-29'],
    ['t7','운영팀','Gmail 연결','2026-11-29'],
    ['t13','운영팀','Gmail 광고·프로모션 6,888통 휴지통 정리 (중요 메일 112건 보존)','2026-11-29'],
    ['t14','운영팀','네이버 메일 연결 및 광고·프로모션 4,831건 휴지통 정리 완료','2026-11-29'],
    ['t6','운영팀','Google 캘린더 연결','2026-11-29'],
    ['t8','운영팀','네이버페이 +350원 적립 확인','2026-11-29'],
    ['t30','운영팀','다이소몰 리뷰 72건 작성·등록 (별점 + 텍스트 후기)','2026-11-30'],
    ['t31','운영팀','다이소몰 작성 가능한 리뷰 0건 확인','2026-11-30'],
    ['t32','운영팀','다이소몰 리뷰 포인트 적립 완료 — 702P 확인 · 다이소몰 770P (매장 694P · 유효기간 2027-06-01)','2026-12-01'],
    ['t15','디자인팀','기린 지휘실 3D 미니어처 캐릭터 시안 제작 완료','2026-11-30'],
    ['t16','디자인팀','기린 비서실 대시보드 UI 테마 및 반응형 레이아웃 구축','2026-11-29'],
    ['t17','디자인팀','디자인팀 파트 신설 · 오피스 핀·현황 목록 반영','2026-11-29'],
    ['t18','디자인팀','아이콘 세트·레퍼런스 정리, AI 크리에이티브 툴 현황 점검','2026-11-30'],
    ['t19','디자인팀','MONG STUDIO 굿노트 다이어리 + 캐릭터 스티커 60종 상품 패키징','2026-11-29'],
    ['t20','디자인팀','크몽 서비스 #884265 심사 제출 완료 (승인 대기 · 영업일 7일 이내)','2026-11-29'],
    ['t21','디자인팀','3단 패키지 확정 — STANDARD 9,000 / DELUXE 12,000 / PREMIUM 18,000원 (상업용 연 300개)','2026-11-29'],
    ['t22','디자인팀','일본 BOOTH 출시 보류 (소연님 요청 · 일본어판은 준비 완료)','2026-11-29'],
    ['t23','디자인팀','크몽 승인 결과 확인 · 승인되면 판매 시작 — 12/8 승인 완료','2026-12-08'],
    ['t28','디자인팀','디자인팀 책상 세팅 · 모니터·태블릿·색상 팔레트','2026-11-30'],
    ['t37','디자인팀','인스타툰 카드뉴스 30장(1080×1350) + 재사용 템플릿 3종 제작 완료','2026-11-30'],
    ['t40','디자인팀','인스타툰 EP.01 6장 상황별 새 일러스트(v2) 완성 · 1080×1350 · 해부 오류 0건','2026-11-30'],
    ['t24','콘텐츠기획팀','기획팀 → 콘텐츠기획팀으로 이름 변경 · 캐릭터 세계관·콘텐츠 소재 담당','2026-11-30'],
    ['t25','콘텐츠기획팀','디지털 상품 시장조사 30개 아이디어 · 상위 5개 선정','2026-11-29'],
    ['t26','콘텐츠기획팀','BOOTH·크몽 정책·경쟁가·수익·홍보 30일 관리표 작성','2026-11-29'],
    ['t27','콘텐츠기획팀','다음 상품 기획안 정리 · 콘텐츠제작팀에 전달',null],
    ['t36','콘텐츠기획팀','인스타툰 「MONG : 몽글몽글한 우리」 5편 콘티·캡션·해시태그 완성 (EP.01~05)','2026-11-30'],
    ['t38','콘텐츠기획팀','인스타툰 5편·소개 카드 4장은 11/30 오후 EP.01 v2 확인 후 보류로 정리','2026-11-30'],
    ['t29','지휘실','오피스 캐릭터를 동물 모자 쓴 사람으로 개편','2026-11-30'],
    ['t33','지휘실','오피스 공간 확장 · 6개 구역 전체 재배치 (복도·여백 확보)','2026-11-30'],
    ['t34','지휘실','운영 3석과 기획·디자인팀이 서로 마주 보게 재배치 (v1.17)','2026-11-30'],
    ['t35','지휘실','다섯 자리 책상을 지휘실 쪽으로 조금 당기고 오피스 핀 8개를 책상 위 정확한 좌표로 재정렬 (v1.18)','2026-11-30'],
    ['t39','지휘실','Notion(소연 김의 Notion) 연결 · 개인 홈 › 🦒 기린 비서실 · 대화 및 업무 정리 페이지 생성','2026-11-29'],
    ['t41','지휘실','오피스를 9개 팀 체계로 개편 · 팀마다 책상과 동물 모자 캐릭터 9명 배치 (v1.22)','2026-11-30'],
    ['t42','지휘실','오피스 공간 확대 · 핀 12개 좌표 재정렬 (데스크톱·모바일 겹침 0건)','2026-11-30'],
    ['t43','경영기획팀','경영기획팀 신설 · 사업계획·목표·일정 관리 담당','2026-11-30'],
    ['t44','콘텐츠제작팀','콘텐츠제작팀 신설 · 드로잉·채색·파일 제작 담당','2026-11-30'],
    ['t45','품질관리팀','품질관리팀 신설 · 검수·제출 규격 담당','2026-11-30'],
    ['t46','상품운영팀','상품운영팀 신설 · 키워드·플랫폼 등록·심사 담당','2026-11-30'],
    ['t47','마케팅팀','마케팅팀 신설 · SNS·브랜드 이미지 담당','2026-11-30'],
    ['t48','경영지원팀','경영지원팀 신설 · 매출·정산·라이선스 담당','2026-11-30'],
    ['t49','운영팀','다음 구매 건 리뷰 준비 (쿠팡·다이소몰·네이버페이 구매 내역 확인)',null],
    ['t50','경영기획팀','12월 목표·일정 초안 정리 · 지휘실 보고',null],
    ['t51','콘텐츠제작팀','굿노트 다이어리 표지·캐릭터 스티커 이미지 제작','2026-11-29'],
    ['t52','품질관리팀','검수 기준표(해상도·오탈자·제출 규격) 확정','2026-12-01'],
    ['t53','상품운영팀','크몽 #884265 승인 결과 확인 · 승인되면 판매 시작 — 12/8 승인 완료','2026-12-08'],
    ['t54','마케팅팀','인스타툰 재개 시 업로드 순서·해시태그 확정',null],
    ['t55','경영지원팀','라이선스·정산 조건표 정리','2026-11-29'],
    ['t56','지휘실','비슷한 팀끼리 마주 보는 3개 협업 포드로 책상 재배치 · 오피스 그림 새로 제작 (v1.23)','2026-11-30'],
    ['t57','지휘실','캐릭터 숨쉬기·타이핑 모션과 자리에서 일어나 걷는 움직임 구현 (v1.24)','2026-12-01'],
    ['t58','지휘실','아이폰 홈 화면 웹앱(PWA) 설정 — 전체 화면·기린 아이콘 (v1.24)','2026-12-01'],
    ['t59','지휘실','핀 12개 초록 점은 그대로 두고 이름표만 옮겨 캐릭터 얼굴 가림 0건 · 이름표 겹침 0건 (v1.25)','2026-12-01'],
    ['t60','상품운영팀','툴디 크리에이터 등록 완료 — 활동명 MONGSTUDIO · IBK기업은행 계좌 등록 확인','2026-12-01'],
    ['t61','콘텐츠제작팀','툴디용 50종 여백 전처리 완료 — PNG 37 + SVG 13 · 규격 검사 50/50 통과','2026-12-01'],
    ['t62','상품운영팀','툴디 1차 30종 심사 제출 완료 (12/1 15:12 · AI 비트맵 23 + 벡터 요소 7 · 무료 등록)','2026-12-01'],
    ['t63','상품운영팀','툴디 1차 심사 결과 확인 · 자리가 나면 2차 20종(31~50번) 업로드',null],
    ['t64','상품운영팀','Gumroad 계정 개설·프로필 세팅 완료 — MONG STUDIO · 스토어 sunbeam150.gumroad.com','2026-12-01'],
    ['t65','콘텐츠제작팀','Gumroad 영문 50종 번들 패키지 제작 — 판매용 ZIP 7종 + 1280×720 커버 7장 + 영문 카탈로그','2026-12-01'],
    ['t66','상품운영팀','Gumroad 7개 상품 초안(Draft) 업로드 완료 — 무료 $0+ 1 · $7.99 5 · 번들 $19.99','2026-12-01'],
    ['t67','경영지원팀','Gumroad 정산(Stripe KYC) 연결·7종 Publish 완료 — 판매 중 (sunbeam150.gumroad.com)','2026-12-01'],
    ['t68','마케팅팀','Gumroad 무료 샘플팩 배포(SNS·Pinterest) — 외부 공개는 소연님 승인 후',null],
    ['t69','상품운영팀','크라우드픽 계정·작가 신청(STEP.3) 완료 — MONG STUDIO · kms***@gmail.com','2026-12-01'],
    ['t70','콘텐츠제작팀','크라우드픽용 순수 벡터 13종 2,500px 투명 PNG 변환 완료 — AI 미사용 · 합계 1.62MB','2026-12-01'],
    ['t71','상품운영팀','크라우드픽 1차 5컷 업로드·심사 제출 완료 (12/1 17:21 · PNG ￦1,000 고정 · 심사 중 5/13)','2026-12-01'],
    ['t72','상품운영팀','크라우드픽 1차 5컷 심사 결과 — 승인 5/5 · 수정요청·승인 불가 0 (12/11) · 카드뉴스 키워드 빼고 재심사한 1컷 포함 · 포트폴리오 5/5 공개','2026-12-11'],
    ['t73','디자인팀','Gumroad 프로필 로고(MONG STUDIO)·800×800 정사각 썸네일 7종 적용 — 7종 모두 판매 중 유지','2026-12-01'],
    ['t74','디자인팀','MONG STUDIO DAY 01 꽃·식물 30종 제작 — 파스텔 보태니컬 Vol.01 · QA PASS 30/30 (12/2 09:00)','2026-12-02'],
    ['t75','상품운영팀','Gumroad "Pastel Botanical 30" 공개(Publish) 완료 — $8.99 판매 중 · ZIP 2개 · sunbeam150.gumroad.com/l/pastel-botanical-30','2026-12-02'],
    ['t76','상품운영팀','미리캔버스·툴디 30종 메타데이터 CSV 준비 — 심사 한도로 업로드 대기',null],
    ['t77','경영지원팀','Adobe Stock 기여자 정산·세금 등록 완료 — PayPal(kms***@gmail.com) Connected · W-8BEN 검증 완료(2029-12-31 만료)','2026-12-02'],
    ['t78','상품운영팀','Adobe Stock 샘플 5종 심사 제출 완료 (12/2 22:16 · 사각 프레임 SVG + 헤드폰·화장품·피오니·수국 PNG · 전부 In review · New 탭 0건)','2026-12-02'],
    ['t79','상품운영팀','Adobe Stock 샘플 5종 심사 결과 확인 — PNG 4건 Quality Issues 미수락 · 벡터 1건 In review (12/4)','2026-12-04'],
    ['t80','디자인팀','MONG STUDIO DAY 02 계절·시즌 30종 제작 — 스위트 발렌타인 Vol.02 · QA PASS 30/30 (12/3 09:00)','2026-12-03'],
    ['t81','품질관리팀','DAY 02 60파일 전수 검수 — 순백·금지색 0px · 중복 0/435쌍 · 026 재작업 후 PASS','2026-12-03'],
    ['t82','상품운영팀','Gumroad DAY 02 「Sweet Valentine 30」 초안 저장 ($8.99 · ZIP 4개 52.9MB · 태그 10개)','2026-12-03'],
    ['t83','상품운영팀','Gumroad DAY 02 「Sweet Valentine 30」 공개(Publish) 완료(12/3 오전) — $8.99 판매 중 · sunbeam150.gumroad.com/l/sweet-valentine-30','2026-12-03'],
    ['t84','상품운영팀','Adobe Stock 벡터 1건(mong_vec_dc08_frame.svg #2266503100) 심사 결과 확인',null],
    ['t85','품질관리팀','Adobe Stock 미수락 PNG 4건 원본 재점검 — 초점 흐림·경계 아티팩트 원인 확인 후 통과 컷만 재선별',null],
    ['t86','경영지원팀','Kling AI 스탠다드 월간 구독(₩14,000) 해지 — 소연님 직접 해지 · 자동 갱신 중지 · 환불 요청 없음','2026-12-04'],
    ['t87','디자인팀','MONG STUDIO DAY 03 꾸미기 요소 30종 제작 — 미드나이트 셀레스철 Vol.03 · 벡터 SVG 30 + PNG 60 · QA PASS 30/30 (12/4 09:00)','2026-12-04'],
    ['t88','콘텐츠제작팀','이미지 생성 크레딧 소진(429) 확인 — 유료 결제 없이 진짜 벡터(SVG) 제작 노선으로 전환 · 이 세트는 AI 미사용','2026-12-04'],
    ['t89','품질관리팀','DAY 03 90파일 전수 검수 — 순백·금지색 0px · 할로 0 · 018·023 재작업 후 PASS','2026-12-04'],
    ['t90','상품운영팀','Gumroad DAY 03 「Midnight Celestial 30」 비공개 초안 저장 ($8.99 · ZIP 5개 29.8MB · 태그 10개 · AI 미사용 표기)','2026-12-04'],
    ['t91','상품운영팀','Gumroad DAY 03 「Midnight Celestial 30」 공개(Publish) 완료(12/4 10:24) — $8.99 판매 중 · sunbeam150.gumroad.com/l/midnight-celestial-30','2026-12-04'],
    ['t92','운영팀','미리캔버스·툴디 DAY 03 크롭 PNG·SVG·메타데이터 CSV 준비 — 심사 슬롯이 열리면 업로드',null],
    ['t93','경영지원팀','이미지 생성 크레딧 충전 여부 결정 — 다음 세트(DAY 04 음식·카페)의 제작 방식이 갈린다',null],
    ['t94','디자인팀','MONG STUDIO DAY 04 음식·카페 30종 제작 — 버터 베이커리 모닝 Vol.04 · 벡터 SVG 30 + PNG 60 · QA PASS 30/30 (12/5 09:00)','2026-12-05'],
    ['t95','품질관리팀','DAY 04 90파일 전수 검수 — 순백·금지색 0px · 크롭 여백 1.14~1.17% · 해시 오탐 3쌍 육안 PASS','2026-12-05'],
    ['t96','상품운영팀','Gumroad DAY 04 「Butter Bakery Morning 30」 비공개 초안 저장 ($8.99 · ZIP 7개 30.9MB · 태그 10개 · 환불 없음 · AI 미사용)','2026-12-05'],
    ['t97','운영팀','미리캔버스·툴디 DAY 04 크롭 PNG·SVG·메타데이터 CSV 준비 — 심사 슬롯이 열리면 업로드',null],
    ['t98','상품운영팀','Gumroad DAY 04 「Butter Bakery Morning 30」 공개(Publish) 완료(12/5 11:20) — $8.99 판매 중 · 스토어프론트 노출 확인 · sunbeam150.gumroad.com/l/butter-bakery-morning-30','2026-12-05'],
    ['t99','디자인팀','MONG STUDIO DAY 05 추상·도형 30종 제작 — 볼드 바우하우스 Vol.05 · 벡터 SVG 30 + PNG 60 · QA PASS 30/30 (12/6 09:00)','2026-12-06'],
    ['t100','품질관리팀','DAY 05 90파일 전수 검수 — 순백·금지색 0px · 여백 1.0~1.17% · 평균해시 오탐 1쌍(020↔030) 육안 PASS','2026-12-06'],
    ['t101','상품운영팀','Gumroad DAY 05 「Bold Bauhaus 30」 비공개 초안 저장 ($8.99 · ZIP 7개 24.2MB · 태그 10개 · Vector Graphics)','2026-12-06'],
    ['t102','운영팀','미리캔버스·툴디 DAY 05 크롭 PNG·SVG·메타데이터 CSV 준비 — 심사 슬롯이 열리면 업로드',null],
    ['t103','상품운영팀','Gumroad DAY 05 「Bold Bauhaus 30」 공개(Publish) 완료(12/6 09:47) — $8.99 판매 중 · 환불 정책 No refunds allowed · sunbeam150.gumroad.com/l/bold-bauhaus-30','2026-12-06'],
    ['t104','상품운영팀','Adobe Stock A 4종(셀레스철 우표·마카롱 3종) 제출 완료 — In review 4건 · 심사 최대 8주','2026-12-06'],
    ['t105','디자인팀','MONG STUDIO DAY 06 업무·교육 30종 제작 — 스터디 데스크 Vol.06 · 벡터 SVG 30 + PNG 60 · QA PASS 30/30 (12/7 09:00)','2026-12-07'],
    ['t106','품질관리팀','DAY 06 90파일 전수 검수 — 순백·금지색 0px · 여백 1.0~1.17% · 해시 오탐 1쌍(001↔002) 육안 PASS','2026-12-07'],
    ['t107','상품운영팀','Gumroad DAY 06 「Study Desk 30」 공개(Publish) 완료(12/7 09:36) — $8.99 판매 중 · 환불 없음 · 스토어프론트 첫 칸 · sunbeam150.gumroad.com/l/study-desk-30','2026-12-07'],
    ['t108','마케팅팀','DAY 06 홍보 공개 — Pinterest 핀(1000×1500, Graphic Design Assets) · Behance 프로젝트(슬라이드 4장·태그 6개)','2026-12-07'],
    ['t109','디자인팀','MONG STUDIO DAY 07 리본·장식 30종 제작 — 파티 팝 리본 Vol.07 · 벡터 SVG 30 + PNG 60 · 리본 매듭 8·포장 7·장식 7·다꾸 8 (12/8 09:00)','2026-12-08'],
    ['t110','품질관리팀','DAY 07 90파일 전수 검수 — 순백·근접흰색·금지색 0px · 여백 1.00%/1.13~1.17% · 해시 근접 1쌍(023↔024) 육안 PASS · 시각 수정 12건','2026-12-08'],
    ['t111','상품운영팀','Gumroad DAY 07 「Party Pop Ribbon 30」 비공개 초안 저장(12/8 09:37) — $8.99 · Design > Graphics · 태그 10개 · No refunds allowed · ZIP 7개(4.83MB) 업로드 · Publish 안 함','2026-12-08'],
    ['t112','운영팀','플랫폼 슬롯 확인 — 미리캔버스 제출 예정 30·심사 대기 0·거부됨 2 → 제출 안 함 / 툴디 심사 대기 30/30 가득 → 업로드 불가','2026-12-08'],
    ['t113','상품운영팀','Gumroad DAY 07 「Party Pop Ribbon 30」 공개(Publish) 완료(12/8 12:05) — $8.99 판매 중 · 환불 없음 · 스토어프론트 첫 칸 · sunbeam150.gumroad.com/l/party-pop-ribbon-30','2026-12-08'],
    ['t114','마케팅팀','DAY 07 Pinterest 핀 공개 — 1000×1500 신규 제작 · Graphic Design Assets 보드 · Gumroad 링크 연결','2026-12-08'],
    ['t115','마케팅팀','DAY 07 Behance 프로젝트 공개(12/8 12:19) — 슬라이드 4장 · 태그 10개 · Gumroad 링크 · 비AI 고지 · behance.net/gallery/259620337','2026-12-08'],
    ['t116','상품운영팀','미리캔버스 1차 20종 심사 결과 확인 — 18건 승인·공개 / 2건 거부(양 얼굴 = 크롭, 핫초코 = 잘림·배경제거)', '2026-12-08'],
    ['t117','디자인팀','미리캔버스 32건 여백 전수 보정 — SVG 11건 아트보드 밀착(여백 1.8~4.6%) · PNG 21건 알파 크롭 · 핫초코 손잡이 안쪽 흰 구멍 103,619px 투명화','2026-12-08'],
    ['t118','상품운영팀','미리캔버스 제출 예정 보정본 교체 업로드 + 기존 30건 삭제 — 메타데이터·AI 표기 유지, 거부 2건 삭제 후 재업로드', '2026-12-08'],
    ['t119','상품운영팀','미리캔버스 20건 심사 제출 완료(12/8 16:41) — 심사 대기 20/20 · 제출 예정 12(꾸미기 SVG 10 + 시계·우산) 다음 슬롯 대기', '2026-12-08'],
    ['t120','상품운영팀','크몽 #884265 승인 완료(12/8) — 「몽 스튜디오 굿노트 다이어리 + 캐릭터 스티커 60종」 판매 시작', '2026-12-08'],
    ['t121','상품운영팀','미리캔버스 제출 예정 12건 — 20건 심사가 끝나 슬롯이 비면 바로 제출(꾸미기 SVG 10 + 시계·우산)',null],
    ['t122','상품운영팀','Adobe Stock A 4종 심사 결과 — 3건 승인·공개(체리 타르트·테라코타 티포트·마카롱 3종) / 1건 미수락(셀레스철 우표 #2269390053 · Similar content in our collection) · 수익 $0.00·다운로드 0','2026-12-09'],
    ['t123','상품운영팀','Adobe Stock B 4종 업로드·메타데이터 완료 — 베이글 #2271862411 · 시나몬롤 #2271864975 · 셀레스철 씰 #2271865268 · 베이커리 배지 #2271865594 (Vectors · 키워드 35~36 · AI 미사용 · 인물·재산 없음)','2026-12-09'],
    ['t124','상품운영팀','Adobe Stock B 4종 심사 제출 완료(12/9 07:47) — In review 4건(베이글·시나몬롤·셀레스철 씰·베이커리 배지) · 심사 최대 8주','2026-12-09'],
    ['t125','상품운영팀','Adobe Stock 미수락 1건(셀레스철 우표) 다음 후보 — 흔한 씰·프레임 대신 구성이 겹친 복합 일러스트로 차별화',null],
    ['t126','디자인팀','MONG STUDIO DAY 08 프레임·테두리 30종 제작 — 아카이브 에디토리얼 Vol.08 · 벡터 SVG 30 + PNG 60 · 사각 8·원형 5·장식 9·실용 8 · 안쪽 전부 투명 (12/9 09:00)','2026-12-09'],
    ['t127','품질관리팀','DAY 08 90파일 전수 검수 — 캔버스 3000 · 모서리 알파 0 · 중앙 40% 알파 0px · 순수 흰색·검정 0px · 여백 1.00%/1.17% · 육안 수정 12건 → PASS 30/30','2026-12-09'],
    ['t128','상품운영팀','Gumroad DAY 08 「Archive Editorial Frames 30」 공개(Publish) 완료(12/9 10:15) — $8.99 판매 중 · 환불 없음 · 스토어프론트 첫 칸 · sunbeam150.gumroad.com/l/archive-editorial-frames-30','2026-12-09'],
    ['t129','운영팀','플랫폼 슬롯 확인 — 미리캔버스 심사 대기 20/20 · 툴디 30/30 → 제출하지 않고 크롭 PNG·SVG·메타데이터 CSV만 준비','2026-12-09'],
    ['t130','마케팅팀','DAY 08 Pinterest 핀 공개 — 1000×1500 신규 제작 · Graphic Design Assets 보드 · Gumroad 링크 연결 · kr.pinterest.com/pin/734649758011937865','2026-12-09'],
    ['t131','마케팅팀','DAY 08 Behance 프로젝트 공개(12/9 10:39) — 슬라이드 5장 · 태그 10개 · 좋아요 0·조회 1 · 비AI 고지 · behance.net/gallery/259673443','2026-12-09'],
    ['t132','상품운영팀','Adobe Stock B 4종 심사 결과 확인(12/10 08:30) — 3건 승인·공개(참깨 베이글 #2271862411 · 시나몬롤 #2271864975 · 셀레스철 씰 #2271865268) / 베이커리 배지 #2271865594는 In review · 미수락 0건 · 포트폴리오 누적 6건 · 수익 $0.00·다운로드 0','2026-12-10'],
    ['t133','상품운영팀','12/9 23:00 Adobe 메일 「수락 3 · 대기 0 · 미수락 1」 확인 — 미수락 1은 B 4종이 아니라 A 4종 셀레스철 우표 #2269390053(Similar content in our collection), B 4종은 미수락 0','2026-12-10'],
    ['t134','디자인팀','MONG STUDIO DAY 09 배경·패턴 30종 제작 — 미스트 & 페탈 Vol.09 · 그라데이션·페이퍼 8 · 체크·스트라이프·격자 7 · 기하 8 · 자연·아트 7 · 풀블리드 + 심리스 25종 (12/10 09:00)','2026-12-10'],
    ['t135','품질관리팀','DAY 09 90파일 전수 검수 — 3000×3000 · 전 픽셀 불투명(알파 255) · 순수 흰색·검정 0px · 심리스 25/25(2×2 이음새가 내부 최대 변화 이하) · SVG 최대 63KB → PASS 30/30','2026-12-10'],
    ['t136','상품운영팀','Gumroad DAY 09 「Mist & Petal Backgrounds 30」 비공개 초안 저장(12/10 09:44) — $8.99 · 환불 없음 · Design > Graphics > Textures & Patterns (2D) · 태그 10개 · 커버 3장 · ZIP 8개 11.1MB · Unpublished','2026-12-10'],
    ['t137','운영팀','DAY 09 플랫폼 슬롯 확인 — 미리캔버스 심사 대기 20/20 · 툴디 30/30 → 제출하지 않고 타일 PNG·SVG·메타데이터 CSV만 준비','2026-12-10'],
    ['t138','디자인팀','DAY 09 미리보기 제작 — preview-grid 2470×3120 · thumbnail 800 · cover 1280×720 · 목업 3종(데스크 플랫레이·SNS 그리드·폰 배경화면)','2026-12-10'],
    ['t139','운영팀','DAY 09 문서·패키지 — ZIP 8개 11.73MB(전체 5.87MB) · Asset_List · License(한/영) · Read_Me · 미리캔버스·툴디 CSV · 파일 인덱스(체크섬 110)','2026-12-10'],
    ['t140','상품운영팀','DAY 09 공개 완료 — 12/10 12:25 $8.99 Publish + Pinterest 핀·Behance 프로젝트 자동 업로드','2026-12-10'],
    ['t141','상품운영팀','Gumroad DAY 09 「Mist & Petal Backgrounds 30」 공개 — 판매 URL sunbeam150.gumroad.com/l/mist-petal-backgrounds-30 · 스토어프론트 첫 칸 · 상품 목록 16건 전부 Published','2026-12-10'],
    ['t142','마케팅팀','Pinterest DAY 09 핀 공개 — Graphic Design Assets 보드 · 1000×1500 신규 제작 · 설명 312자 · 링크 Gumroad','2026-12-10'],
    ['t143','마케팅팀','Behance DAY 09 프로젝트 공개 — 슬라이드 5장 · 태그 10개 · 그래픽·패턴 디자인 · 본문에 Gumroad 링크와 비AI 고지','2026-12-10'],
    ['t144','품질관리팀','DAY 09 반복 타일 2×2 전수 확인 — 022 Fish scale·024 Seigaiha 이음새 보임 → 12/10 재제작·파일 교체로 해결(t146)', '2026-12-10'],
    ['t145','운영팀','DAY 09 기록 — Notion 두 보드 완료 반영 · 기린 비서실 v1.53 배포(DATA_VERSION 56 · SW v153) · notes·일일보고서 갱신','2026-12-10'],
    ['t146','디자인팀','DAY 09 타일 2종 심리스 보정 — 022 Fish scale(R140 · 250×125 하프드롭)·024 Seigaiha(R250 · 500×250 · 5중 링)를 확장 격자로 다시 그려 SVG·3000px PNG·1500px 타일 재생성 · 2×2 이음선 0 · QA 30/30 PASS','2026-12-10'],
    ['t147','상품운영팀','Gumroad DAY 09 ZIP 4개 교체 완료(12/10 12:56) — Square_21-30 · Repeat_21-30 · VectorSVG · ALL · $8.99·환불 없음·Published 유지 · 내려받아 MD5 4/4 일치','2026-12-10'],
    ['t148','운영팀','DAY 09 기록 갱신 — Notion 디자인 작업목록·notes·일일보고서 · 기린 비서실 v1.54 배포(DATA_VERSION 57 · SW v154)','2026-12-10'],
    ['t149','디자인팀','MONG STUDIO DAY 01 (2차) 꽃·식물 30종 제작 — 테라코타 & 에메랄드 프레스드 보태니컬 Vol.10 · 화분 8·꽃 6·잎·허브 6·리스 5·압화 5 · 벡터 SVG 30 + PNG 60 (12/11 09:00)','2026-12-11'],
    ['t150','품질관리팀','DAY 01 (2차) 90파일 전수 검수 — 순백·준백·순흑 0px · 네 모서리 알파 0 · 여백 1.00% · SVG 30/30 · 실루엣 중복 없음 → PASS 30/30','2026-12-11'],
    ['t151','상품운영팀','Gumroad DAY 01 (2차) 「Terracotta & Emerald Botanical 30」 비공개 초안 저장(12/11 09:30) — $8.99 · No refunds allowed · Design > Graphics · 태그 10개 · 커버 4장 · ZIP 8개 10.4MB · Unpublished','2026-12-11'],
    ['t152','운영팀','DAY 01 (2차) 플랫폼 슬롯 확인 — 미리캔버스 심사 대기 20/20 · 툴디 30/30 → 제출하지 않고 크롭 PNG·SVG·메타데이터 CSV만 준비','2026-12-11'],
    ['t153','운영팀','DAY 01 (2차) 문서·패키지 — ZIP 8개 10.86MB · Asset_List · License(한/영) · Read_Me · 미리캔버스·툴디 CSV · 그리드·썸네일·커버·목업 3종','2026-12-11'],
    ['t154','상품운영팀','Gumroad DAY 01 (2차) 「Terracotta & Emerald Botanical 30」 공개(Publish) 완료(12/11 10:09) — $8.99 · 환불 없음 · 판매 페이지·스토어프론트 노출 · 상품 목록 17건 전부 Published','2026-12-11'],
    ['t155','마케팅팀','Pinterest DAY 01 (2차) 핀 게시 — Graphic Design Assets 보드 · 1000×1500 신규 제작 · 설명 321자 · 링크 Gumroad · AI 표시 안 함','2026-12-11'],
    ['t156','마케팅팀','Behance DAY 01 (2차) 프로젝트 공개 — 슬라이드 5장 · 태그 10개 · 그래픽 디자인+일러스트레이션 · 비AI 고지 · Gumroad 링크','2026-12-11'],
    ['t157','디자인팀','홍보 이미지 그림자 결함 수정 — 핀·Behance 슬라이드 5장·표지 재제작 후 재게시 · Pinterest 핀 삭제 후 같은 내용으로 재업로드','2026-12-11'],
    ['t158','운영팀','DAY 01 (2차) 현황판 갱신 — Notion KILIN WORK OS(완료·Pinterest·Behance 3행) · 디자인 작업목록 완료 · 기린 비서실 v1.56 · notes','2026-12-11'],
    ['t159','상품운영팀','크라우드픽 2차 8컷 심사 제출 완료(12/11 17:54) — 리본·배너·별·하트·반짝이·말풍선·원형 프레임·양 얼굴 8컷 · PNG 2,500px · ￦1,000 · 상업적 용도 · 검색어 10개/컷 · 카드뉴스 키워드 제거 · 실측 승인 5 / 심사 중 8','2026-12-11'],
    ['t160','콘텐츠기획팀','DAY 02 (2차) 계절·시즌 기획 — 설빛 한지 · 새해 전통(음력설 2027-02-06 대비) · 1차 발렌타인과 계절 축·팔레트·그림체 분리','2026-12-12'],
    ['t161','디자인팀','설빛 한지 30종 작도 — 복 소품 7 · 새해 꽃나무 6 · 전통 문양 6 · 겨울 소품 5 · 설 상차림 6 · AI 생성 0회 · 비용 0원','2026-12-12'],
    ['t162','품질관리팀','DAY 02 (2차) 90파일 검수 — 순백·준백·순흑 0px · 모서리 알파 0 · 여백 1.00% · SVG 30/30 · 실루엣 중복 0.0527~ → PASS 30/30','2026-12-12'],
    ['t163','상품운영팀','Gumroad DAY 02 (2차) 「Hanji & Celadon — Korean New Year 30」 비공개 초안 저장(12/12 09:33) — $8.99 · No refunds allowed · Design > Graphics · 태그 10개 · ZIP 8개 8.59MB · Unpublished','2026-12-12'],
    ['t164','운영팀','DAY 02 (2차) 패키지·문서 — ZIP 8개 · Asset_List · License(한/영) · Read_Me · 미리캔버스·툴디 CSV · 그리드·썸네일·커버·목업 3종','2026-12-12'],
    ['t165','운영팀','DAY 02 (2차) 현황판 갱신 — Notion KILIN WORK OS(등록 승인) · 디자인 작업목록(진행 중) · 기린 비서실 v1.61 · notes','2026-12-12'],
    ['t166','마케팅팀','Gumroad DAY 02 (2차) 공개 승인 대기 — 승인 후 Publish + Pinterest 핀·Behance 프로젝트 업로드','2026-12-12'],
    ['t167','상품운영팀','Gumroad DAY 02 (2차) 「Hanji & Celadon — Korean New Year 30」 공개(Publish) 완료(12/12 09:46) — $8.99 · 환불 없음 · 판매 페이지·스토어프론트 첫 칸 노출 · 상품 목록 18건 전부 Published','2026-12-12'],
    ['t168','디자인팀','DAY 02 (2차) 홍보 이미지 신규 제작 — Pinterest 핀 1000×1500 + Behance 슬라이드 5장·표지 · 마스크만 블러 처리(회색 얼룩 0) · 6장 확대 검수','2026-12-12'],
    ['t169','마케팅팀','Pinterest DAY 02 (2차) 핀 게시 — Graphic Design Assets 보드 · 설명 233자 · Gumroad 링크 · AI 표시 안 함 · kr.pinterest.com/pin/734649758011991092','2026-12-12'],
    ['t170','마케팅팀','Behance DAY 02 (2차) 프로젝트 공개 — 슬라이드 5장 · 태그 10개 · 그래픽 디자인+일러스트레이션 · 비AI 고지 · 제목 55자·설명 1000자 제한에 맞춰 게시','2026-12-12'],
    ['t171','운영팀','DAY 02 (2차) 현황판 갱신 — Notion KILIN WORK OS(완료·Pinterest·Behance 3행) · 디자인 작업목록 완료 · 기린 비서실 v1.62 · notes','2026-12-12'],
    ['t172','콘텐츠제작팀','AI 노션 템플릿 6호 「이사·자취·독립 준비 올인원 키트」 제작 완료(12/12 10:30) — 표 5개(매물 비교·계약 타임라인·초기 예산·공과금·이사 업체) + 체크리스트 35항목 + 프롬프트 30종 · 가이드 PDF 8p·프롬프트 PDF 23p','2026-12-12'],
    ['t173','콘텐츠제작팀','6호 노션 웹 게시 + 템플릿 복제 허용(12:51) — 제목 「이사·자취·독립 준비 올인원 키트」 · 가아드·프롬프트 PDF와 README에 공개 링크 반영 · ZIP 3.63MB 재생성','2026-12-12'],
    ['t174','상품운영팀','크몽 2건 심사 제출 완료(12/12 13:02) — 6호 단품 #910928 9,000원 + 1~6호 6종 세트 #910938 39,000원 · 둘 다 승인 대기 중(영업일 7일 이내) · 등록 서비스 11/100','2026-12-12'],
    ['t175','운영팀','현황판 갱신 — Notion KILIN WORK OS(6호 심사 대기·1~6호 세트 행 신설) · notes · 기린 비서실 v1.63 · SW v163','2026-12-12'],
    ['t176','디자인팀','인스타 피드 24장 제작 — Vol.06~11 세트당 4장(표지·상품 카드·실사용 목업·전체 라인업 CTA) · 1080×1350 4:5 · 원본 비율 유지','2026-12-12'],
    ['t177','마케팅팀','Instagram @from.mongstudio 밀린 6건 업로드 완료(12/12 13:56) — 4장 캐러셀×6 · 캡션 한/영 해시태그 24개 · 프로필 게시물 11','2026-12-12'],
    ['t178','상품운영팀','DAY 06 Gumroad 링크 정정 — study-desk-teal-coral-30(404) → study-desk-30(200·\$8.99) · 나머지 5건 200 OK 확인','2026-12-12'],
    ['t179','운영팀','현황판 갱신 — Notion KILIN WORK OS(인스타 완료 행)·디자인 작업목록 · notes · 기린 비서실 v1.64 · SW v164','2026-12-12'],
    ['t180','콘텐츠기획팀','DAY 03 (2차) 꾸미기 요소 기획 — 빈티지 스티치 패치(데님·브릭·마리골드) · 1차 셀레스철의 별·씰·와시테이프·라벨 제외로 중복 회피','2026-12-13'],
    ['t181','디자인팀','스티치 패치 30종 작도 — 아웃도어 7 · 가든 6 · 프루트 5 · 스카이 6 · 레트로 6 · AI 생성 0회 · 비용 0원','2026-12-13'],
    ['t182','품질관리팀','DAY 03 (2차) 90파일 검수 — 순백·준백·순흑 0px · 모서리 알파 0 · SVG 30/30 · 외형 유사도 최소 0.0568 → PASS 30/30(수정 8라운드)','2026-12-13'],
    ['t183','상품운영팀','Gumroad DAY 03 (2차) 「Stitch Patch 30 — Vintage Embroidered Patch Stickers」 비공개 초안 저장(12/13 09:36) — $8.99 · No refunds allowed · Design > Graphics · 태그 10 · ZIP 8개(ALL 8.09MB) · Unpublished','2026-12-13'],
    ['t184','운영팀','DAY 03 (2차) 패키지·문서 — ZIP 8개 · Asset_List · License · Read_Me · 미리캔버스·툴디 CSV · 그리드 2080×2550 · 썸네일 800 · 커버 1280×720 · 목업 3종(데님 자켓·캔버스 토트·스티커 시트)','2026-12-13'],
    ['t185','운영팀','DAY 03 (2차) 현황판 갱신 — Notion KILIN WORK OS(등록 승인) · 디자인 작업목록(진행 중) · 기린 비서실 v1.65 · notes','2026-12-13'],
    ['t186','마케팅팀','Gumroad DAY 03 (2차) 공개 승인 → Publish + Pinterest 핀·Behance 프로젝트·Instagram 캐러셀 업로드 완료','2026-12-13'],
    ['t187','상품운영팀','Gumroad DAY 03 (2차) 「Stitch Patch 30」 공개(Publish) 완료(12/13 09:41) — $8.99 · No refunds allowed · 상품 목록 19건 전부 Published(초안 0) · sunbeam150.gumroad.com/l/stitch-patch-denim-marigold-30','2026-12-13'],
    ['t188','디자인팀','DAY 03 (2차) 홍보 이미지 제작 — 핀 1000×1500(+2000×3000) · Behance 슬라이드 5장 · 인스타 4장(1080×1350) · soft_blob 마스크 블러 · Pretendard','2026-12-13'],
    ['t189','마케팅팀','DAY 03 (2차) 홍보 3곳 게시 — Pinterest 핀(09:47) · Behance 프로젝트(09:53 · 슬라이드 5장·태그 10개·비AI 고지) · Instagram @from.mongstudio 캐러셀 4장(09:58 · 게시물 12)','2026-12-13'],
    ['t190','운영팀','DAY 03 (2차) 현황판 갱신 — Notion KILIN WORK OS(완료 + 마케팅 3행)·디자인 작업목록 · notes · 기린 비서실 v1.66 · SW v166','2026-12-13'],
    ['t191','콘텐츠제작팀','AI 노션 템플릿 7호 「5분 컷 ADHD 데일리 플래너」 노션 공개 — 제목에서 초안 표기 제거 · 웹 게시 + 템플릿 복제 허용(검색 인덱싱 OFF) · 공개 주소 5-ADHD-435d39f29490818dbea7fb6cc3925d41','2026-12-13'],
    ['t192','디자인팀','7호 PDF·ZIP 재생성 — 가이드 PDF 8p·프롬프트 PDF 23p에 공개 링크 반영 · MONGSTUDIO_7_ADHD_Planner.zip 3.31MB · 세트 이미지 3장(메인 652×488 ₩44,000 · 상세 1300×2238·1300×700) · 카피 listing-copy-set7.md','2026-12-13'],
    ['t193','상품운영팀','크몽 2건 심사 제출 완료(12/13 13:00) — 7호 단품 #913194 9,000원 + 1~7호 7종 세트 #913207 44,000원 · 둘 다 승인 대기 중(영업일 7일 이내) · 등록 서비스 13/100','2026-12-13'],
    ['t194','운영팀','현황판 갱신 — Notion KILIN WORK OS(7호 심사 대기·1~7호 세트 행 신설)·notes · 기린 비서실 v1.67 · SW v168','2026-12-13'],
    ['t195','콘텐츠기획팀','DAY 04 (2차) 음식·카페 기획 — 말차 & 유자 티하우스(Vol.13) · 1차 베이커리와 모티프 분리(빵→다완·유자차·모찌·노렌) · 종이 컷아웃 그림체 신규 도입','2026-12-14'],
    ['t196','디자인팀','티하우스 30종 작도 — 티&다도 6 · 디저트 6 · 카페 음료 6 · 유자·재료 6 · 카페 소품 6 · AI 생성 0회 · 비용 0원','2026-12-14'],
    ['t197','품질관리팀','DAY 04 (2차) 90파일 검수 — 순백·순흑 0px · 모서리 알파 0 · 크롭 여백 확보 · SVG 30/30 · 등장 유사도 최소 0.0625·실루엣 0.0556 → PASS 30/30(수정 8라운드)','2026-12-14'],
    ['t198','상품운영팀','Gumroad DAY 04 (2차) 「Matcha & Yuzu Tea House 30」 비공개 초안 저장(12/14 09:36) + 029 컵 캐리어 결함 수정 후 ZIP 4개 교체(09:52) — $8.99 · No refunds allowed · Design > Graphics · 태그 10 · 파일 8개(ALL 7.3MB) · Unpublished','2026-12-14'],
    ['t199','운영팀','DAY 04 (2차) 패키지·문서·현황판 — ZIP 8개 · Asset_List · License · Read_Me · CSV · 그리드 2080×2560 · 썸네일·커버·목업 3종 · Notion 두 보드 · 기린 비서실 v1.68 · SW v168','2026-12-14'],
    ['t200','콘텐츠제작팀','AI 노션 템플릿 8호 「여행 일정·예산·짐싸기 올인원 플래너」 노션 공개 — 웹 게시 + 템플릿 복제 허용(검색 인덱싱 OFF) · 공개 주소 436d39f2949081a2a1e7c5a72eb63df2','2026-12-14'],
    ['t201','디자인팀','8호 PDF·ZIP 재생성 + 8종 세트 패키지 — 가이드 8p·프롬프트 23p에 공개 링크 반영 · MONGSTUDIO_8_Travel_Planner.zip 3.50MB · MONGSTUDIO_SET_8_AllInOne.zip 23.76MB(PDF 16종) · 세트 이미지 3장(메인 652×488 ₩51,000 · 상세 1300×2714·1300×700) · 카피 listing-copy-set8.md','2026-12-14'],
    ['t202','상품운영팀','크몽 2건 심사 제출 완료(12/14 11:35) — 8호 단품 #916507 9,000원 + 1~8호 8종 세트 #916550 51,000원 · 둘 다 승인 대기 중(영업일 7일 이내) · 등록 서비스 15/100','2026-12-14'],
    ['t203','운영팀','현황판 갱신 — Notion KILIN WORK OS(8호 심사 대기·1~8호 세트 행 신설)·notes · 기린 비서실 v1.69 · SW v169','2026-12-14'],
    ['t204','상품운영팀','Adobe Stock 신규 벡터 5종 심사 제출 — In review 5건(1차 3건 · 2차 모카포트·꿀단지) · 누적 승인 6건·미수락 7건','2026-12-14'],
    ['t205','상품운영팀','Gumroad DAY 04 (2차) 「Matcha & Yuzu Tea House 30」 공개(Publish) 완료(12/15 06:45) — $8.99 · No refunds allowed · Includes 8 files 14.7MB · 상품 목록 20건 전부 Published(초안 0) · sunbeam150.gumroad.com/l/matcha-yuzu-tea-house-30','2026-12-15'],
    ['t206','디자인팀','Vol.13 홍보 이미지 신규 제작 — Pinterest 핀 1000×1500(+2000×3000) · Behance 슬라이드 5장+표지 808×632 · Instagram 4장 1080×1350 · build_day13_promo.py·build_insta_13.py · 목업 3종 확대 검수(회색 얼룩·실명 없음)','2026-12-15'],
    ['t207','마케팅팀','Pinterest 핀 게시 — Graphic Design Assets 보드(핀 9) · kr.pinterest.com/pin/734649758012040644/ · 제목 "Matcha & Yuzu Tea House Clip Art 30 — Cafe Illustrations (SVG + PNG)" · 설명 320자 + Gumroad 링크 · AI 표시 안 함','2026-12-15'],
    ['t208','마케팅팀','Behance 프로젝트 공개 — gallery/259969069 · MONG STUDIO 표기 유지(실명 없음) · 슬라이드 5장(표지·30종 그리드·목업·시그니처 8종·구성) · 태그 10개 · 그래픽 디자인+일러스트레이션 · 본문 988자(비AI 고지·판매 URL)','2026-12-15'],
    ['t209','마케팅팀','Instagram @from.mongstudio 캐러셀 게시 — instagram.com/p/Dg8fxGXEtjF/ · 4장 1080×1350(표지 콜라주→상품 커버→메뉴 카드 목업→13세트 라인업 CTA) · 캡션에 $8.99·프로필 링크 + 한/영 해시태그 24개 · 프로필 게시물 13','2026-12-15'],
    ['t210','운영팀','현황판 갱신 — Notion KILIN WORK OS(완료·판매 중 + Pinterest·Behance·Instagram 3행 신설)·디자인 작업목록 완료 · notes · 기린 비서실 v1.70 · SW v170','2026-12-15'],
    ['t211','콘텐츠기획팀','DAY 05 (2차) 추상·도형 기획 — 미드센추리 웜 오가닉 지오메트릭(Vol.14) · 1차 볼드 바우하우스와 팔레트·그림체 분리(원색·굵은 선 → 웜톤·외곽선 0)','2026-12-15'],
    ['t212','디자인팀','Vol.14 30종 제작 — 아치&원 6 · 유기형 6 · 스타버스트&모빌 6 · 타일&체크 6 · 부메랑&리본 6 · 외곽선 0 플랫 면 + 스크린프린트 2~3톤','2026-12-15'],
    ['t213','제작팀','90파일 납품 — SVG 30 + 3000×3000 PNG 30 + 크롭 PNG 30 · ZIP 8개(ALL 2.83MB) · 그리드 2080×2560 · 썸네일 800 · 커버 1280×720 · 목업 3종(포스터 월 · 플래너 · 스티커 시트)','2026-12-15'],
    ['t214','품질관리팀','DAY 05 (2차) 90파일 검수 — 순백·순흑 0px · 모서리 알파 0 · 크롭 여백 최소 1.2% · 외형 유사도 최소 0.0935(012↔030) → PASS 30/30(010 겹침 수정 1라운드)','2026-12-15'],
    ['t215','상품운영팀','Gumroad DAY 05 (2차) 「Mid-Century Warm Geometry 30」 비공개 초안 저장(12/15) — $8.99 · No refunds allowed · Design > Graphics · 태그 10개 · ZIP 8개 · gumroad.com/products/fpnlrl/edit','2026-12-15'],
    ['t216','운영팀','현황판 갱신 — Notion KILIN WORK OS(등록 승인)·디자인 작업목록(진행 중) · notes · 기린 비서실 v1.71 · SW v171','2026-12-15'],
    ['t217','콘텐츠기획팀','DAY 05 (2차) 홍보 카피 — Pinterest 제목·설명 320자 · Behance 본문(비AI 고지·판매 URL·1,000자 이내) · Instagram 캡션 한글 + 해시태그 24개','2026-12-15'],
    ['t218','디자인팀','DAY 05 (2차) 홍보 이미지 신규 제작 — 핀 1000×1500(+2000×3000) · Behance 슬라이드 5장+표지 808×632 · 인스타 캐러셀 4장 1080×1350 · build_day14_promo.py·build_insta_14.py','2026-12-15'],
    ['t219','상품운영팀','Gumroad DAY 05 (2차) 「Mid-Century Warm Geometry 30」 $8.99 공개(Publish) 완료(12/15 10:52) — No refunds allowed · Includes 8 files · 상품 목록 21건 전부 Published(초안 0) · sunbeam150.gumroad.com/l/mid-century-warm-geometry-30','2026-12-15'],
    ['t220','마케팅팀','DAY 05 (2차) 홍보 3곳 게시 — Pinterest 734649758012043262 · Behance 259975151 · Instagram /p/Dg87FwdDpK- · 승인 없이 자동 게시한 첫 회차(프로필 게시물 14)','2026-12-15'],
    ['t221','품질관리팀','홍보 이미지 검수 — 회색 얼룩 0 · 실명 노출 0 · 목업 3종 확대 확인 · 한글 Pretendard 깨짐 0 · 인스타 4장 순서·캡션 확인','2026-12-15'],
    ['t222','운영팀','현황판 갱신 — Notion KILIN WORK OS(완료·판매 중 + Pinterest·Behance·Instagram 3행 신설)·디자인 작업목록 완료 · notes · 기린 비서실 v1.72 · SW v172','2026-12-15'],
 ['t223','콘텐츠제작팀','AI 노션 템플릿 9호 「결혼 준비 올인원 웨딩 플래너」 노션 공개 — 웹 게시 + 템플릿 복제 허용(검색 인덱싱 OFF) · 상단 ☆ 해제 · 공개 주소 437d39f2949081e3bd92c43ca2b80ff2','2026-12-15'],
 ['t224','디자인팀','9호 PDF·ZIP 재생성 + 9종 세트 패키지 — 가이드 8p·프롬프트 23p에 공개 링크 반영 · MONGSTUDIO_9_Wedding_Planner.zip 0.42MB · MONGSTUDIO_SET_9_AllInOne.zip 4.85MB(PDF 18종·A4 280p) · 세트 이미지 3장(메인 652×488 ₩57,000 · 상세 1300×2387·1300×700) · 카피 listing-copy-set9.md','2026-12-15'],
 ['t225','디자인팀','PDF 폰트 재임베딩 — @font-face → 시스템 폰트(fontconfig 별칭) 전환으로 글리프별 Type3 제거 · 18종 합계 48MB→11MB · 1·2호 표지 가격 9,900→9,000원 · 5호 가이드 원본 유지(쪽수 8p)','2026-12-15'],
 ['t226','상품운영팀','크몽 2건 심사 제출 완료(12/15 11:48) — 9호 단품 #921724 9,000원 + 1~9호 9종 세트 #921782 57,000원 · 둘 다 승인 대기 중(영업일 7일 이내) · 등록 서비스 17/100','2026-12-15'],
 ['t227','운영팀','현황판 갱신 — Notion KILIN WORK OS(9호 심사 대기·1~9호 세트 행 신설)·notes · 기린 비서실 v1.73 · SW v173','2026-12-15'],
 ['t228','콘텐츠기획팀','DAY 06 (2차) 업무·교육 기획 — 아이소메트릭 오피스 & 스터디(Vol.15) · 1차 스터디 데스크(정면·잉크 외곽선·틸/코랄)와 시점·그림체·팔레트 전면 분리','2026-12-16'],
 ['t229','디자인팀','Vol.15 30종 작도 — 아이소메트릭 엔진(iso.py) 신규 구축 · 데스크6·수납6·문구6·교육6·소품6 · 외곽선 0 · 위/좌/우 3면 플랫 셰이딩 · AI 생성 0회 · 비용 0원','2026-12-16'],
 ['t230','제작팀','90파일 납품 — SVG 30 + 3000×3000 PNG 30 + 크롭 PNG 30 · ZIP 8개(ALL 6.45MB) · 그리드 2080×2568 · 썸네일 800 · 커버 1280×720 · 목업 3종(데스크 신·플래너·아이콘 시트)','2026-12-16'],
 ['t231','품질관리팀','DAY 06 (2차) 90파일 검수 — 순백·순흑 0px · 모서리 알파 0 · SVG 30/30 · 외형 유사도 최소 0.0576(012↔026)·실루엣 0.0201(006↔020) → PASS 30/30(시각 검수 12회차)','2026-12-16'],
 ['t232','상품운영팀','Gumroad DAY 06 (2차) 「Isometric Office & Study 30」 $8.99 공개(Publish) 완료 — No refunds allowed · Design > Graphics · 태그 10 · Includes 8 files 12.9MB · 상품 목록 22건 전부 Published(초안 0) · sunbeam150.gumroad.com/l/isometric-office-study-30','2026-12-16'],
 ['t233','마케팅팀','DAY 06 (2차) 홍보 3곳 게시 — Pinterest 734649758012060543 · Behance 260029841 · Instagram /p/Dg_W8mikm8B/ · 승인 없이 자동 게시(프로필 게시물 15)','2026-12-16'],
 ['t234','운영팀','현황판 갱신 — Notion KILIN WORK OS(완료·판매 중 + Pinterest·Behance·Instagram 3행 신설)·디자인 작업목록 완료 · notes · 기린 비서실 v1.74 · SW v174','2026-12-16'],
 ['t235','콘텐츠제작팀','AI 노션 템플릿 10호 「반려동물 케어·병원비·보험 올인원 노트」 제작 — 표 6개(기본정보·접종구충 D-day·병원투약·체중증상·병원비펫보험·펫시터 인수인계)+루틴표+체크박스 34항목+프롬프트 30종(5분야×6종)','2026-12-16'],
 ['t236','콘텐츠제작팀','10호 노션 공개 — 웹 게시 + 템플릿 복제 허용(검색 인덱싱 OFF) · 전체 너비 ON · 상단 ☆ 해제 · 공개 주소 438d39f294908114bf0cf00af291f0c6','2026-12-16'],
 ['t237','디자인팀','10호 PDF·ZIP — 가이드 8p 0.17MB(쪽 넘침 1회 조정) · 프롬프트 23p 0.31MB · MONGSTUDIO_10_Pet_Care_Kit.zip 0.44MB · 세트 ZIP 5.29MB(PDF 20종·A4 약 310p, 25MB 이내) · 이미지 6장(단품·세트 메인 652×488 ₩9,000/₩63,000, 상세 1300×1940·1300×2402·1300×700)','2026-12-16'],
 ['t238','상품운영팀','크몽 2건 심사 제출 완료(12/16 10:59) — 10호 단품 #928569 9,000원 + 1~10호 10종 세트 #928623 63,000원 · 승인 대기 중(영업일 7일 이내) · 등록 19/100·승인 전 18·판매중 1·비승인 0(1~9호 변동 없음)','2026-12-16'],
 ['t239','운영팀','현황판 갱신 — Notion KILIN WORK OS(10호·1~10호 세트 2행 심사 대기) · notes(11호 다음 순번) · 기린 비서실 v1.75 · SW v175','2026-12-16'],
 ['t240','상품운영팀','크몽 6건 승인 완료(12/16 12:33~12:45) — 3호 #904936·1~3호 세트 #904949·4호 #905463·1호 #903708·2종 세트 #903759·2호 #903749 → 판매 중 전환 · 등록 19/100(승인 전 12·판매중 7)','2026-12-16'],
 ['t241','상품운영팀','크몽 1·2호 단품 전달 ZIP 교체(12/16 16:23) — 12/9 제출분은 옛 PDF(₩9,900 표지·ﬂ 합자 깨짐)라 9,000원 수정본으로 재생성(443KB·414KB, README 동봉) 후 수정 제출 · 수정 심사 대기(영업일 7일)·판매 유지 · 구버전은 _old_price9900/ 백업','2026-12-16'],
 ['t242','운영팀','현황판 갱신 — Notion KILIN WORK OS(승인 6건 등록 승인·완료일 12/16·ZIP 교체 비고) · scheduled notes(승인 6건·ZIP 교체·my-gigs 교훈) · 기린 비서실 v1.76 · SW v176','2026-12-16'],
 ['t243','운영팀','기린 비서실 v1.77 — t227 행 끝 쉼표 누락으로 DEFAULT_TASKS에 구멍이 생겨 작업실·회의실·현황 목록이 렌더되지 않던 문제 수정 · DATA_VERSION 80 · SW v177','2026-12-16']
  ].map(function(r){
    return { id: r[0], part: r[1], text: r[2], done: !!r[3], completedAt: r[3] || null };
  });
  /* 이전 기본 목록(t1~t18)이 저장돼 있으면 새 기본 목록으로 한 번만 갱신하고,
     소연님이 직접 추가한 작업은 그대로 살려 둔다. */
  (function migrate(){
    if(get(K + 'dataVersion', 1) >= DATA_VERSION){ return; }
    var OLD_DEFAULT_IDS = { t1: 1, t2: 1, t3: 1, t4: 1, t5: 1, t6: 1, t7: 1, t8: 1, t9: 1, t10: 1, t11: 1, t12: 1, t13: 1, t14: 1, t15: 1, t16: 1, t17: 1, t18: 1, t19: 1, t20: 1, t21: 1, t22: 1, t23: 1, t24: 1, t25: 1, t26: 1, t27: 1, t28: 1, t29: 1, t30: 1, t31: 1, t32: 1, t33: 1, t34: 1, t35: 1, t36: 1, t37: 1, t38: 1, t39: 1, t40: 1, t41: 1, t42: 1, t43: 1, t44: 1, t45: 1, t46: 1, t47: 1, t48: 1, t49: 1, t50: 1, t51: 1, t52: 1, t53: 1, t54: 1, t55: 1, t56: 1, t57: 1, t58: 1, t59: 1, t60: 1, t61: 1, t62: 1, t63: 1, t64: 1, t65: 1, t66: 1, t67: 1, t68: 1, t69: 1, t70: 1, t71: 1, t72: 1, t73: 1, t74: 1, t75: 1, t76: 1, t77: 1, t78: 1, t79: 1, t80: 1, t81: 1, t82: 1, t83: 1, t84: 1, t85: 1, t86: 1, t87: 1, t88: 1, t89: 1, t90: 1, t91: 1, t92: 1, t93: 1, t94: 1, t95: 1, t96: 1, t97: 1, t98: 1, t99: 1, t100: 1, t101: 1, t102: 1, t103: 1, t104: 1, t105: 1, t106: 1, t107: 1, t108: 1, t109: 1, t110: 1, t111: 1, t112: 1, t114: 1, t115: 1, t116: 1, t117: 1, t118: 1, t119: 1, t120: 1, t121: 1, t122: 1, t123: 1, t124: 1, t125: 1, t126: 1, t127: 1, t128: 1, t129: 1, t130: 1, t131: 1 };
    var saved = get(K + 'tasks', null);
    var custom = Array.isArray(saved) ? saved.filter(function(t){ return !OLD_DEFAULT_IDS[t.id]; }) : [];
    /* 개편으로 사라진 파트 이름은 새 팀 이름으로 옮겨, 직접 추가한 작업이 필터에서 사라지지 않게 한다. */
    var PART_RENAME = { '쇼핑·쿠팡': '운영팀', '포인트·리뷰': '운영팀', '다이소몰': '운영팀', '일정·메일': '운영팀', '기획팀': '콘텐츠기획팀' };
    custom.forEach(function(t){ if(PART_RENAME[t.part]){ t.part = PART_RENAME[t.part]; } });
    /* 완료 표시만 있고 완료일이 없는 직접 추가 작업은 오늘 완료로 채워 7일 규칙에 포함한다. */
    custom.forEach(function(t){ if(t.done && !t.completedAt){ t.completedAt = localDateStr(); } });
    /* 기본 목록과 같은 id가 남아 있으면 한 번만 보이도록 중복을 걸러 낸다. */
    var defIds = {};
    DEFAULT_TASKS.forEach(function(t){ defIds[t.id] = 1; });
    custom = custom.filter(function(t){ return !defIds[t.id]; });
    set(K + 'tasks', DEFAULT_TASKS.concat(custom));
    /* v1.24에서 모션 토글이 '캐릭터 움직임'까지 담당하게 되어, 처음 v1.24를 열 때는 켜진 상태로 보여 준다. */
    if(get(K + 'dataVersion', 1) < 25){ set(K + 'motion', true); }
    set(K + 'dataVersion', DATA_VERSION);
    /* 브리핑 안건 체크는 지우지 않는다. 소연님이 오늘 체크해 둔 항목을 잃지 않고
       다음 날 자동으로 숨겨지도록, 회의실 로드 시점에 날짜 형식으로만 옮긴다. */
  })();

  /* ── 토스트 ───────────────────────────────────────────── */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 1900);
  }

  /* ── 기린 권한 3단계 ──────────────────────────────────── */
  /* 이 페이지는 정적 GitHub Pages라 실제 권한(memory/AUTONOMY.md)을 직접 바꿀 수 없다.
     버튼은 화면 선택만 바꾸고, 변경 요청 문구를 복사해 피클 채팅으로 보내게 한다. */
  var APPLIED_LEVEL = 2; /* 페이지 제작 시점의 실제 적용 단계 */
  var AUTONOMY = [
    { lv: 1, no: '1', name: '매번 허락 받기', desc: '부탁한 일만 진행, 작업 전마다 확인' },
    { lv: 2, no: '2', name: '되돌리기 힘든 일만 허락 받기', desc: '조회·정리는 알아서, 결제·외부 연락·삭제만 확인' },
    { lv: 3, no: '3', name: '필요할 때만 허락 받기', desc: '일상 처리는 알아서, 꼭 필요한 결정만 확인' }
  ];
  var savedLevel = parseInt(get(K + 'autonomy', APPLIED_LEVEL), 10);
  var autonomyLevel = (savedLevel >= 1 && savedLevel <= 3) ? savedLevel : APPLIED_LEVEL;

  function autonomyOf(lv){
    for(var i = 0; i < AUTONOMY.length; i++){ if(AUTONOMY[i].lv === lv){ return AUTONOMY[i]; } }
    return AUTONOMY[APPLIED_LEVEL - 1];
  }

  function autonomyHtml(inDetail){
    var steps = AUTONOMY.map(function(s){
      return '<button class="auth-step" type="button" role="radio" aria-checked="false" data-autonomy-level="' + s.lv + '">'
        + '<span class="as-num" aria-hidden="true">' + s.no + '</span>'
        + '<span class="as-body">'
        +   '<span class="as-title"><b>' + s.name + '</b>'
        +     (s.lv === APPLIED_LEVEL ? '<em class="as-now">현재 적용 중</em>' : '')
        +   '</span>'
        +   '<span class="as-desc">' + s.desc + '</span>'
        + '</span>'
        + '<span class="as-chk" aria-hidden="true">' + CHECK + '</span>'
        + '</button>';
    }).join('');
    var head = inDetail
      ? '<div class="autonomy-head"><b>기린 권한 설정</b><span>3단계</span></div>'
      : '<div class="section-title"><h2>기린 권한 설정</h2><span class="count">3단계</span></div>';
    return '<div class="autonomy' + (inDetail ? ' in-detail' : '') + '" data-autonomy>'
      + head
      + '<div class="auth-steps" role="radiogroup" aria-label="기린 권한 단계">' + steps + '</div>'
      + '<p class="auth-note">정적 웹 페이지라 버튼을 누르면 변경 요청 문구가 복사돼요. 피클 채팅에 붙여넣어 보내시면 바로 반영돼요.</p>'
      + '<div class="auth-fallback" data-autonomy-fallback hidden>'
      +   '<p>자동 복사가 막혀 있어요. 아래 문구를 길게 눌러 복사한 뒤 피클 채팅에 붙여넣어 주세요.</p>'
      +   '<input type="text" readonly data-autonomy-input aria-label="권한 변경 요청 문구">'
      + '</div>'
      + '</div>';
  }

  function paintAutonomy(){
    Array.prototype.slice.call(document.querySelectorAll('[data-autonomy]')).forEach(function(sec){
      Array.prototype.slice.call(sec.querySelectorAll('[data-autonomy-level]')).forEach(function(b){
        var on = parseInt(b.getAttribute('data-autonomy-level'), 10) === autonomyLevel;
        b.classList.toggle('on', on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
      });
    });
    if(detailEl && detailEl.querySelector('[data-autonomy]')){
      var dStatus = detailEl.querySelector('.d-status');
      if(dStatus){
        dStatus.innerHTML = '<span class="dot tone-blue"></span>권한 설정 · ' + autonomyOf(autonomyLevel).name;
      }
    }
  }

  function legacyCopy(text){
    try{
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    }catch(e){ return false; }
  }

  function showCopyFallback(sec, text){
    if(!sec){ return; }
    var box = sec.querySelector('[data-autonomy-fallback]');
    var input = sec.querySelector('[data-autonomy-input]');
    if(!box || !input){ return; }
    input.value = text;
    box.hidden = false;
    try{ input.focus(); input.select(); }catch(e){}
  }

  function requestCopy(sec, name){
    var text = "권한을 '" + name + "'로 바꿔 줘";
    function done(){
      if(sec){
        var box = sec.querySelector('[data-autonomy-fallback]');
        if(box){ box.hidden = true; }
      }
      toast('문구가 복사됐어요! 피클 채팅에 붙여넣기 해서 보내 주세요.');
    }
    function failed(){
      showCopyFallback(sec, text);
      toast('자동 복사가 안 돼서 문구를 아래에 준비했어요.');
    }
    try{
      if(window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done, function(){ legacyCopy(text) ? done() : failed(); });
        return;
      }
    }catch(e){}
    legacyCopy(text) ? done() : failed();
  }

  document.addEventListener('click', function(e){
    var t = e.target;
    if(!t || !t.closest){ return; }
    var btn = t.closest('[data-autonomy-level]');
    if(btn){
      var lv = parseInt(btn.getAttribute('data-autonomy-level'), 10);
      if(lv < 1 || lv > 3){ return; }
      autonomyLevel = lv;
      set(K + 'autonomy', lv);
      paintAutonomy();
      requestCopy(btn.closest('[data-autonomy]'), autonomyOf(lv).name);
      return;
    }
    var inp = t.closest('[data-autonomy-input]');
    if(inp){ try{ inp.focus(); inp.select(); }catch(err){} }
  });

  /* ── 탭 ───────────────────────────────────────────────── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  function setTab(id){
    tabs.forEach(function(t){
      var on = t.dataset.tab === id;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function(p){ p.classList.toggle('active', p.id === 'panel-' + id); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  tabs.forEach(function(t, i){
    t.addEventListener('click', function(){ setTab(t.dataset.tab); });
    t.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){
        e.preventDefault();
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus(); setTab(next.dataset.tab);
      }
    });
  });

  /* ── 오피스: 공간 데이터 ──────────────────────────────── */
  var SPACES = {
    meeting: {
      name: '대회의실', sub: '회의실 · 업무 브리핑',
      tone: 'green', status: '상시 사용 중', statusTone: 'green',
      role: '아홉 팀의 진행 상황을 모아, 소연님이 결정할 안건만 브리핑으로 정리하는 공간이에요.',
      recent: [
        'DAY 06 (2차) 아이소메트릭 오피스 & 스터디 30종 공개·홍보 4곳 완료(12/16) — 판매 22종 · 초안 0 · 특이사항 없음',
        '미리캔버스 심사 대기 0 · 제출 예정 12 — 슬롯이 열려 다음 회차에 12건 제출 가능 · 툴디 확인 필요'
      ],
      action: { tab: 'meeting', label: '회의실 탭 열기' }
    },
    command: {
      name: '지휘실', sub: '기린 · 총괄 비서',
      tone: 'blue', status: '권한 설정 · 되돌리기 힘든 일만 허락 받기', statusTone: 'blue',
      role: '아홉 팀을 총괄하고, 소연님 확인이 필요한 일만 모아 보고하는 자리예요.',
      recent: [
        '크몽 AI 노션 템플릿 6건 승인 완료(12/16 12:33~12:45) — 1호 #903708·2호 #903749·2종 세트 #903759·3호 #904936·3종 세트 #904949·4호 #905463 → 판매 중 (등록 19/100 · 판매 중 7)',
        '1·2호 단품 전달 ZIP을 9,000원 표지 수정본으로 교체 제출(12/16 16:23) — 수정 심사 대기(영업일 7일) · 카드는 계속 판매 중',
        'DAY 06 (2차) 아이소메트릭 오피스 & 스터디 30종 Gumroad $8.99 공개 완료(12/16) — 판매 22종 · 초안 0 · Pinterest·Behance·Instagram 게시(프로필 15)',
        '승인 방식 변경(소연님 12/15 지시) — Gumroad·Pinterest·Behance·Instagram은 승인 없이 자동 게시, 미승인·특이사항만 보고',
        'DAY 05 (2차) 미드센추리 웜 지오메트릭 30종 Gumroad $8.99 공개 완료(12/15 10:52) — 판매 21종 · 초안 0 · Pinterest·Behance·Instagram 게시(프로필 14)',
        'AI 노션 템플릿 10호 「반려동물 케어·병원비·보험 올인원 노트」 노션 공개 · 크몽 단품 #928569 9,000원 + 1~10호 10종 세트 #928623 63,000원 심사 제출(12/16 10:59) · 승인 대기 중',
 'AI 노션 템플릿 9호 「결혼 준비 올인원 웨딩 플래너」 노션 공개 · 크몽 단품 #921724 9,000원 + 1~9호 9종 세트 #921782 57,000원 심사 제출(12/15 11:48) · 승인 대기 중',
        'AI 노션 템플릿 8호 「여행 일정·예산·짐싸기 올인원 플래너」 노션 공개 · 크몽 단품 #916507 9,000원 + 1~8호 8종 세트 #916550 51,000원 심사 제출(12/14 11:35) · 승인 대기 중',
        'AI 노션 템플릿 7호 「5분 컷 ADHD 데일리 플래너」 노션 공개 · 크몽 단품 #913194 9,000원 + 1~7호 7종 세트 #913207 44,000원 심사 제출(12/13 13:00) · 승인 대기 중',
        'DAY 03 (2차) 빈티지 스티치 패치 30종 공개 완료(12/13 09:41) — \$8.99 · 판매 19종 · Pinterest·Behance·Instagram 게시',
        'Instagram @from.mongstudio 밀린 6건(Vol.06~11) 게시 완료 — 4:5 캐러셀 24장 · 프로필 게시물 11 · 다음 실행부터 매일 자동 게시',
        'AI 노션 템플릿 6호 「이사·자취·독립 준비 올인원 키트」 노션 공개 · 크몽 단품 #910928 9,000원 + 1~6호 세트 #910938 39,000원 심사 제출(12/12 13:02) · 승인 대기 중',
        'DAY 01 (2차) 테라코타 & 에메랄드 30종 Gumroad \$8.99 공개 완료 · 판매 중',
        'DAY 02 (2차) 설빛 한지 30종 Gumroad \$8.99 공개 완료(09:46) · 판매 18종 · Pinterest·Behance 게시',
      ],
      action: { tab: 'status', label: '가동 현황 보기' }
    },
    ops: {
      name: '운영팀', sub: '쇼핑·쿠팡 · 포인트·리뷰 · 일정·메일',
      tone: 'green', status: '쿠팡 23건 · 다이소몰 72건 리뷰 완료 · 다이소몰 770P', statusTone: 'green',
      role: '주문·배송과 리뷰·포인트, 캘린더·메일까지 매일의 운영을 맡아요.',
      recent: [
        '다이소몰 리뷰 72건 · 포인트 770P 적립 확인',
        'Gmail 6,888통 · 네이버 메일 4,831통 정리 완료'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    plan: {
      name: '콘텐츠기획팀', sub: '세계관 · 소재 · 상품 기획',
      tone: 'blue', status: '인스타툰 보류 · 다음 상품 기획 중', statusTone: 'gray',
      role: '캐릭터 세계관과 콘텐츠 소재, 다음 상품 기획을 맡아요.',
      recent: [
        '인스타툰 5편은 EP.01 v2 확인 후 보류 · 파일 보관',
        '다음 상품 기획안 정리 중'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    design: {
      name: '디자인팀', sub: '캐릭터 · 시안 · 컬러 · 가이드',
      tone: 'green', status: 'DAY 05 (2차) 홍보 이미지 11장 제작 · 4곳 게시 완료', statusTone: 'green',
      role: '캐릭터 디자인과 상품 시안, 컬러·디자인 가이드를 맡아요.',
      recent: [
        'DAY 05 (2차) 홍보 이미지 신규 제작 — 핀 1000×1500(+2000×3000) · Behance 슬라이드 5장+표지 · 인스타 캐러셀 4장 1080×1350',
        'DAY 05 (2차) 미드센추리 웜 지오메트릭 30종 제작 완료 — 아치·블롭·스타·체커·부메랑 5군 · 외곽선 0 플랫 면 · 90파일'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    mgmt: {
      name: '경영기획팀', sub: '사업계획 · 목표 · 일정',
      tone: 'blue', status: '12월 목표·일정 초안 정리 중', statusTone: 'blue',
      role: '사업계획과 목표, 일정을 정리해 지휘실에 올려요.',
      recent: [
        '미리캔버스 20건 심사 제출(12/8) — 18건 승인 · 거부 2건 보정 재제출',
        '크몽 #884265 승인 완료(12/8) — 판매 로드맵 점검'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    produce: {
      name: '콘텐츠제작팀', sub: '드로잉 · 채색 · 파일 제작',
      tone: 'green', status: '크라우드픽 2차 8컷 심사 중(12/11) · 1차 5컷 승인', statusTone: 'amber',
      role: '드로잉과 채색, 배경 제거, 납품 파일 제작을 맡아요.',
      recent: [
        'AI 노션 템플릿 8호 「여행 일정·예산·짐싸기 올인원 플래너」 공개 + 1~8호 8종 세트(복제 링크 8개·PDF 16종) 제작 완료(12/14)',
        'AI 노션 템플릿 7호 「5분 컷 ADHD 데일리 플래너」 공개 + 1~7호 7종 세트(복제 링크 7개·PDF 14종) 제작 완료(12/13)',
        '크라우드픽 2차 8컷 심사 제출(12/11) — PNG 2,500px · ￦1,000 · 상업적 용도 · 검색어 10개/컷',
        '크라우드픽 1차 5컷 전부 승인(12/11) — 순수 벡터 2,500px PNG 5컷 포트폴리오 공개',
        '툴디용 50종 전처리 · 규격 검사 50/50 통과'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    quality: {
      name: '품질관리팀', sub: '검수 · 해상도 · 제출 규격',
      tone: 'green', status: 'DAY 05 (2차) 검수 PASS 30/30 · 수정 1라운드', statusTone: 'green',
      role: '디자인 검수와 해상도·제출 규격 확인을 맡아요.',
      recent: [
        'DAY 05 (2차) 90파일 전수 검수 PASS 30/30 — 순백·순흑 0px · 모서리 알파 0 · 외형 유사도 최소 0.0935(012↔030)',
        'SVG 30/30 viewBox 정상 · 크롭 여백 최소 1.2% · 010 두 잎 페탈 겹침 수정 1라운드'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    product: {
      name: '상품운영팀', sub: '키워드 · 등록 · 심사',
      tone: 'green', status: 'Gumroad 판매 21종 · 초안 0 · 미리캔버스 20건 심사 중', statusTone: 'green',
      role: '상품 키워드와 소개 문구, 플랫폼 등록과 심사·재등록을 맡아요.',
      recent: [
        'Gumroad DAY 05 (2차) 「Mid-Century Warm Geometry 30」 $8.99 공개 완료(12/15 10:52) — No refunds allowed · Includes 8 files · 상품 목록 21건 전부 Published',
        '미리캔버스 20건 심사 대기 20/20 · 제출 예정 12'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    marketing: {
      name: '마케팅팀', sub: 'SNS · 홍보 · 브랜드',
      tone: 'green', status: 'DAY 05 (2차)까지 홍보 3곳 게시 완료 · Instagram 게시물 14', statusTone: 'green',
      role: 'SNS 운영과 홍보 콘텐츠, 브랜드 이미지를 맡아요.',
      recent: [
        'Instagram DAY 05 (2차) 4장 캐러셀 게시(12/15 11:10) — Vol.14 · 게시물 14 · 해시태그 24개',
        'Pinterest 핀(10:57) · Behance 프로젝트(11:00) DAY 05 (2차) 게시 — Gumroad 링크 연결 · 승인 없이 자동 게시'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    support: {
      name: '경영지원팀', sub: '매출 · 정산 · 라이선스',
      tone: 'gray', status: 'Kling AI 해지 완료 · 정산 연결 · W-8BEN 검증', statusTone: 'green',
      role: '매출·비용과 정산, 라이선스, 자료 관리를 맡아요.',
      recent: [
        'Kling AI 구독(₩14,000) 해지 확인',
        'Gumroad·Adobe Stock 정산 연결 · W-8BEN 검증'
      ],
      action: { tab: 'work', label: '작업실에서 이어서 보기' }
    },
    lounge: {
      name: '라운지', sub: '휴게 공간',
      tone: 'gray', status: '잠깐 쉬는 중', statusTone: 'gray',
      role: '일이 몰릴 때 잠깐 숨을 고르는 자리예요.',
      recent: [
        '커피 한 잔 충전 완료'
      ]
    }
  };

  var detailEl = document.getElementById('detail');
  var pins = Array.prototype.slice.call(document.querySelectorAll('.pin'));

  function renderDetail(id){
    var s = SPACES[id];
    if(!s){ return; }
    var statusText = (id === 'command') ? '권한 설정 · ' + autonomyOf(autonomyLevel).name : s.status;
    var html = ''
      + '<div class="d-head">'
      +   '<span class="ring tone-' + s.tone + '"></span>'
      +   '<div><h3>' + s.name + '</h3><p class="d-sub">' + s.sub + '</p></div>'
      + '</div>'
      + '<div class="d-status bg-' + s.statusTone + '"><span class="dot tone-' + (s.statusTone === 'amber' ? 'amber' : (s.statusTone === 'green' ? 'green' : (s.statusTone === 'blue' ? 'blue' : 'gray'))) + '"></span>' + statusText + '</div>'
      + '<div class="d-label">역할</div>'
      + '<p class="d-role">' + s.role + '</p>'
      + '<div class="d-label">최근 진행</div>'
      + '<ul class="d-recent">' + s.recent.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ul>'
      + (id === 'command' ? autonomyHtml(true) : '')
      + (s.action ? '<button class="d-action" type="button" data-go="' + s.action.tab + '">' + s.action.label + ' →</button>' : '');

    detailEl.innerHTML = html;
    detailEl.classList.remove('pop');
    void detailEl.offsetWidth;
    detailEl.classList.add('pop');

    if(id === 'command'){ paintAutonomy(); }

    var go = detailEl.querySelector('[data-go]');
    if(go){ go.addEventListener('click', function(){ setTab(go.dataset.go); }); }
  }

  function selectPin(id){
    pins.forEach(function(p){ p.classList.toggle('active', p.dataset.id === id); });
    renderDetail(id);
  }
  pins.forEach(function(p){ p.addEventListener('click', function(){ selectPin(p.dataset.id); }); });
  selectPin('command');

  /* ── 모션 토글 ────────────────────────────────────────── */
  var stage = document.getElementById('stage');
  var motionBtn = document.getElementById('motionToggle');
  var motionOn = get(K + 'motion', true);
  function paintMotion(){
    stage.classList.toggle('motion', motionOn);
    motionBtn.classList.toggle('on', motionOn);
    motionBtn.setAttribute('aria-pressed', motionOn ? 'true' : 'false');
    motionBtn.innerHTML = '<i class="mdot"></i>' + (motionOn ? '모션 ON' : '모션 OFF');
  }
  motionBtn.addEventListener('click', function(){
    motionOn = !motionOn;
    set(K + 'motion', motionOn);
    paintMotion();
    toast(motionOn ? '캐릭터와 핀이 다시 움직여요' : '캐릭터 움직임을 멈췄어요');
  });
  paintMotion();

  /* ── 회의실: 브리핑 안건 ──────────────────────────────── */
  var AGENDA = [
    { part: '상품운영팀', text: '크몽 오늘 승인 6건(1호 #903708·2호 #903749·2종 세트 #903759·3호 #904936·3종 세트 #904949·4호 #905463)이 판매 중으로 전환 — 1·2호 단품은 전달 ZIP을 9,000원 표지 수정본으로 교체해 수정 심사 대기(영업일 7일). 이어서 3~10호 단품·세트 심사 대기 12건(#908099·#908113·#910928·#910938·#913194·#913207·#916507·#916550·#921724·#921782·#928569·#928623) 결과를 확인', who: '상품운영팀' },
    { part: '마케팅팀', text: 'DAY 03 (2차) 홍보 3곳(Pinterest·Behance·Instagram) 게시 완료 — 남은 홍보는 X(트위터) 시작 여부와 무료 샘플팩 배포를 결정', who: '소연님' },
    { part: '품질관리팀', text: '미리캔버스 20건 심사 결과 대기(최대 10일) — 거부가 나오면 사유를 확인해 보정 재제출, 승인되면 제출 예정 12건(꾸미기 SVG 10 + 시계·우산)을 다음 슬롯에 바로 제출', who: '상품운영팀' },
    { part: '상품운영팀', text: 'Adobe Stock 누적 6건 공개(첫 3건 + B 3건) — 베이커리 배지 1건 심사(최대 8주)와 미수락 1건(셀레스철 우표) 후속을 본 뒤 77종 업로드와 Shutterstock 진행을 결정', who: '소연님' },
    { part: '경영지원팀', text: '이미지 생성 크레딧 소진(12/4) — 충전해서 AI 손그림 톤으로 돌아갈지, 벡터 노선으로 계속 갈지 결정', who: '소연님' },
    { part: '마케팅팀', text: 'DAY 02 발렌타인 30종을 2월 시즌에 맞춰 미리캔버스·툴디 심사 슬롯이 열리면 올릴지 결정', who: '소연님' },
    { part: '상품운영팀', text: '크라우드픽 2차 8컷 심사 중 8건(12/11 제출 · 평균 10~14일) — 결과 메일이 오면 승인·수정요청을 확인하고, 13컷이 모두 승인되면 다음 배치를 정할지 결정', who: '상품운영팀' },
    { part: '품질관리팀', text: 'Adobe Stock 미수락 1건(셀레스철 우표 #2269390053 · Similar content · B 4종은 미수락 0) — 같은 시리즈를 다시 내기보다 빵·음료를 한 화면에 담은 복합 일러스트로 차별화할지 결정', who: '상품운영팀' },
    { part: '상품운영팀', text: '툴디 1차 30종 심사 결과 확인 · 자리가 나면 2차 20종(31~50번) 업로드', who: '상품운영팀' },
    { part: '디자인팀', text: '크몽 #884265 승인 완료(12/8) — 상세페이지·가격(9,000/12,000/18,000원) 노출과 첫 문의 대응을 확인하고, 판매가 나오면 판매 로드맵을 점검', who: 'MONG STUDIO' },
    { part: '상품운영팀', text: 'Gumroad 번들 33.1MB를 Part1·Part2로 나눠 둔 상태 — 그대로 둘지 단일 ZIP·bundle 타입으로 바꿀지 결정', who: '소연님' },
    { part: '마케팅팀', text: 'Gumroad 무료 샘플팩을 SNS·Pinterest에 배포할지 결정 — 외부 공개는 소연님 승인 후', who: '소연님' },
    { part: '마케팅팀', text: 'DAY 01 「Pastel Botanical 30」($8.99) 홍보를 인스타그램·Pinterest·X에서 시작할지 결정 — 외부 공개는 소연님 승인 후', who: '소연님' },
    { part: '경영기획팀', text: '12월 사업 목표·일정 초안 검토', who: '경영기획팀' },
    { part: '콘텐츠기획팀', text: '다음 상품 기획안 정리 · 콘텐츠제작팀에 전달', who: '콘텐츠기획팀' },
    { part: '마케팅팀', text: '인스타툰(보류 중)을 재개하면 업로드 순서·해시태그 계획 확정', who: '마케팅팀' }
  ];
  /* 체크는 '언제 체크했는지'(로컬 날짜 YYYY-MM-DD)까지 저장한다.
     - 오늘 체크한 안건: 오늘은 체크된 채로 보이고, 다시 누르면 해제된다.
     - 어제 이전에 체크한 안건: 다음 날(로컬 자정 이후) 페이지를 열면 목록에서 자동으로 숨겨진다.
     저장 형식: AGENDA와 같은 순서의 배열, 값은 null 또는 'YYYY-MM-DD'.
     이전 버전의 boolean 배열([true,false,...])은 true를 '오늘'로 옮겨 체크를 잃지 않게 한다. */
  function localDateStr(d){
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  var TODAY = localDateStr();
  var AGENDA_KEY = K + 'agenda';
  var AGENDA_SIG_KEY = K + 'agendaSig';
  var agendaState = loadAgendaState();

  function loadAgendaState(){
    var saved = get(AGENDA_KEY, null);
    var out = AGENDA.map(function(){ return null; });
    if(!Array.isArray(saved)){ return out; }
    var sig = get(AGENDA_SIG_KEY, null);
    var useSig = Array.isArray(sig) && sig.length === saved.length;
    AGENDA.forEach(function(a, i){
      /* 안건 문구가 추가·수정되어도 같은 안건의 체크가 엉뚱한 줄로 옮겨가지 않도록,
         저장해 둔 문구 목록(sig)에서 같은 문구를 찾아 값을 가져온다. */
      var v = saved[i];
      if(useSig){
        var j = sig.indexOf(a.text);
        v = (j >= 0) ? saved[j] : null;
      }
      if(v === true){ out[i] = TODAY; }
      else if(typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)){ out[i] = v; }
    });
    return out;
  }
  function saveAgendaState(){
    set(AGENDA_KEY, agendaState);
    set(AGENDA_SIG_KEY, AGENDA.map(function(a){ return a.text; }));
  }
  saveAgendaState(); /* 형식 마이그레이션 결과를 바로 저장해 둔다 */

  function isAgendaHidden(dateStr){
    return !!dateStr && dateStr < TODAY; /* 어제 이전에 체크 → 숨김 */
  }

  var agendaList = document.getElementById('agendaList');
  function renderAgenda(){
    agendaList.innerHTML = '';
    var visible = 0, done = 0, hidden = 0;
    AGENDA.forEach(function(a, i){
      var d = agendaState[i];
      if(isAgendaHidden(d)){ hidden += 1; return; }
      visible += 1;
      var on = (d === TODAY);
      if(on){ done += 1; }

      var li = document.createElement('li');
      if(on){ li.classList.add('done'); }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chk' + (on ? ' on' : '');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', a.text + (on ? ' 체크 해제' : ' 확인 표시'));
      btn.innerHTML = CHECK;
      btn.addEventListener('click', function(){
        agendaState[i] = on ? null : TODAY;
        saveAgendaState();
        renderAgenda();
      });

      var txt = document.createElement('div');
      txt.className = 'itxt';
      var main = document.createElement('span');
      main.className = 'itxt-main';
      main.textContent = a.text;
      txt.appendChild(main);
      var part = document.createElement('span');
      part.className = 'ipart';
      part.textContent = (a.who && a.who !== a.part) ? (a.part + ' · ' + a.who) : a.part;
      txt.appendChild(part);

      li.appendChild(btn);
      li.appendChild(txt);
      agendaList.appendChild(li);
    });

    var emptyEl = document.getElementById('agendaEmpty');
    if(visible === 0){
      emptyEl.hidden = false;
      emptyEl.textContent = '오늘 볼 안건이 없어요. 어제까지 체크한 ' + hidden + '건은 숨겨 두었어요 — 초기화하면 다시 볼 수 있어요.';
    }else{
      emptyEl.hidden = true;
    }

    var remain = visible - done;
    document.getElementById('agendaBar').style.width = (visible ? (done / visible * 100) : 0) + '%';
    document.getElementById('agendaCount').textContent =
      (visible ? ('완료 ' + done + ' / 남은 ' + remain) : '보이는 안건 0') +
      (hidden ? ' · 숨김 ' + hidden : '');
  }
  renderAgenda();

  document.getElementById('resetAgenda').addEventListener('click', function(){
    agendaState = AGENDA.map(function(){ return null; });
    saveAgendaState();
    renderAgenda();
    toast('안건 체크를 초기화했어요 · 숨긴 안건도 다시 보여요');
  });

  /* 오늘 날짜 */
  (function(){
    var d = new Date();
    var days = ['일','월','화','수','목','금','토'];
    document.getElementById('todayLabel').textContent =
      d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + days[d.getDay()] + '요일';
  })();

  /* ── 회의실: 메모 자동 저장 ───────────────────────────── */
  var memoEl = document.getElementById('meetingMemo');
  var memoSaved = document.getElementById('memoSaved');
  memoEl.value = get(K + 'memo', '') || '';
  memoSaved.textContent = memoEl.value ? '저장됨' : '자동 저장';
  var memoTimer;
  memoEl.addEventListener('input', function(){
    memoSaved.textContent = '저장 중…';
    clearTimeout(memoTimer);
    memoTimer = setTimeout(function(){
      set(K + 'memo', memoEl.value);
      var d = new Date();
      var hh = ('0' + d.getHours()).slice(-2);
      var mm = ('0' + d.getMinutes()).slice(-2);
      memoSaved.textContent = '저장됨 · ' + hh + ':' + mm;
    }, 400);
  });

  /* ── 작업실 ───────────────────────────────────────────── */
  /* 끝난 일은 '완료'로 모으고, 완료한 날로부터 7일이 지나면 목록과 저장본에서 지운다. */
  var RETENTION_DAYS = 7;
  var tasks = get(K + 'tasks', null);
  if(!Array.isArray(tasks)){ tasks = DEFAULT_TASKS.slice(); }

  function daysSince(dateStr){
    var p = String(dateStr || '').split('-');
    if(p.length !== 3){ return -1; }
    var t = new Date(+p[0], +p[1] - 1, +p[2]).getTime();
    var now = new Date();
    var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    return Math.floor((midnight - t) / 86400000);
  }
  function isExpired(t){
    return !!(t && t.done && t.completedAt && daysSince(t.completedAt) >= RETENTION_DAYS);
  }
  function purgeExpiredTasks(){
    var before = tasks.length;
    tasks = tasks.filter(function(t){ return !isExpired(t); });
    var gone = before - tasks.length;
    if(gone > 0){ set(K + 'tasks', tasks); }
    return gone;
  }
  var purgedTasks = purgeExpiredTasks();

  var taskFilter = 'all';
  var taskListEl = document.getElementById('taskList');
  var taskCountEl = document.getElementById('taskCount');
  var taskNoteEl = document.getElementById('taskNote');

  function openTasksOf(part){
    return tasks.filter(function(t){ return !t.done && (!part || t.part === part); });
  }
  function doneTasks(){
    return tasks.filter(function(t){ return t.done; }).sort(function(a, b){
      return String(b.completedAt || '').localeCompare(String(a.completedAt || ''));
    });
  }
  function shortDate(dateStr){
    var p = String(dateStr || '').split('-');
    return p.length === 3 ? ((+p[1]) + '/' + (+p[2])) : '';
  }

  function renderTasks(){
    purgedTasks += purgeExpiredTasks();
    var shown;
    if(taskFilter === '완료'){ shown = doneTasks(); }
    else if(taskFilter === 'all'){ shown = openTasksOf(null); }
    else{ shown = openTasksOf(taskFilter); }

    taskListEl.classList.toggle('archive', taskFilter === '완료');
    taskListEl.innerHTML = '';
    if(!shown.length){
      var e = document.createElement('li');
      e.className = 'empty';
      e.textContent = taskFilter === '완료'
        ? '아직 완료한 일이 없어요.'
        : '남은 작업이 없어요. 끝낸 일은 완료 탭에 모여 있어요.';
      taskListEl.appendChild(e);
    }
    shown.forEach(function(t){
      var li = document.createElement('li');
      if(t.done){ li.classList.add('done'); }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chk' + (t.done ? ' on' : '');
      btn.setAttribute('aria-pressed', t.done ? 'true' : 'false');
      btn.setAttribute('aria-label', t.text + (t.done ? ' 완료 해제' : ' 완료 표시'));
      btn.innerHTML = CHECK;
      btn.addEventListener('click', function(){
        t.done = !t.done;
        t.completedAt = t.done ? TODAY : null;
        set(K + 'tasks', tasks);
        renderTasks();
        renderStatus();
        toast(t.done ? '완료로 옮겼어요 · 7일 뒤 자동 정리' : '다시 진행 중으로 옮겼어요');
      });

      var txt = document.createElement('div');
      txt.className = 'itxt';
      var main = document.createElement('span');
      main.className = 'itxt-main';
      main.textContent = t.text;
      txt.appendChild(main);
      var part = document.createElement('span');
      part.className = 'ipart';
      part.textContent = t.part + (t.done && t.completedAt ? ' · ' + shortDate(t.completedAt) + ' 완료' : '');
      txt.appendChild(part);

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'del';
      del.setAttribute('aria-label', '작업 삭제');
      del.innerHTML = '&times;';
      del.addEventListener('click', function(){
        tasks = tasks.filter(function(x){ return x.id !== t.id; });
        set(K + 'tasks', tasks);
        renderTasks();
        renderStatus();
        toast('작업을 지웠어요');
      });

      li.appendChild(btn);
      li.appendChild(txt);
      li.appendChild(del);
      taskListEl.appendChild(li);
    });

    var open = openTasksOf(null).length;
    var done = doneTasks().length;
    taskCountEl.textContent = '남은 ' + open + ' · 완료 ' + done;
    taskNoteEl.textContent = '완료한 일은 ' + RETENTION_DAYS + '일 뒤 자동으로 정리돼요'
      + (purgedTasks ? ' · 오늘 ' + purgedTasks + '건 정리' : '');
  }

  document.getElementById('addTask').addEventListener('click', addTask);
  document.getElementById('taskInput').addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); addTask(); }
  });
  function addTask(){
    var input = document.getElementById('taskInput');
    var text = input.value.trim();
    if(!text){ input.focus(); return; }
    tasks.push({
      id: 't' + Date.now(),
      part: document.getElementById('taskPart').value,
      text: text,
      done: false,
      completedAt: null
    });
    set(K + 'tasks', tasks);
    input.value = '';
    renderTasks();
    renderStatus();
    toast('작업을 추가했어요');
  }

  Array.prototype.slice.call(document.querySelectorAll('#taskFilters .chip')).forEach(function(c){
    c.addEventListener('click', function(){
      taskFilter = c.dataset.filter;
      Array.prototype.slice.call(document.querySelectorAll('#taskFilters .chip')).forEach(function(x){
        x.classList.toggle('on', x === c);
      });
      renderTasks();
    });
  });

  /* ── 현황 ─────────────────────────────────────────────── */
  var TEAM_STATUS = [
    { name: '운영팀', sub: '쇼핑·포인트·일정·메일 · 다이소몰 770P', tone: 'green', pill: '가동 중', cls: 'green' },
    { name: '콘텐츠기획팀', sub: '인스타툰 보류 · 다음 상품 기획', tone: 'blue', pill: '보류', cls: 'gray' },
    { name: '디자인팀', sub: 'DAY 05 (2차) 홍보 이미지 11장 제작', tone: 'green', pill: '가동 중', cls: 'green' },
    { name: '경영기획팀', sub: '12월 목표·일정 초안', tone: 'blue', pill: '신설', cls: 'green' },
    { name: '콘텐츠제작팀', sub: '크라우드픽 1차 5컷 승인 · 툴디 50종 전처리', tone: 'green', pill: '가동 중', cls: 'green' },
    { name: '품질관리팀', sub: 'DAY 05 (2차) 검수 PASS 30/30 · 홍보 이미지 검수', tone: 'green', pill: '가동 중', cls: 'green' },
    { name: '상품운영팀', sub: 'Gumroad DAY 05 (2차) 공개 · 판매 21종 · 초안 0', tone: 'green', pill: '가동 중', cls: 'green' },
    { name: '마케팅팀', sub: 'DAY 05 (2차) Pinterest·Behance·Instagram 게시', tone: 'green', pill: '가동 중', cls: 'green' },
    { name: '경영지원팀', sub: 'Kling 해지 · 정산 연결 · W-8BEN', tone: 'gray', pill: '가동 중', cls: 'green' },
    { name: '지휘실', sub: '기린 · 9개 팀 조율', tone: 'blue', pill: '가동 중', cls: 'green' }
  ];

  var CONNECTION_STATUS = [
    { name: '쿠팡', sub: '리뷰 23건 완료 · 남은 0건', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: '네이버페이', sub: '리뷰 2건 · +350원 · 잔액 1,404원', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: '다이소몰', sub: '리뷰 72건 · 포인트 770P', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: '네이버 캘린더', sub: '12월 예정 일정 0건', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: 'Gmail', sub: '구독·영수증·중요 알림 확인', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: '네이버 메일', sub: '광고·프로모션 4,831통 정리 완료', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: '아이폰 걸음 수', sub: '최근 55걸음(11/29) · 약 34m', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: '아이폰 미리 알림', sub: '연동 완료 · 미완료 1건', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: 'Google 캘린더', sub: '30일 예정 일정 0건', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: 'Notion', sub: 'KILIN WORK OS · 디자인 작업목록', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: 'Adobe Stock', sub: '누적 6건 승인·공개 · 베이커리 배지 1건 심사 중', tone: 'green', pill: '연결 완료', cls: 'green' },
    { name: '크라우드픽', sub: '1차 5컷 승인·포트폴리오 공개 · 2차 8컷 심사 중(12/11 제출)', tone: 'green', pill: '연결 완료', cls: 'green' }
  ];

  function rowHtml(p){
    return '<div class="part-row">'
      + '<span class="ring tone-' + p.tone + '"></span>'
      + '<div class="pr-main"><b>' + p.name + '</b><span>' + p.sub + '</span></div>'
      + '<span class="pill ' + p.cls + '">' + p.pill + '</span>'
      + '</div>';
  }

  function renderStatus(){
    var done = tasks.filter(function(t){ return t.done; }).length;
    var left = tasks.length - done;
    document.getElementById('statTiles').innerHTML = ''
      + '<div class="stat"><b>9<i>팀</i></b><span>가동 중 · 12개 핀</span></div>'
      + '<div class="stat"><b>12<i>/12</i></b><span>연결 완료</span></div>'
      + '<div class="stat"><b>' + left + '<i>건</i></b><span>남은 작업</span></div>'
      + '<div class="stat"><b>55<i>걸음</i></b><span>최근 확인(11/29) · 약 34m</span></div>';

    document.getElementById('teamRows').innerHTML = TEAM_STATUS.map(rowHtml).join('');
    document.getElementById('partRows').innerHTML = CONNECTION_STATUS.map(rowHtml).join('');
  }
  /* ── 메모 ─────────────────────────────────────────────── */
  var notes = get(K + 'notes', null);
  if(!Array.isArray(notes)){ notes = []; }
  var noteListEl = document.getElementById('noteList');
  var noteCountEl = document.getElementById('noteCount');
  var clearDoneBtn = document.getElementById('clearDoneNotes');

  function fmtDate(ts){
    var d = new Date(ts);
    return (d.getMonth() + 1) + '/' + d.getDate();
  }

  function renderNotes(){
    noteListEl.innerHTML = '';
    if(!notes.length){
      var e = document.createElement('li');
      e.className = 'empty';
      e.textContent = '아직 메모가 없어요. 생각나는 걸 편하게 적어두세요.';
      noteListEl.appendChild(e);
    }
    notes.forEach(function(n){
      var li = document.createElement('li');
      if(n.done){ li.classList.add('done'); }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chk' + (n.done ? ' on' : '');
      btn.setAttribute('aria-pressed', n.done ? 'true' : 'false');
      btn.setAttribute('aria-label', '메모 완료 표시');
      btn.innerHTML = CHECK;
      btn.addEventListener('click', function(){
        n.done = !n.done;
        set(K + 'notes', notes);
        renderNotes();
      });

      var txt = document.createElement('div');
      txt.className = 'itxt';
      var main = document.createElement('span');
      main.className = 'itxt-main';
      main.textContent = n.text;
      txt.appendChild(main);
      var part = document.createElement('span');
      part.className = 'ipart';
      part.textContent = fmtDate(n.at) + ' 작성';
      txt.appendChild(part);

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'del';
      del.setAttribute('aria-label', '메모 삭제');
      del.innerHTML = '&times;';
      del.addEventListener('click', function(){
        notes = notes.filter(function(x){ return x.id !== n.id; });
        set(K + 'notes', notes);
        renderNotes();
        toast('메모를 지웠어요');
      });

      li.appendChild(btn);
      li.appendChild(txt);
      li.appendChild(del);
      noteListEl.appendChild(li);
    });

    var doneCount = notes.filter(function(n){ return n.done; }).length;
    noteCountEl.textContent = notes.length
      ? '메모 ' + notes.length + '개 · 완료 ' + doneCount + '개'
      : '0개';
    clearDoneBtn.style.display = doneCount ? 'inline-block' : 'none';
  }

  function addNote(){
    var input = document.getElementById('noteInput');
    var text = input.value.trim();
    if(!text){ input.focus(); return; }
    notes.unshift({ id: 'n' + Date.now(), text: text, done: false, at: Date.now() });
    set(K + 'notes', notes);
    input.value = '';
    renderNotes();
    toast('메모를 저장했어요');
  }
  document.getElementById('addNote').addEventListener('click', addNote);
  document.getElementById('noteInput').addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); addNote(); }
  });
  clearDoneBtn.addEventListener('click', function(){
    notes = notes.filter(function(n){ return !n.done; });
    set(K + 'notes', notes);
    renderNotes();
    toast('완료한 메모를 지웠어요');
  });


  /* ── v1.24: 캐릭터 움직임 ─────────────────────────────── */
  (function(){
    var stageEl = document.getElementById('stage');
    var actorsEl = document.getElementById('actors');
    var bubblesEl = document.getElementById('bubbles');
    if(!stageEl || !actorsEl || !bubblesEl){ return; }

    var IW = 1536, IH = 1024;
    function fit(){
      var w = stageEl.clientWidth || 1;
      var k = w / IW;
      actorsEl.style.transform = 'scale(' + k + ')';
      stageEl.style.setProperty('--k', k);
    }
    fit();
    if(window.ResizeObserver){ new ResizeObserver(fit).observe(stageEl); }
    else{ window.addEventListener('resize', fit); }

    var PEOPLE = {
      giraffe: { team: 'command',   name: '기린',
        lines: ['아홉 팀 모두 정상 가동 중이에요', '오늘 브리핑은 회의실 탭에 있어요', '필요하면 바로 불러 주세요!'] },
      fox:     { team: 'plan',      name: '여우',
        lines: ['다음 상품 기획안 정리 중이에요', '인스타툰은 잠시 쉬어가요', '티테이블에서 생각 좀 하고 올게요'] },
      panda:   { team: 'design',    name: '판다',
        lines: ['크몽·툴디 심사 결과 기다리는 중!', '표지 색감 조금 더 다듬어 볼게요', '9,000 / 12,000 / 18,000원 확정'] },
      bear:    { team: 'produce',   name: '곰',
        lines: ['툴디용 50종 여백 정리 끝냈어요', '스티커 배경 지우는 중이에요', '다이어리 표지 시안 만드는 중'] },
      cat:     { team: 'quality',   name: '고양이',
        lines: ['해상도·오탈자 확인 완료', '제출 규격 한 번 더 볼게요', 'ZIP 25MB 이하 확인했어요'] },
      rabbit:  { team: 'ops',       name: '토끼',
        lines: ['다이소몰 702P 들어왔어요!', '리뷰 72건 다 끝냈어요', '라운지에서 커피 한 잔 하고 올게요'] },
      shiba:   { team: 'product',   name: '시바',
        lines: ['툴디 30종 심사 올렸어요', '자리 나면 2차 20종 바로 갈게요', '크몽 #884265 심사 추적 중'] },
      duck:    { team: 'marketing', name: '오리',
        lines: ['인스타툰 재개 준비 중이에요', '해시태그 정리해 둘게요', '브랜드 톤 다듬는 중!'] },
      owl:     { team: 'mgmt',      name: '부엉이',
        lines: ['12월 목표 초안 쓰는 중', '일정표 정리하고 있어요', '지휘실에 보고하러 갈게요'] },
      penguin: { team: 'support',   name: '펭귄',
        lines: ['라이선스 조건 정리 중이에요', '구독료 점검해 둘게요', '정산표 확인하고 올게요'] }
    };

    /* 말풍선 -------------------------------------------------- */
    var bubbles = {};
    Object.keys(PEOPLE).forEach(function(id){
      var d = document.createElement('div');
      d.className = 'bub';
      d.id = 'bub-' + id;
      bubblesEl.appendChild(d);
      bubbles[id] = d;
    });
    var bubbleTimers = {};
    function anchorOf(id){
      var a = actorsEl.querySelector('.actor[data-id="' + id + '"]');
      if(!a){ return null; }
      return { cx: parseFloat(a.dataset.cx), cy: parseFloat(a.dataset.cy) };
    }
    function showBubble(id, text, hold, anchor){
      var el = bubbles[id], pt = anchor || anchorOf(id);
      if(!el || !pt){ return; }
      el.textContent = text || PEOPLE[id].lines[Math.floor(Math.random() * PEOPLE[id].lines.length)];
      var below = pt.cy < 250;
      el.classList.toggle('below', below);
      el.style.left = (pt.cx / IW * 100) + '%';
      el.style.top = (below ? (pt.cy + 150) : (pt.cy - 4)) / IH * 100 + '%';
      el.classList.add('show');
      clearTimeout(bubbleTimers[id]);
      bubbleTimers[id] = setTimeout(function(){ el.classList.remove('show'); }, hold || 3600);
    }
    function hideBubble(id){
      var el = bubbles[id];
      if(el){ el.classList.remove('show'); }
    }

    /* 걷는 캐릭터 ---------------------------------------------- */
    var WALK = {
      fox: {
        h: 206, speed: 52, stay: 6600, rest: [32000, 54000],
        path: [[330,600],[352,552],[362,490],[370,446],[452,424],[560,424],[648,434],[700,442]],
        goLine: '지휘실 앞까지 잠깐 다녀올게요',
        stayLine: '여기서 잠깐 숨 고르고 갈게요'
      },
      rabbit: {
        h: 222, speed: 50, stay: 7000, rest: [36000, 58000],
        path: [[1005,500],[1000,452],[1042,406],[1106,382],[1145,378]],
        goLine: '라운지에서 커피 한 잔 하고 올게요',
        stayLine: '아, 커피 향 좋다'
      },
      penguin: {
        h: 206, speed: 50, stay: 7400, rest: [30000, 50000],
        path: [[905,880],[915,800],[880,730],[830,656],[780,586],[752,540]],
        goLine: '복도에서 잠깐 바람 쐬고 올게요',
        stayLine: '숨 좀 고르고 갈게요'
      }
    };
    var live = {};
    var timers = {};
    var rafId = null;

    function dist(a, b){ var dx=b[0]-a[0], dy=b[1]-a[1]; return Math.sqrt(dx*dx+dy*dy); }
    function pathLen(p){ var s=0; for(var i=1;i<p.length;i++){ s+=dist(p[i-1],p[i]); } return s; }
    function pointAt(p, d){
      for(var i=1;i<p.length;i++){
        var seg = dist(p[i-1], p[i]);
        if(d <= seg || i === p.length-1){
          var t = seg > 0 ? Math.min(1, d/seg) : 0;
          return { x: p[i-1][0] + (p[i][0]-p[i-1][0])*t, y: p[i-1][1] + (p[i][1]-p[i-1][1])*t,
                   dx: p[i][0]-p[i-1][0] };
        }
        d -= seg;
      }
      var last = p[p.length-1];
      return { x: last[0], y: last[1], dx: 1 };
    }

    function depthScale(y){ return Math.max(0.93, Math.min(1.07, 0.95 + 0.12 * (y - 400) / 500)); }

    function place(w, x, y, moving, t){
      var s = depthScale(y);
      var bob = moving ? Math.sin(t / 150) * 1.6 : 0;
      w.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (y + bob).toFixed(1) + 'px,0)';
      w.el.style.setProperty('--h', (WALK[w.id].h * s).toFixed(1) + 'px');
      w.el.classList.toggle('flip', w.dir < 0);
      w.el.classList.toggle('on', true);
    }

    function tick(ts){
      rafId = null;
      var any = false, t = ts || 0;
      Object.keys(live).forEach(function(id){
        var w = live[id];
        if(!w || !w.phase){ return; }
        any = true;
        if(!w.last){ w.last = t; }
        var dt = Math.min(64, t - w.last); w.last = t;
        if(w.phase === 'out' || w.phase === 'back'){
          w.prog += WALK[id].speed * dt / 1000;
          var total = w.len;
          var d = (w.phase === 'out') ? w.prog : (total - w.prog);
          var pt = pointAt(w.path, Math.max(0, Math.min(total, d)));
          if(Math.abs(pt.dx) > 0.4){ w.dir = pt.dx > 0 ? 1 : -1; }
          if(w.frame && (t - w.frameAt) > 250){ w.frameAt = t; w.el.classList.toggle('stepb'); }
          place(w, pt.x, pt.y, true, t);
          if(w.prog >= total){
            if(w.phase === 'out'){
              w.phase = 'stay';
              w.el.classList.add('still');
              var end = w.path[w.path.length-1];
              place(w, end[0], end[1], false, t);
              showBubble(id, WALK[id].stayLine, 3400, { cx: end[0], cy: end[1] - WALK[id].h * 0.95 });
              w.timer = setTimeout(function(){ startBack(id); }, WALK[id].stay);
            }else{
              finishWalk(id);
            }
            any = true;
          }
        }
      });
      if(any){ rafId = requestAnimationFrame(tick); }
    }
    function kick(){
      if(rafId === null){ rafId = requestAnimationFrame(tick); }
    }

    function prepWalker(id){
      var w = live[id];
      if(w){ return w; }
      var el = document.getElementById('walk-' + id);
      if(!el){ return null; }
      w = live[id] = { id: id, el: el, path: WALK[id].path, len: pathLen(WALK[id].path),
                       dir: 1, prog: 0, phase: null, last: 0, frame: !!el.querySelector('.w-b'), frameAt: 0, timer: null };
      return w;
    }

    function actorEl(id){ return actorsEl.querySelector('.actor[data-id="' + id + '"]'); }

    function startWalk(id){
      if(currentMotion() !== true){ return; }
      var w = prepWalker(id);
      if(!w || w.phase){ return; }
      var a = actorEl(id);
      if(a){ a.classList.add('away'); }
      hideBubble(id);
      w.phase = 'out'; w.prog = 0; w.last = 0; w.dir = 1;
      w.path = WALK[id].path; w.len = pathLen(w.path);
      w.el.classList.remove('still');
      w.el.classList.add('on');
      var s = w.path[0];
      place(w, s[0], s[1], false, 0);
      showBubble(id, WALK[id].goLine, 2400, { cx: s[0], cy: s[1] - WALK[id].h * 0.95 });
      setTimeout(function(){ hideBubble(id); }, 2600);
      kick();
    }
    function startBack(id){
      var w = live[id];
      if(!w){ return; }
      w.phase = 'back'; w.prog = 0; w.last = 0;
      w.el.classList.remove('still');
      kick();
    }
    function finishWalk(id){
      var w = live[id];
      if(!w){ return; }
      clearTimeout(w.timer);
      w.phase = null; w.prog = 0;
      w.el.classList.remove('on', 'still', 'stepb');
      var a = actorEl(id);
      if(a){ a.classList.remove('away'); }
      schedule(id, WALK[id].rest[0] + Math.random() * (WALK[id].rest[1] - WALK[id].rest[0]));
    }
    function schedule(id, ms){
      clearTimeout(timers[id]);
      timers[id] = setTimeout(function(){ startWalk(id); }, ms);
    }
    function resetWalker(id){
      var w = live[id];
      clearTimeout(timers[id]);
      if(w){
        clearTimeout(w.timer);
        w.phase = null; w.prog = 0;
        w.el.classList.remove('on', 'still', 'stepb');
      }
      var a = actorEl(id);
      if(a){ a.classList.remove('away'); }
    }

    function currentMotion(){ return motionOn !== false; }

    var motionBtnEl = document.getElementById('motionToggle');
    function syncMotion(){
      if(currentMotion()){
        var i = 0;
        Object.keys(WALK).forEach(function(id){
          resetWalker(id);
          schedule(id, 6000 + i * 9000 + Math.random() * 4000);
          i += 1;
        });
        if(autoBubble) { clearInterval(autoBubble); }
        autoBubble = setInterval(function(){
          if(!currentMotion() || document.hidden){ return; }
          var ids = Object.keys(PEOPLE);
          var id = ids[Math.floor(Math.random() * ids.length)];
          if(!live[id] || !live[id].phase){ showBubble(id, null, 3400); }
        }, 26000);
      }else{
        Object.keys(WALK).forEach(resetWalker);
        Object.keys(bubbles).forEach(hideBubble);
        if(autoBubble){ clearInterval(autoBubble); autoBubble = null; }
      }
    }
    var autoBubble = null;
    if(motionBtnEl){ motionBtnEl.addEventListener('click', function(){ setTimeout(syncMotion, 0); }); }

    /* 캐릭터 탭 → 말풍선 + 해당 팀 핀 선택 */
    var TEAM_OF = {};
    Array.prototype.slice.call(actorsEl.querySelectorAll('.actor')).forEach(function(a){
      TEAM_OF[a.dataset.id] = a.dataset.team;
      a.addEventListener('click', function(){
        var id = a.dataset.id, team = a.dataset.team;
        showBubble(id, null, 3800);
        try{ selectPin(team); }catch(e){}
      });
    });
    Array.prototype.slice.call(actorsEl.querySelectorAll('.walker')).forEach(function(w){
      Array.prototype.slice.call(w.querySelectorAll('img')).forEach(function(im){
      im.addEventListener('click', function(){
        var id = w.dataset.id;
        showBubble(id, WALK[id].goLine, 3600);
        try{ selectPin(TEAM_OF[id]); }catch(e){}
      });
      });
    });

    document.addEventListener('visibilitychange', function(){
      Object.keys(live).forEach(function(id){ var w = live[id]; if(w){ w.last = 0; } });
    });

    /* 시작 */
    setTimeout(syncMotion, 900);

    if('serviceWorker' in navigator && location.protocol.indexOf('http') === 0){
      window.addEventListener('load', function(){
        navigator.serviceWorker.register('sw.js').catch(function(){});
      });
    }

    window.__girinMotion = {
      walk: function(id){ startWalk(id); },
      back: function(id){ startBack(id); },
      home: function(id){ resetWalker(id); },
      bubble: function(id, text){ showBubble(id, text || null, 6000); },
      state: function(){ var o = {}; Object.keys(live).forEach(function(k){ o[k] = live[k].phase; }); return o; }
    };
  })();

  /* ── 첫 렌더 ──────────────────────────────────────────── */
  document.getElementById('autonomyPanel').innerHTML = autonomyHtml(false);
  paintAutonomy();
  renderTasks();
  renderStatus();
  renderNotes();
})();
