"use strict";

/* =========================================================
   1. 데이터 (나중에 데이터베이스로 옮길 부분)
   ========================================================= */

// 상품: id 번호, 이름, 분류, 가격(원), 재고, 규격, 설명, 그림
const PRODUCTS = [
  // 트리 세트
  { id: 1, name: "클래식 레드골드 트리 세트", category: "트리 세트", price: 59000, stock: 25, size: "150cm, 오너먼트와 전구 포함", desc: "빨강과 금색 볼, 리본, 별까지 들어 있는 가장 기본이 되는 세트예요. 처음 트리를 꾸미는 집에 잘 맞아요.", image: "img/products/01.svg" },
  { id: 2, name: "스노우 화이트 트리 세트", category: "트리 세트", price: 64000, stock: 18, size: "150cm, 오너먼트와 전구 포함", desc: "하얀 가지에 은색과 하늘색 볼을 더했어요. 밝은 벽지나 카페 인테리어에 깔끔하게 어울립니다.", image: "img/products/02.svg" },
  { id: 3, name: "미니 탁상 트리 세트", category: "트리 세트", price: 19900, stock: 60, size: "45cm, 화분과 장식 포함", desc: "책상이나 계산대 옆에 올려 두는 작은 완성 트리예요. 자취방과 작은 매장에 부담이 없어요.", image: "img/products/03.svg" },
  { id: 4, name: "포레스트 우드 트리 세트", category: "트리 세트", price: 45000, stock: 22, size: "120cm, 솔방울과 우드 볼 포함", desc: "솔방울과 나무색 볼로 꾸민 차분한 세트예요. 밑동을 마대로 감싸 받침이 보이지 않아요.", image: "img/products/04.svg" },
  { id: 5, name: "로즈핑크 트리 세트", category: "트리 세트", price: 62000, stock: 15, size: "150cm, 리본과 전구 포함", desc: "연분홍 가지에 리본과 샴페인색 볼을 달았어요. 사진이 잘 나오는 자리를 만들고 싶을 때 좋아요.", image: "img/products/05.svg" },
  { id: 6, name: "매장용 대형 골드 트리 세트", category: "트리 세트", price: 149000, stock: 8, size: "210cm, 오너먼트와 전구 포함", desc: "멀리서도 눈에 띄는 큰 트리에 금색 장식을 가득 담았어요. 매장 입구나 로비에 놓기 좋은 크기예요.", image: "img/products/06.svg" },
  { id: 7, name: "캔디케인 키즈 트리 세트", category: "트리 세트", price: 42000, stock: 30, size: "120cm, 지팡이 사탕 장식 포함", desc: "아이 키에 맞춘 높이에 지팡이 사탕 장식을 넣었어요. 깨지지 않는 볼이라 함께 꾸미기 좋아요.", image: "img/products/07.svg" },
  { id: 8, name: "벽걸이 트리 세트", category: "트리 세트", price: 24900, stock: 40, size: "높이 90cm, 전구 포함", desc: "벽에 거는 납작한 트리예요. 바닥 자리를 차지하지 않아 좁은 방이나 통로에도 걸 수 있어요.", image: "img/products/08.svg" },

  // 트리 단품
  { id: 9, name: "베이직 그린 트리 120cm", category: "트리 단품", price: 22000, stock: 45, size: "120cm, 철제 받침 포함", desc: "가지고 있는 장식을 달기 좋은 기본 트리예요. 가지를 펼치기만 하면 완성됩니다.", image: "img/products/09.svg" },
  { id: 10, name: "베이직 그린 트리 150cm", category: "트리 단품", price: 32000, stock: 50, size: "150cm, 철제 받침 포함", desc: "거실에 가장 많이 놓는 높이의 기본 트리예요. 볼 오너먼트 24개 정도면 알맞게 찹니다.", image: "img/products/10.svg" },
  { id: 11, name: "풍성한 전나무 트리 180cm", category: "트리 단품", price: 59000, stock: 20, size: "180cm, 철제 받침 포함", desc: "가지 수를 늘려 기둥이 보이지 않게 만든 트리예요. 장식을 적게 달아도 비어 보이지 않아요.", image: "img/products/11.svg" },
  { id: 12, name: "눈 내린 스노우 트리 150cm", category: "트리 단품", price: 45000, stock: 24, size: "150cm, 철제 받침 포함", desc: "가지 끝에 눈이 쌓인 느낌을 살렸어요. 전구만 둘러도 겨울 숲 분위기가 납니다.", image: "img/products/12.svg" },
  { id: 13, name: "슬림 트리 150cm", category: "트리 단품", price: 35000, stock: 28, size: "150cm, 폭 60cm", desc: "폭을 줄인 좁은 트리예요. 소파 옆이나 매장 모서리처럼 틈이 좁은 곳에 들어갑니다.", image: "img/products/13.svg" },
  { id: 14, name: "퓨어 화이트 트리 120cm", category: "트리 단품", price: 29000, stock: 26, size: "120cm, 철제 받침 포함", desc: "어떤 색 오너먼트를 달아도 색이 또렷하게 보이는 흰색 트리예요.", image: "img/products/14.svg" },
  { id: 15, name: "미니 화분 트리 60cm", category: "트리 단품", price: 12900, stock: 70, size: "60cm, 빨간 화분 포함", desc: "빨간 화분에 심은 모양의 작은 트리예요. 테이블마다 하나씩 놓기 좋아요.", image: "img/products/15.svg" },
  { id: 16, name: "대형 매장 트리 240cm", category: "트리 단품", price: 129000, stock: 6, size: "240cm, 3단 조립", desc: "천장이 높은 공간을 위한 대형 트리예요. 3단으로 나뉘어 옮기고 보관하기 쉬워요.", image: "img/products/16.svg" },

  // 모루
  { id: 17, name: "반짝이 모루 레드", category: "모루", price: 1900, stock: 200, size: "길이 2m", desc: "트리에 두르면 바로 화사해지는 빨간 반짝이 모루예요. 120cm 트리에 두 줄이면 충분해요.", image: "img/products/17.svg" },
  { id: 18, name: "반짝이 모루 골드", category: "모루", price: 1900, stock: 200, size: "길이 2m", desc: "조명을 받으면 따뜻하게 빛나는 금색 모루예요. 초록 트리와 가장 잘 어울립니다.", image: "img/products/18.svg" },
  { id: 19, name: "반짝이 모루 실버", category: "모루", price: 1900, stock: 180, size: "길이 2m", desc: "흰색 트리나 창가 장식에 쓰기 좋은 은색 모루예요.", image: "img/products/19.svg" },
  { id: 20, name: "반짝이 모루 그린", category: "모루", price: 1900, stock: 150, size: "길이 2m", desc: "가지가 듬성듬성한 트리의 빈 곳을 채워 주는 초록 모루예요.", image: "img/products/20.svg" },
  { id: 21, name: "투톤 모루 레드그린", category: "모루", price: 3500, stock: 120, size: "길이 3m", desc: "빨강과 초록이 번갈아 나와 한 줄만 둘러도 장식이 끝나요. 계단 난간에도 좋아요.", image: "img/products/21.svg" },
  { id: 22, name: "폭신 눈꽃 모루 화이트", category: "모루", price: 2900, stock: 140, size: "길이 2m", desc: "털이 길고 폭신한 흰색 모루에 작은 눈꽃을 달았어요. 선반 위에 눈처럼 올려 보세요.", image: "img/products/22.svg" },
  { id: 23, name: "별 장식 모루 골드", category: "모루", price: 3200, stock: 110, size: "길이 3m", desc: "가는 금색 줄에 별이 달려 있어요. 볼을 많이 단 트리에도 답답하지 않게 어울려요.", image: "img/products/23.svg" },
  { id: 24, name: "공예용 모루 와이어 20개입", category: "모루", price: 2500, stock: 160, size: "30cm, 4색 5개씩", desc: "손으로 구부려 별이나 지팡이를 만드는 철사 모루예요. 아이와 함께 만들기 좋아요.", image: "img/products/24.svg" },

  // 오너먼트
  { id: 25, name: "유광 볼 레드 6개입", category: "오너먼트", price: 5900, stock: 90, size: "지름 6cm", desc: "빛을 반사하는 빨간 볼이에요. 떨어뜨려도 깨지지 않는 소재입니다.", image: "img/products/25.svg" },
  { id: 26, name: "무광 볼 그린 6개입", category: "오너먼트", price: 5900, stock: 85, size: "지름 6cm", desc: "차분한 초록색 무광 볼이에요. 유광 볼과 섞으면 트리가 깊어 보여요.", image: "img/products/26.svg" },
  { id: 27, name: "글리터 볼 골드 6개입", category: "오너먼트", price: 6500, stock: 80, size: "지름 6cm", desc: "반짝이를 입힌 금색 볼이에요. 전구 가까이에 달면 더 빛나요.", image: "img/products/27.svg" },
  { id: 28, name: "트리 탑 별 골드", category: "오너먼트", price: 7900, stock: 55, size: "높이 20cm", desc: "트리 꼭대기에 끼우는 입체 별이에요. 120cm에서 180cm 트리에 알맞은 크기예요.", image: "img/products/28.svg" },
  { id: 29, name: "펠트 양말 오너먼트", category: "오너먼트", price: 4500, stock: 75, size: "높이 14cm", desc: "작은 쪽지나 사탕을 넣을 수 있는 펠트 양말이에요. 현금 봉투를 넣어 선물해도 좋아요.", image: "img/products/29.svg" },
  { id: 30, name: "지팡이 사탕 오너먼트", category: "오너먼트", price: 3900, stock: 100, size: "높이 12cm, 2개입", desc: "가지에 걸기만 하면 되는 지팡이 모양 장식이에요. 먹는 사탕이 아닌 모형입니다.", image: "img/products/30.svg" },
  { id: 31, name: "눈사람 오너먼트", category: "오너먼트", price: 4900, stock: 70, size: "높이 10cm", desc: "모자와 초록 목도리를 두른 눈사람이에요. 트리 앞쪽 눈높이에 달아 보세요.", image: "img/products/31.svg" },
  { id: 32, name: "진저브레드 오너먼트", category: "오너먼트", price: 4500, stock: 72, size: "높이 11cm", desc: "생강 쿠키 모양의 가벼운 장식이에요. 선물 포장 끈에 묶어도 예뻐요.", image: "img/products/32.svg" },
  { id: 33, name: "솔방울 오너먼트 3개입", category: "오너먼트", price: 5500, stock: 65, size: "높이 7cm", desc: "빨간 리본을 묶은 솔방울이에요. 우드 톤 트리와 리스에 잘 어울립니다.", image: "img/products/33.svg" },
  { id: 34, name: "골드 벨 오너먼트", category: "오너먼트", price: 6900, stock: 60, size: "폭 12cm", desc: "초록 리본으로 묶은 종 한 쌍이에요. 문손잡이에 걸면 열 때마다 소리가 나요.", image: "img/products/34.svg" },
  { id: 35, name: "눈꽃 오너먼트 실버", category: "오너먼트", price: 3900, stock: 95, size: "지름 12cm", desc: "얇고 가벼운 눈꽃 장식이에요. 여러 개를 창문에 늘어뜨려도 좋아요.", image: "img/products/35.svg" },
  { id: 36, name: "스노우 하우스 유리볼", category: "오너먼트", price: 8900, stock: 40, size: "지름 9cm", desc: "투명한 볼 안에 눈 덮인 집과 나무가 들어 있어요. 유리라서 높은 가지에 달아 주세요.", image: "img/products/36.svg" },

  // 리스
  { id: 37, name: "클래식 레드 리본 리스", category: "리스", price: 24900, stock: 35, size: "지름 40cm", desc: "초록 잎에 빨간 열매와 큰 리본을 달았어요. 현관문에 걸었을 때 가장 익숙한 모습이에요.", image: "img/products/37.svg" },
  { id: 38, name: "내추럴 솔방울 리스", category: "리스", price: 27900, stock: 28, size: "지름 42cm", desc: "솔방울과 금빛 열매를 엮은 리스예요. 짙은 색 문에 걸면 더 돋보입니다.", image: "img/products/38.svg" },
  { id: 39, name: "골드 볼 리스", category: "리스", price: 29900, stock: 24, size: "지름 42cm", desc: "금색과 샴페인색 볼을 촘촘히 두른 화려한 리스예요. 매장 문이나 쇼윈도에 추천해요.", image: "img/products/39.svg" },
  { id: 40, name: "눈 덮인 베리 리스", category: "리스", price: 26900, stock: 26, size: "지름 40cm", desc: "눈이 앉은 잎 사이로 빨간 열매가 보여요. 흰 리본으로 마무리했습니다.", image: "img/products/40.svg" },
  { id: 41, name: "호랑가시 리스", category: "리스", price: 22900, stock: 30, size: "지름 38cm", desc: "매끈한 초록 잎과 빨간 열매만으로 만든 단정한 리스예요.", image: "img/products/41.svg" },
  { id: 42, name: "반달 덩굴 리스", category: "리스", price: 18900, stock: 38, size: "지름 35cm", desc: "덩굴 고리의 한쪽만 채운 여백 있는 리스예요. 액자처럼 벽에 걸어도 좋아요.", image: "img/products/42.svg" },
  { id: 43, name: "화이트 윈터 리스", category: "리스", price: 28900, stock: 20, size: "지름 42cm", desc: "흰 잎에 은색 볼과 눈꽃을 얹었어요. 크리스마스가 지나도 겨울 내내 걸 수 있어요.", image: "img/products/43.svg" },
  { id: 44, name: "미니 도어 리스", category: "리스", price: 9900, stock: 80, size: "지름 20cm", desc: "방문이나 냉장고, 의자 등받이에 거는 작은 리스예요. 여러 개를 나란히 걸어도 예뻐요.", image: "img/products/44.svg" },

  // 가랜드
  { id: 45, name: "베이직 전나무 가랜드", category: "가랜드", price: 12900, stock: 60, size: "길이 2.7m", desc: "창틀이나 난간에 두르는 기본 초록 가랜드예요. 가지고 있는 장식을 꽂아 꾸며 보세요.", image: "img/products/45.svg" },
  { id: 46, name: "LED 조명 가랜드", category: "가랜드", price: 21900, stock: 45, size: "길이 2.7m, 건전지 사용", desc: "전구가 감겨 있어 걸기만 하면 켜져요. 콘센트가 없는 자리에도 쓸 수 있어요.", image: "img/products/46.svg" },
  { id: 47, name: "레드 리본 가랜드", category: "가랜드", price: 18900, stock: 42, size: "길이 2.7m", desc: "리본 세 개와 빨간 열매가 달려 있어 따로 장식이 필요 없어요. 매장 카운터 앞에 잘 어울려요.", image: "img/products/47.svg" },
  { id: 48, name: "솔방울 가랜드", category: "가랜드", price: 16900, stock: 40, size: "길이 2m", desc: "솔방울이 촘촘히 달린 가랜드예요. 식탁 가운데에 길게 놓아도 좋아요.", image: "img/products/48.svg" },
  { id: 49, name: "우드 별 가랜드", category: "가랜드", price: 7900, stock: 75, size: "길이 2m, 별 7개", desc: "금색과 나무색 별이 번갈아 달려 있어요. 침대 머리맡이나 책장에 걸어 보세요.", image: "img/products/49.svg" },
  { id: 50, name: "펠트 깃발 가랜드", category: "가랜드", price: 6900, stock: 85, size: "길이 2m, 깃발 7개", desc: "눈꽃을 새긴 펠트 깃발이에요. 벽 한 면을 가장 저렴하게 채우는 방법이에요.", image: "img/products/50.svg" },
  { id: 51, name: "폼폼 볼 가랜드", category: "가랜드", price: 8900, stock: 70, size: "길이 2m, 볼 11개", desc: "보송한 털 볼을 이은 가랜드예요. 가벼워서 테이프로도 붙일 수 있어요.", image: "img/products/51.svg" },
  { id: 52, name: "오너먼트 볼 가랜드", category: "가랜드", price: 11900, stock: 55, size: "길이 2m, 볼 6개", desc: "높이가 다른 볼이 창가에서 살랑거려요. 트리 없이도 크리스마스 느낌이 나요.", image: "img/products/52.svg" }
];

