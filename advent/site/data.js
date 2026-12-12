// =============================================================
//  여기만 고치면 돼요!  (내용 입력 파일)
// =============================================================
//  - 글자는 ` (백틱) 사이에 적어요. 줄바꿈도 그대로 보여요.
//  - 사진: photos 폴더에 파일을 넣고, photo: "photos/파일이름.jpg" 처럼 적어요.
//          여러 장이면 photo: ["photos/a.jpg", "photos/b.jpg"] 처럼 적어요.
//          사진이 없으면 photo: "" 로 비워두세요.
//  - 사진 설명: caption: "상품 이름" 처럼 적으면 사진 아래 작게 나와요. (선택)
//  - 쿠폰: coupon: "저녁 한 끼 내가 쏨!" 처럼 적어요. 없으면 "" 로 비워두세요.
//  - secret: 비밀번호로 잠근 파일 (교환권 바코드 등). 직접 고치지 마세요.
//  - key 는 QR코드 주소에 들어가는 비밀 문자열이에요.
//          QR을 인쇄한 뒤에는 절대 바꾸지 마세요!
// =============================================================

const CONFIG = {
  startDate: "2026-12-11",          // 1일차 날짜 (한국 시간 기준). 12/11 시작 → 12/24 마지막
  title: "우리의 14일 선물 상자",     // 메인 페이지 제목
  subtitle: "하루에 하나씩, 열어봐요", // 제목 아래 작은 글씨
  toName: "사랑하는 유리에게",        // 받는 사람
  fromName: "기태 오빠가",            // 보내는 사람
  previewAll: false,                 // true 로 바꾸면 날짜 잠금이 풀려요 (내가 미리 확인할 때만! 올리기 전엔 꼭 false)
};