// 회원 등급: minSpent 원 이상 구매하면 그 등급, rate 는 적립 비율(%)
const GRADES = [
  { id: 1, name: "새싹", minSpent: 0, rate: 1 },
  { id: 2, name: "묘목", minSpent: 100000, rate: 3 },
  { id: 3, name: "전나무", minSpent: 300000, rate: 5 },
  { id: 4, name: "별", minSpent: 600000, rate: 7 }
];

// 상품 분류와 첫 화면에 보여 줄 대표 상품 번호
const CATEGORIES = [
  { id: 1, name: "트리 세트", productId: 1 },
  { id: 2, name: "트리 단품", productId: 12 },
  { id: 3, name: "모루", productId: 21 },
  { id: 4, name: "오너먼트", productId: 27 },
  { id: 5, name: "리스", productId: 37 },
  { id: 6, name: "가랜드", productId: 47 }
];

// 가격 조건
const PRICE_RANGES = [
  { max: 5000, name: "5천 원 이하", desc: "모루와 작은 오너먼트로 있던 트리를 새롭게" },
  { max: 10000, name: "1만 원 이하", desc: "볼 세트, 깃발 가랜드, 미니 리스" },
  { max: 30000, name: "3만 원 이하", desc: "탁상 트리나 현관 리스로 한 자리 완성" },
  { max: 70000, name: "7만 원 이하", desc: "거실에 놓는 150cm 완성 트리 세트까지" }
];

// 가입 포인트와 배송비
const SHOP = { joinPoint: 3000, shippingFee: 3000, freeShippingFrom: 50000 };


/* =========================================================
   2. 저장소
   지금은 브라우저(localStorage)에 저장합니다.
   데이터베이스를 연결할 때는 주로 이 부분을 바꾸면 됩니다.
   ========================================================= */
const memory = {};   // 브라우저가 저장을 막은 경우에 잠깐 쓰는 공간

function load(name, fallback) {
  try {
    const text = localStorage.getItem("treehouse." + name);
    if (text !== null) return JSON.parse(text);
  } catch (e) { /* 저장소를 쓸 수 없으면 아래 memory 를 사용 */ }
  return name in memory ? JSON.parse(memory[name]) : fallback;
}

function save(name, value) {
  const text = JSON.stringify(value);
  memory[name] = text;
  try { localStorage.setItem("treehouse." + name, text); } catch (e) { /* memory 에만 저장 */ }
}

// 회원
const getUsers = () => load("users", []);
const getUser = () => getUsers().find((user) => user.id === load("session", null)) || null;
function saveUser(user) {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === user.id);
  if (index >= 0) users[index] = user; else users.push(user);
  save("users", users);
}

// 주문
const getOrders = () => load("orders", []);

// 재고: 처음 재고에서 이 브라우저로 주문한 수량을 뺍니다
const getProduct = (id) => PRODUCTS.find((product) => product.id === Number(id));
const getStock = (product) => Math.max(0, product.stock - (load("sold", {})[product.id] || 0));