const DAYS = [
  {
    day: 1, // 12월 11일
    key: "rmg9mingnj",
    title: "1번째 선물",
    message: `첫 어드벤처 캘린더의 첫번째 선물이네!
머리 예쁘게 정리할 때 쓰라고 소소한 선물도 같이 넣었어. 앞으로의 선물을 기대해! ㅎㅎ`,
    photo: "photos/hairpin-voucher.jpg",
    coupon: "머리핀 교환권",
  },
  {
    day: 2, // 12월 12일
    key: "of9zu4uu2k",
    title: "2번째 선물",
    message: `면접 날 챙겨 갈 면접 키트를 준비했어!

앞으로 면접장까지 좋은 길로만 데려다줄 양말이야.
한 걸음 한 걸음 당당하게 걸어가자!

면접장에서도, 평소에도 자신 있게 웃으면서 말할 수 있게!
상쾌하게 기분 전환할 때 써.

날씨 많이 추워져서 입술 트기 딱 좋은 계절이네.
수시로 바르고 촉촉하게 다니자!`,
    photo: ["photos/socks.jpg","photos/spray.jpg","photos/lipbalm.jpg"],
    coupon: "면접 키트 교환권 (양말 · 구취 스프레이 · 립밤)",
  },
  {
    day: 3, // 12월 13일
    key: "ov8fulv8en",
    title: "3번째 선물",
    message: `내일 시험 보니까, 당 떨어지지 말라고 준비했어.`,
    photo: "photos/lemon.jpg",
    coupon: "포도당 캔디 교환권",
  },
  {
    day: 4, // 12월 14일
    key: "28k60zxi09",
    title: "4번째 선물",
    message: `잠깐 쉬어가는 타임!
스트레스 받을 땐 역시 마라탕이지. 원할 때 언제든 써, 내가 쏠게!`,
    photo: "photos/mala.jpg",
    coupon: "마라 교환권",
    couponNote: "이 화면을 오빠한테 보여주면 바로 사용 가능!",
  },
  {
    day: 5, // 12월 15일
    key: "d2neg7egb7",
    title: "5번째 선물",
    message: `시험 끝났으니까 이제 면접만 남았네!
탐앤탐스에서 따뜻한 거 한 잔 마시면서 영어 답변 연습해 보자. 유리는 분명 잘할 거야.`,
    photo: "photos/tomntoms.jpg",
    coupon: "탐앤탐스 만원 교환권",
    secret: "vault/day-gift.json",
    secretHint: "숫자 4자리 비밀번호를 넣으면 진짜 교환권 바코드가 나와요",
  },
  {
    day: 6, // 12월 16일
    key: "e1psxr32dg",
    title: "6번째 선물",
    message: `나는 행운의 부적은 로또라고 생각해! 일주일을 설레게 하잖아.`,
    photo: "photos/lotto.jpg",
    coupon: "로또 5회 구매권",
  },
  {
    day: 7, // 12월 17일
    key: "3yw3padtow",
    title: "7번째 선물",
    message: `공부하다 당 떨어질 타이밍이라 맛있는 간식 준비했어. 기분 좋게 당 충전하자!`,
    photo: "photos/cookies.jpg",
    caption: "피터래빗 리얼 버터쿠키 454g",
    coupon: "과자 & 쿠키 세트 교환권",
    couponNote: "오빠집 주방 선반 2층에 두었어!",
  },
  {
    day: 8, // 12월 18일
    key: "hrklri8mmd",
    title: "8번째 선물",
    message: `크리스마스가 일주일도 안 남았어!
방에 루돌프 하나 켜 두고, 크리스마스 분위기 미리 느껴 봐.`,
    photo: "photos/rudolph.jpg",
    coupon: "루돌프 무드등 교환권",
    couponNote: "오빠집 옷장 안에 있어!",
  },
  {
    day: 9, // 12월 19일
    key: "5qipfqlw0l",
    title: "9번째 선물",
    message: `초록색 크리스마스 모자를 쓴 작은 곰돌이를 데려왔어!
하얗고 조그만 게 너무 귀여워서 보자마자 유리 생각이 났어.
책상 위에 두고, 지칠 때마다 한 번씩 보면서 웃어줘.`,
    photo: "photos/teddy-voucher.jpg",
    coupon: "위니비니 테디베어 교환권",
  },
  {
    day: 10, // 12월 20일
    key: "1rcwn8qmpl",
    title: "10번째 선물",
    message: `곧 다가올 마지막 선물이랑 찰떡같이 어울릴 아이템이야.
단정하고 예쁘게 코디해 봐!`,
    photo: "photos/belt.jpg",
    coupon: "소가죽 슬림벨트 세트 교환권",
  },
  {
    day: 11, // 12월 21일
    key: "4osh2o8i4p",
    title: "11번째 선물",
    message: `요즘 눈 많이 피곤하지?
오늘 밤에는 공부 생각 잠시 끄고, 눈 따뜻하게 찜질하면서 푹 자!`,
    photo: "photos/eyemask.jpg",
    coupon: "온열 수면안대 교환권",
  },
  {
    day: 12, // 12월 22일
    key: "9lzkea7dpw",
    title: "12번째 선물",
    message: `앞으로 유리가 시험도 잘 보고, 멋진 커리어를 써 내려갈 때 이 펜이 늘 함께했으면 좋겠어.`,
    photo: "photos/pen.jpg",
    coupon: "각인 볼펜 교환권",
  },
  {
    day: 13, // 12월 23일
    key: "2gdo8f7iiw",
    title: "13번째 선물",
    message: `내일이면 드디어 크리스마스 이브야!
그동안 시험이랑 면접 준비하느라 정말 고생 많았어. 달콤한 케이크로 미리 축하하자.`,
    photo: "photos/cake.jpg",
    coupon: "크초생 교환권",
    couponNote: "크리스마스에 오빠가 직접 들고 갈게!",
  },
  {
    day: 14, // 12월 24일
    key: "lby9c9gewi",
    title: "14번째 선물",
    message: `조만간 직장인이 될지도 모르는 유리를 위해, 간단하게 선물을 준비해봤어. 유리한테 딱 맞을거야!`,
    photo: "photos/shirt.jpg",
    caption: "[MADE] 글래버 솔루션 셔츠 (블랙)",
    coupon: "맞춤 와이셔츠 교환권",
  },
];