// 장바구니: 손님은 "guest", 회원은 회원 번호별로 따로 저장합니다
const cartKey = () => "cart." + (load("session", null) || "guest");
const saveCart = (cart) => save(cartKey(), cart);
function getCart() {
  return load(cartKey(), []).filter((line) => getProduct(line.productId) && line.quantity > 0);
}

// 비밀번호는 그대로 저장하지 않고 알아볼 수 없는 값으로 바꿔 저장합니다.
// 실제 서비스에서는 반드시 서버(데이터베이스 쪽)의 로그인 기능을 사용해야 합니다.
async function hashPassword(password, salt) {
  const text = salt + ":" + password;
  if (window.crypto && crypto.subtle) {
    const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  let hash = 5381;
  for (const letter of text) hash = (hash * 33 + letter.codePointAt(0)) >>> 0;
  return "simple-" + hash.toString(16);
}


/* =========================================================
   3. 계산
   ========================================================= */
const won = (number) => number.toLocaleString("ko-KR") + "원";
const pointText = (number) => number.toLocaleString("ko-KR") + "P";
const dateText = (iso) => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });

// 누적 구매 금액에 맞는 등급
function getGrade(spent) {
  return GRADES.filter((grade) => spent >= grade.minSpent).pop();
}

// 장바구니 합계. 포인트는 상품 금액까지만 쓸 수 있고, 적립은 포인트를 뺀 상품 금액으로 계산합니다
function getTotals(cart, user, wantPoint) {
  const subtotal = cart.reduce((sum, line) => sum + getProduct(line.productId).price * line.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= SHOP.freeShippingFrom ? 0 : SHOP.shippingFee;
  const maxPoint = user ? Math.min(user.point, subtotal) : 0;
  const usedPoint = Math.min(Math.max(0, Math.floor(Number(wantPoint) || 0)), maxPoint);
  const rate = user ? getGrade(user.spent).rate : GRADES[0].rate;
  const earnedPoint = Math.floor((subtotal - usedPoint) * rate / 100);
  return { subtotal, shipping, maxPoint, usedPoint, rate, earnedPoint, total: subtotal - usedPoint + shipping };
}


/* =========================================================
   4. 화면 도우미
   ========================================================= */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// 사용자가 입력한 글자를 안전하게 화면에 넣기 위한 처리
function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

let toastTimer;
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("is-on"), 2600);
}

function go(path) {
  if (location.hash === "#" + path) render(); else location.hash = path;
}

function productCard(product) {
  const soldOut = getStock(product) === 0;
  return `<li class="product">
    <img src="${product.image}" width="600" height="600" loading="lazy" alt="">
    <h3><a href="#/product/${product.id}">${esc(product.name)}</a></h3>
    <p class="size">${esc(product.size)}</p>
    <p class="price">${won(product.price)}</p>
    <button type="button" class="add" data-add="${product.id}" aria-label="${esc(product.name)} 장바구니 담기" ${soldOut ? "disabled" : ""}>${soldOut ? "품절" : "장바구니 담기"}</button>
  </li>`;
}

const summaryRow = (name, value, className) => `<div class="${className || ""}"><dt>${name}</dt><dd>${value}</dd></div>`;

function updateHeader() {
  const user = getUser();
  $$("[data-guest]").forEach((el) => { el.hidden = Boolean(user); });
  $$("[data-member]").forEach((el) => { el.hidden = !user; });
  $("#cart-count").textContent = getCart().reduce((sum, line) => sum + line.quantity, 0);
}


/* =========================================================
   5. 장바구니
   ========================================================= */
function addToCart(productId, quantity) {
  const product = getProduct(productId);
  const cart = getCart();
  const line = cart.find((item) => item.productId === product.id);
  const already = line ? line.quantity : 0;
  if (already + quantity > getStock(product)) {
    toast(`재고가 ${getStock(product)}개라 더 담을 수 없어요`);
    return false;
  }
  if (line) line.quantity += quantity; else cart.push({ productId: product.id, quantity });
  saveCart(cart);
  updateHeader();
  toast(`${product.name}, 장바구니에 담았어요`);
  return true;
}

function changeQuantity(productId, change) {
  const cart = getCart();
  const line = cart.find((item) => item.productId === productId);
  if (!line) return;
  const stock = getStock(getProduct(productId));
  // 재고보다 많이 담겨 있으면 재고 수량으로 맞춥니다
  line.quantity = Math.max(1, Math.min(line.quantity + change, Math.max(1, stock)));
  saveCart(cart);
  renderCart();
}

function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.productId !== productId));
  renderCart();
  toast("장바구니에서 삭제했어요");
}

function renderCart() {
  const cart = getCart();
  $("#cart-content").hidden = cart.length === 0;
  $("#cart-empty").hidden = cart.length > 0;
  $("#cart-list").innerHTML = cart.map((line) => {
    const product = getProduct(line.productId);
    const stock = getStock(product);
    const name = esc(product.name);
    return `<li>
      <img src="${product.image}" width="110" height="110" alt="">
      <div>
        <h2><a href="#/product/${product.id}">${name}</a></h2>
        <div class="stepper">
          <button type="button" data-change="-1" data-id="${product.id}" aria-label="${name} 수량 줄이기" ${line.quantity <= 1 ? "disabled" : ""}>−</button>
          <output>${line.quantity}</output>
          <button type="button" data-change="1" data-id="${product.id}" aria-label="${name} 수량 늘리기" ${line.quantity >= stock ? "disabled" : ""}>+</button>
        </div>
        ${line.quantity > stock ? `<p class="error">${stock === 0 ? "품절되었어요. 삭제해 주세요." : `남은 재고는 ${stock}개예요. 수량을 줄여 주세요.`}</p>` : ""}
      </div>
      <div class="line-end">
        <p class="line-price">${won(product.price * line.quantity)}</p>
        <button type="button" class="text-button" data-remove="${product.id}" aria-label="${name} 삭제">삭제</button>
      </div>
    </li>`;
  }).join("");

  const user = getUser();
  const totals = getTotals(cart, user, 0);
  $("#cart-summary").innerHTML =
    summaryRow("상품 금액", won(totals.subtotal)) +
    summaryRow("배송비", totals.shipping ? won(totals.shipping) : "무료") +
    summaryRow("합계", won(totals.total), "total") +
    summaryRow(`적립 예정 (${totals.rate}%)`, pointText(totals.earnedPoint), "point");
  const left = SHOP.freeShippingFrom - totals.subtotal;
  $("#cart-shipping-note").textContent = left > 0 ? `${won(left)} 더 담으면 배송비가 무료예요.` : "배송비가 무료예요.";
  updateHeader();
}


/* =========================================================
   6. 상품 목록 · 검색 · 상세
   ========================================================= */
function shopLink(params, changes) {
  const next = new URLSearchParams(params);
  Object.entries(changes).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
  const query = next.toString();
  return "/shop" + (query ? "?" + query : "");
}

function renderShop(params) {
  const category = params.get("category") || "";
  const keyword = (params.get("q") || "").trim();
  const maxPrice = Number(params.get("price")) || 0;
  const sort = params.get("sort") || "";

  // 띄어쓰기로 나눈 검색어가 모두 들어 있는 상품만 찾습니다
  const words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
  const list = PRODUCTS.filter((product) => {
    const text = `${product.name} ${product.category} ${product.desc} ${product.size}`.toLowerCase();
    return (!category || product.category === category)
      && (!maxPrice || product.price <= maxPrice)
      && words.every((word) => text.includes(word));
  });
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ko"));

  $("#shop-title").textContent = keyword ? `‘${keyword}’ 검색 결과` : category || "전체 상품";
  $("#category-chips").innerHTML = ["", ...CATEGORIES.map((c) => c.name)].map((name) =>
    `<a class="chip" href="#${esc(shopLink(params, { category: name }))}" ${name === category ? 'aria-current="true"' : ""}>${name || "전체"}</a>`).join("");
  $("#price-filter").innerHTML = '<option value="">전체</option>' + PRICE_RANGES.map((range) => `<option value="${range.max}">${range.name}</option>`).join("");
  $("#price-filter").value = PRICE_RANGES.some((range) => range.max === maxPrice) ? String(maxPrice) : "";
  $("#sort-select").value = sort;
  $("#search-input").value = keyword;
  $("#result-count").textContent = `상품 ${list.length}개`;
  $("#product-list").innerHTML = list.map(productCard).join("");
  $("#product-empty").hidden = list.length > 0;
}

let detailQuantity = 1;
function renderProduct(id) {
  const product = getProduct(id);
  if (!product) return false;
  const stock = getStock(product);
  const user = getUser();
  const rate = getGrade(user ? user.spent : 0).rate;
  detailQuantity = 1;
  $("#product-detail").innerHTML = `<div class="detail">
    <img src="${product.image}" width="600" height="600" alt="${esc(product.name)} 그림">
    <div>
      <a class="back" href="#/shop?category=${encodeURIComponent(product.category)}">${product.category}</a>
      <h1>${esc(product.name)}</h1>
      <p>${esc(product.desc)}</p>
      <p class="price">${won(product.price)}</p>
      <dl>
        <dt>규격</dt><dd>${esc(product.size)}</dd>
        <dt>재고</dt><dd>${stock ? stock + "개" : "품절"}</dd>
        <dt>적립</dt><dd>${pointText(Math.floor(product.price * rate / 100))} (${rate}%)</dd>
        <dt>배송비</dt><dd>${won(SHOP.shippingFee)}, ${won(SHOP.freeShippingFrom)} 이상 무료</dd>
      </dl>
      <div class="buy-row">
        <div class="stepper">
          <button type="button" data-detail="-1" aria-label="수량 줄이기" disabled>−</button>
          <output id="detail-quantity">1</output>
          <button type="button" data-detail="1" aria-label="수량 늘리기" ${stock <= 1 ? "disabled" : ""}>+</button>
        </div>
        <button type="button" class="button ghost" id="detail-add" data-id="${product.id}" ${stock ? "" : "disabled"}>장바구니 담기</button>
        <button type="button" class="button" id="detail-buy" data-id="${product.id}" ${stock ? "" : "disabled"}>바로 주문하기</button>
      </div>
    </div>
  </div>`;
  $("#related-list").innerHTML = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4).map(productCard).join("");
  return product.name;
}


/* =========================================================
   7. 회원가입 · 로그인
   ========================================================= */
let nextPath = "";   // 로그인한 뒤 돌아갈 화면

function startSession(user) {
  // 로그인 전에 담은 상품을 회원 장바구니로 옮깁니다
  const guestCart = load("cart.guest", []);
  save("session", user.id);
  const cart = getCart();
  guestCart.forEach((guestLine) => {
    const product = getProduct(guestLine.productId);
    if (!product) return;
    const line = cart.find((item) => item.productId === product.id);
    if (line) line.quantity = Math.min(line.quantity + guestLine.quantity, Math.max(1, getStock(product)));
    else cart.push(guestLine);
  });
  saveCart(cart);
  save("cart.guest", []);
  const path = nextPath || "/mypage";
  nextPath = "";
  updateHeader();
  go(path);
}

async function signup(form) {
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  const error = $("#signup-error");
  error.textContent = "";
  if (!name) { error.textContent = "이름을 입력해 주세요."; return; }
  if (password !== form.elements.password2.value) { error.textContent = "비밀번호가 서로 달라요. 다시 확인해 주세요."; return; }

  const id = "U" + Date.now();
  const passwordHash = await hashPassword(password, id);
  if (getUsers().some((user) => user.email === email)) { error.textContent = "이미 가입한 이메일이에요. 로그인해 주세요."; return; }
  const joinedAt = new Date().toISOString();
  const user = {
    id, name, email, passwordHash, joinedAt,
    phone: "", address: "",
    spent: 0,
    point: SHOP.joinPoint,
    pointHistory: [{ date: joinedAt, reason: "회원가입 축하", amount: SHOP.joinPoint }]
  };
  saveUser(user);
  form.reset();
  startSession(user);
  toast(`가입을 환영해요. ${pointText(SHOP.joinPoint)}를 드렸어요`);
}

async function login(form) {
  const email = form.elements.email.value.trim().toLowerCase();
  const user = getUsers().find((u) => u.email === email);
  const passwordHash = user && await hashPassword(form.elements.password.value, user.id);
  if (!user || user.passwordHash !== passwordHash) {
    $("#login-error").textContent = "이메일이나 비밀번호가 맞지 않아요.";
    return;
  }
  $("#login-error").textContent = "";
  form.reset();
  startSession(user);
  toast(`${user.name}님, 반가워요`);
}

function logout() {
  save("session", null);
  nextPath = "";
  updateHeader();
  go("/");
  toast("로그아웃했어요");
}


/* =========================================================
   8. 체험 결제 · 주문
   ========================================================= */
function renderCheckout() {
  const user = getUser();
  const form = $("#checkout-form");
  form.elements.name.value = user.name;
  form.elements.phone.value = user.phone;
  form.elements.address.value = user.address;
  form.elements.memo.value = "";
  form.elements.point.value = 0;
  $("#checkout-error").textContent = "";
  $("#checkout-lines").innerHTML = getCart().map((line) => {
    const product = getProduct(line.productId);
    return `<li><span>${esc(product.name)} × ${line.quantity}</span><span>${won(product.price * line.quantity)}</span></li>`;
  }).join("");
  renderCheckoutTotal();
}

function renderCheckoutTotal() {
  const user = getUser();
  if (!user) return;
  const input = $("#order-point");
  const totals = getTotals(getCart(), user, input.value);
  input.max = totals.maxPoint;
  $("#point-balance").textContent = `보유 ${pointText(user.point)}`;
  $("#checkout-summary").innerHTML =
    summaryRow("상품 금액", won(totals.subtotal)) +
    summaryRow("포인트 사용", totals.usedPoint ? "−" + won(totals.usedPoint) : won(0)) +
    summaryRow("배송비", totals.shipping ? won(totals.shipping) : "무료") +
    summaryRow("결제 금액", won(totals.total), "total") +
    summaryRow(`적립 예정 (${getGrade(user.spent).name} ${totals.rate}%)`, pointText(totals.earnedPoint), "point");
}

function placeOrder(form) {
  const user = getUser();
  const cart = getCart();
  const error = $("#checkout-error");
  if (!user) { go("/login"); return; }
  if (cart.length === 0) { go("/cart"); return; }

  const short = cart.map((line) => ({ line, product: getProduct(line.productId) })).find(({ line, product }) => line.quantity > getStock(product));
  if (short) {
    error.textContent = `${short.product.name}의 남은 재고는 ${getStock(short.product)}개예요. 장바구니에서 수량을 바꿔 주세요.`;
    return;
  }
  const name = form.elements.name.value.trim();
  const address = form.elements.address.value.trim();
  if (!name || !address) { error.textContent = "이름과 주소를 입력해 주세요."; return; }

  const totals = getTotals(cart, user, form.elements.point.value);
  const gradeBefore = getGrade(user.spent);
  const now = new Date().toISOString();
  const orders = getOrders();
  const order = {
    id: "T" + Date.now(),
    userId: user.id,
    date: now,
    status: "체험 결제 완료",
    items: cart.map((line) => {
      const product = getProduct(line.productId);
      return { productId: product.id, name: product.name, price: product.price, quantity: line.quantity };
    }),
    receiver: { name, phone: form.elements.phone.value.trim(), address, memo: form.elements.memo.value.trim() },
    subtotal: totals.subtotal, usedPoint: totals.usedPoint, shipping: totals.shipping, total: totals.total,
    earnedPoint: totals.earnedPoint, rate: totals.rate
  };
  orders.push(order);
  save("orders", orders);

  // 재고 줄이기
  const sold = load("sold", {});
  cart.forEach((line) => { sold[line.productId] = (sold[line.productId] || 0) + line.quantity; });
  save("sold", sold);

  // 포인트와 누적 구매 금액(배송비 제외) 반영
  if (order.usedPoint) user.pointHistory.push({ date: now, reason: `주문 ${order.id} 사용`, amount: -order.usedPoint });
  if (order.earnedPoint) user.pointHistory.push({ date: now, reason: `주문 ${order.id} 적립 (${order.rate}%)`, amount: order.earnedPoint });
  user.point += order.earnedPoint - order.usedPoint;
  user.spent += order.subtotal - order.usedPoint;
  user.phone = order.receiver.phone;
  user.address = address;
  saveUser(user);
  saveCart([]);
  updateHeader();
  go("/order/" + order.id);

  const gradeAfter = getGrade(user.spent);
  toast(gradeAfter.id > gradeBefore.id ? `${gradeAfter.name} 등급이 되었어요. 다음 주문부터 ${gradeAfter.rate}% 적립돼요` : "체험 결제를 마쳤어요");
}

function renderOrder(id) {
  const user = getUser();
  const order = getOrders().find((o) => o.id === id && o.userId === user.id);
  if (!order) return false;
  $("#order-detail").innerHTML = `
    <h1>${order.status}</h1>
    <p>주문 번호 ${order.id}, ${dateText(order.date)}</p>
    <div class="summary">
      <ul class="order-lines">${order.items.map((item) => `<li><span>${esc(item.name)} × ${item.quantity}</span><span>${won(item.price * item.quantity)}</span></li>`).join("")}</ul>
      <dl>
        ${summaryRow("상품 금액", won(order.subtotal))}
        ${summaryRow("포인트 사용", order.usedPoint ? "−" + won(order.usedPoint) : won(0))}
        ${summaryRow("배송비", order.shipping ? won(order.shipping) : "무료")}
        ${summaryRow("결제 금액", won(order.total), "total")}
        ${summaryRow(`적립 포인트 (${order.rate}%)`, pointText(order.earnedPoint), "point")}
      </dl>
    </div>
    <h2>받는 분</h2>
    <p class="address-box">${esc(order.receiver.name)}, ${esc(order.receiver.phone)}<br>${esc(order.receiver.address)}${order.receiver.memo ? "<br>" + esc(order.receiver.memo) : ""}</p>
    <p class="note">체험 결제라서 실제로 돈이 나가거나 상품이 배송되지 않습니다.</p>
    <div class="buy-row">
      <a class="button ghost" href="#/mypage">주문 내역 보기</a>
      <a class="button" href="#/shop">계속 둘러보기</a>
    </div>`;
  return "주문 " + order.id;
}

function renderMypage() {
  const user = getUser();
  const grade = getGrade(user.spent);
  const next = GRADES.find((g) => g.minSpent > user.spent);
  $("#mypage-title").textContent = `${user.name}님의 마이페이지`;
  $("#my-status").innerHTML = `
    <dl><dt>회원 등급</dt><dd>${grade.name} (${grade.rate}% 적립)</dd></dl>
    <dl><dt>포인트</dt><dd class="point">${pointText(user.point)}</dd></dl>
    <dl><dt>누적 구매 금액</dt><dd>${won(user.spent)}</dd></dl>
    <div class="next">${next
      ? `<label for="grade-progress">${won(next.minSpent - user.spent)} 더 구매하면 ${next.name} 등급, ${next.rate}% 적립</label>
         <progress id="grade-progress" max="${next.minSpent - grade.minSpent}" value="${user.spent - grade.minSpent}"></progress>`
      : "가장 높은 등급이에요."}</div>`;

  const orders = getOrders().filter((order) => order.userId === user.id).reverse();
  $("#order-list").innerHTML = orders.map((order) => {
    const count = order.items.length - 1;
    return `<li><a href="#/order/${order.id}">
      <span><span class="order-name">${esc(order.items[0].name)}${count ? ` 외 ${count}개 상품` : ""}</span><span class="sub">${dateText(order.date)}, ${order.status}</span></span>
      <strong>${won(order.total)}</strong></a></li>`;
  }).join("") || '<li class="list-empty">아직 주문이 없어요. <a href="#/shop">상품 보러 가기</a></li>';
  $("#point-list").innerHTML = user.pointHistory.slice().reverse().map((item) =>
    `<li><span>${esc(item.reason)}<span class="sub">${dateText(item.date)}</span></span><strong>${item.amount > 0 ? "+" : "−"}${pointText(Math.abs(item.amount))}</strong></li>`).join("");
}


/* =========================================================
   9. 첫 화면
   ========================================================= */
function renderHome() {
  $("#village-list").innerHTML = CATEGORIES.map((category) =>
    `<li><a href="#/shop?category=${encodeURIComponent(category.name)}">
      <span class="cottage"><img src="${getProduct(category.productId).image}" width="600" height="600" alt=""></span>
      <span class="cottage-name">${category.name}</span></a></li>`).join("");
  $("#home-sets").innerHTML = [1, 2, 4, 6].map((id) => productCard(getProduct(id))).join("");
  $("#home-small").innerHTML = [18, 29, 44, 50].map((id) => productCard(getProduct(id))).join("");
  $("#budget-list").innerHTML = PRICE_RANGES.map((range) =>
    `<li><a href="#/shop?price=${range.max}"><strong>${range.name}</strong><span class="what">${range.desc}</span><span class="many">상품 ${PRODUCTS.filter((p) => p.price <= range.max).length}개</span></a></li>`).join("");
  $("#join-point").textContent = pointText(SHOP.joinPoint);
  $("#grade-tree").innerHTML = GRADES.slice().reverse().map((grade) =>
    `<li><strong>${grade.name} ${grade.rate}%</strong><span>${grade.minSpent ? won(grade.minSpent) + " 이상" : "가입하면 바로"}</span></li>`).join("");
}

// 슬라이드: 6초마다 다음 사진으로 바뀝니다
const SLIDE_TIME = 6000;
let slideIndex = 0;
let slideTimer = null;
let slidePaused = false;

function showSlide(index) {
  const photos = $$(".slide-photo");
  slideIndex = (index + photos.length) % photos.length;
  photos.forEach((el, i) => {
    el.classList.toggle("is-active", i === slideIndex);
    el.setAttribute("aria-hidden", String(i !== slideIndex));
  });
  $$(".slide-text").forEach((el, i) => el.classList.toggle("is-active", i === slideIndex));
  $$(".slide-dot").forEach((el, i) => {
    el.classList.toggle("is-active", i === slideIndex);
    if (i === slideIndex) el.setAttribute("aria-current", "true"); else el.removeAttribute("aria-current");
  });
}

function runSlides(isHome) {
  clearInterval(slideTimer);
  if (isHome && !slidePaused) slideTimer = setInterval(() => showSlide(slideIndex + 1), SLIDE_TIME);
}


/* =========================================================
   10. 주소(#/...)에 맞는 화면 보여 주기
   ========================================================= */
const TITLES = { home: "크리스마스 트리와 오너먼트", shop: "상품", cart: "장바구니", checkout: "주문하기", login: "로그인", signup: "회원가입", mypage: "마이페이지", notfound: "찾는 화면이 없어요" };

function render() {
  const hash = location.hash.slice(1) || "/";
  const [path, query] = [hash.split("?")[0], hash.split("?").slice(1).join("?")];
  const [, page, id] = path.split("/");
  const params = new URLSearchParams(query);
  const user = getUser();
  let view = page || "home";
  let title = "";

  // 로그인이 필요한 화면
  if (["mypage", "checkout", "order"].includes(view) && !user) {
    nextPath = path;
    toast("로그인하면 이어서 볼 수 있어요");
    location.replace("#/login");
    return;
  }
  if (["login", "signup"].includes(view) && user) { location.replace("#/mypage"); return; }
  if (view === "checkout" && getCart().length === 0) { location.replace("#/cart"); return; }

  if (view === "home") renderHome();
  else if (view === "shop") { renderShop(params); title = $("#shop-title").textContent; }
  else if (view === "product") title = renderProduct(id);
  else if (view === "cart") renderCart();
  else if (view === "checkout") renderCheckout();
  else if (view === "order") title = renderOrder(id);
  else if (view === "mypage") renderMypage();
  else if (!["login", "signup"].includes(view)) title = false;
  if (title === false) view = "notfound";

  $$(".view").forEach((el) => { el.hidden = el.dataset.view !== view; });
  document.title = `${title || TITLES[view]} | 트리하우스`;
  if (view !== "shop") $("#search-input").value = "";

  // 지금 보고 있는 분류를 메뉴에 표시
  const current = view === "shop" ? params.get("category") || (params.get("q") ? null : "전체 상품") : null;
  $$("#nav-list a").forEach((link) => {
    if (link.textContent === current) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  updateHeader();
  runSlides(view === "home");
}


/* =========================================================
   11. 버튼과 입력 연결
   ========================================================= */
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;

  if (data.add) addToCart(Number(data.add), 1);
  if (data.change) {
    changeQuantity(Number(data.id), Number(data.change));
    // 화면을 다시 그린 뒤에도 키보드 위치를 유지합니다
    const same = $(`[data-change="${data.change}"][data-id="${data.id}"]:not(:disabled)`) || $(`[data-change][data-id="${data.id}"]:not(:disabled)`);
    if (same) same.focus({ preventScroll: true });
  }
  if (data.remove) { removeFromCart(Number(data.remove)); $("#main").focus({ preventScroll: true }); }

  if (data.detail) {
    const stock = getStock(getProduct($("#detail-add").dataset.id));
    detailQuantity = Math.max(1, Math.min(detailQuantity + Number(data.detail), stock));
    $("#detail-quantity").textContent = detailQuantity;
    $('[data-detail="-1"]').disabled = detailQuantity <= 1;
    $('[data-detail="1"]').disabled = detailQuantity >= stock;
  }
  if (button.id === "detail-add") addToCart(Number(data.id), detailQuantity);
  if (button.id === "detail-buy" && addToCart(Number(data.id), detailQuantity)) go("/checkout");

  if (button.id === "logout-button") logout();
  if (button.id === "use-all-point") {
    $("#order-point").value = getTotals(getCart(), getUser(), 0).maxPoint;
    renderCheckoutTotal();
  }

  if (data.slide) { showSlide(Number(data.slide)); runSlides(true); }
  if (button.id === "slide-pause") {
    slidePaused = !slidePaused;
    button.textContent = slidePaused ? "재생" : "멈춤";
    runSlides(true);
  }
});

$("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  go(shopLink("", { q: $("#search-input").value.trim() }));
});

function changeFilter(changes) {
  const query = location.hash.split("?").slice(1).join("?");
  go(shopLink(query, changes));
}
$("#price-filter").addEventListener("change", (event) => changeFilter({ price: event.target.value }));
$("#sort-select").addEventListener("change", (event) => changeFilter({ sort: event.target.value }));

$("#signup-form").addEventListener("submit", (event) => { event.preventDefault(); signup(event.target); });
$("#login-form").addEventListener("submit", (event) => { event.preventDefault(); login(event.target); });
$("#checkout-form").addEventListener("submit", (event) => { event.preventDefault(); placeOrder(event.target); });
$("#order-point").addEventListener("input", renderCheckoutTotal);

$("#skip-link").addEventListener("click", (event) => { event.preventDefault(); $("#main").focus(); });

window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
  $("#main").focus({ preventScroll: true });
});

showSlide(0);
render();
