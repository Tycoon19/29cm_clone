export type Product = {
  id: string
  brand: string
  name: string
  discount?: number
  price: number
  thumbnail: string
  coupon?: boolean
  freeShipping?: boolean | "conditional"
  isNew?: boolean
  exclusive?: boolean
  likes: string
  link: string
}

export type SizeRow = {
  size: string
  values: string[]
}

export type SizeTable = {
  columns: string[]
  rows: SizeRow[]
}

export type Review = {
  id: string
  author: string
  rating: number
  option: string
  body: string
  date: string
  image?: string
}

export type ProductDetail = Product & {
  productNumber: string
  originalPrice: number
  rating: number
  reviewCount: number
  images: string[]
  sizeOptions: string[]
  description: string
  brandDescription: string
  sizeTable: SizeTable
  reviews: Review[]
}

export type Editorial = {
  id: string
  image: string
  title: string
  subtitle: string
  products: Product[]
}

export type PromoBanner = {
  id: string
  image: string
  label: string
  headline?: string
  description?: string
  bg: string
  textTone?: "light" | "dark"
}

export const navMenus = [
  "BEST",
  "WOMEN",
  "MEN",
  "INTERIOR",
  "KITCHEN",
  "ELECTRONICS",
  "DIGITAL",
  "BEAUTY",
  "FOOD",
  "LEISURE",
  "KIDS",
  "CULTURE",
  "EARTH",
]

// Product detail links — cards randomly point to one of these
const PRODUCT_LINKS = [
  "https://www.29cm.co.kr/product/catalog/3334662",
  "https://www.29cm.co.kr/product/catalog/2770300",
  "https://www.29cm.co.kr/product/catalog/3950836",
]

function randomLink() {
  return PRODUCT_LINKS[Math.floor(Math.random() * PRODUCT_LINKS.length)]
}

const U = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const promoBanners: PromoBanner[] = [
  {
    id: "promo-1",
    image: U("photo-1591561954557-26941169b49e", 900),
    label: "가방/잡화데이 20%",
    bg: "#7CFC00",
    textTone: "dark",
  },
  {
    id: "promo-2",
    image: U("photo-1607082348824-0a96f2a4b9da", 900),
    label: "야구위크",
    headline: "이구위크 첫 구매 혜택",
    description: "첫 구매 쿠폰으로 새로운 최애 브랜드를 찾아요",
    bg: "#9EF01A",
    textTone: "dark",
  },
  {
    id: "promo-3",
    image: U("photo-1556740738-b6a63e27c4df", 900),
    label: "최애 브랜드와 취향 탐험",
    headline: "최애 브랜드와 취향 탐험",
    description: "2026. 6. 1. - 6. 11.",
    bg: "#52B788",
    textTone: "dark",
  },
]

export const showcaseEditorials: Editorial[] = [
  {
    id: "ed-teket",
    image: U("photo-1492562080023-ab3db95bfbce", 800),
    title: "TEKET",
    subtitle: "테켓 원브랜드데이 29%",
    products: [],
  },
  {
    id: "ed-somewhere",
    image: U("photo-1524504388940-b1c1722653e1", 800),
    title: "SOMEWHERE BUTTER",
    subtitle: "썸웨어버터",
    products: [],
  },
]

const philips: Product[] = [
  {
    id: "p1",
    brand: "필립스생활가전",
    name: "필립스 바리스티나 에스프레소 커피머신 화이트",
    discount: 31,
    price: 480000,
    thumbnail: U("photo-1517256064527-09c73fc73e38", 400),
    freeShipping: true,
    likes: "257",
    link: randomLink(),
  },
  {
    id: "p2",
    brand: "필립스생활가전",
    name: "필립스 바리스티나 에스프레소 커피머신 블랙",
    discount: 31,
    price: 480000,
    thumbnail: U("photo-1606937295547-bc0f668595f3", 400),
    freeShipping: true,
    likes: "65",
    link: randomLink(),
  },
  {
    id: "p3",
    brand: "필립스생활가전",
    name: "[두가지 원두 컨테이너] 필립스 바리스티나",
    discount: 37,
    price: 569000,
    thumbnail: U("photo-1495474472287-4d71bcdd2085", 400),
    freeShipping: true,
    isNew: true,
    likes: "9",
    link: randomLink(),
  },
]

const kitchen: Product[] = [
  {
    id: "k1",
    brand: "장네론 라귀올",
    name: "[선물포장] 장네론 라귀올 버터나이프&치즈나이프",
    discount: 36,
    price: 39620,
    thumbnail: U("photo-1556910103-1c02745aae4d", 400),
    coupon: true,
    freeShipping: "conditional",
    likes: "8K",
    link: randomLink(),
  },
  {
    id: "k2",
    brand: "데펜소",
    name: "DEFENSO KIM 시리즈 01 / 4.2L",
    discount: 5,
    price: 102600,
    thumbnail: U("photo-1584990347449-a2d4c2c9a4d9", 400),
    likes: "1K",
    link: randomLink(),
  },
  {
    id: "k3",
    brand: "소리야나기",
    name: "소리야나기 스텐 커트러리",
    discount: 84,
    price: 5040,
    thumbnail: U("photo-1607344645866-009c320b63e0", 400),
    coupon: true,
    freeShipping: "conditional",
    likes: "5K",
    link: randomLink(),
  },
]

const unionBlue: Product[] = [
  {
    id: "u1",
    brand: "유니온 블루",
    name: "LAUNDRY SHIRT (ICE BLUE)",
    discount: 34,
    price: 41170,
    thumbnail: U("photo-1602810318383-e386cc2a3ccf", 400),
    freeShipping: true,
    likes: "79",
    link: randomLink(),
  },
  {
    id: "u2",
    brand: "유니온 블루",
    name: "LAUNDRY SMALL CHECK SHIRT [CHARCOAL]",
    discount: 25,
    price: 53790,
    thumbnail: U("photo-1596755094514-f87e34085b2c", 400),
    freeShipping: true,
    likes: "120",
    link: randomLink(),
  },
  {
    id: "u3",
    brand: "유니온 블루",
    name: "SMALL CHECK SUNDAY SHIRT [CHARCOAL]",
    discount: 29,
    price: 48680,
    thumbnail: U("photo-1620799140408-edc6dcb6d633", 400),
    freeShipping: true,
    likes: "210",
    link: randomLink(),
  },
]

const rab: Product[] = [
  {
    id: "r1",
    brand: "랩",
    name: "Rab 보리얼리스 알파인 후디 Dark Pollen",
    discount: 20,
    price: 120000,
    thumbnail: U("photo-1551028719-00167b16eac5", 400),
    freeShipping: "conditional",
    likes: "11",
    link: randomLink(),
  },
  {
    id: "r2",
    brand: "랩",
    name: "Rab 보리얼리스 후디 Dark Melba",
    discount: 20,
    price: 120000,
    thumbnail: U("photo-1591047139829-d91aecb6caea", 400),
    freeShipping: "conditional",
    likes: "19",
    link: randomLink(),
  },
  {
    id: "r3",
    brand: "랩",
    name: "Rab 보리얼리스 후디 Dark Pollen",
    discount: 20,
    price: 120000,
    thumbnail: U("photo-1547949003-9792a18a2601", 400),
    freeShipping: "conditional",
    likes: "37",
    link: randomLink(),
  },
]

const hera: Product[] = [
  {
    id: "h1",
    brand: "헤라",
    name: "블랙 쿠션 파운데이션 듀오 SPF34/PA++",
    discount: 19,
    price: 60070,
    thumbnail: U("photo-1522335789203-aabd1fc54bc9", 400),
    coupon: true,
    freeShipping: "conditional",
    likes: "3K",
    link: randomLink(),
  },
  {
    id: "h2",
    brand: "헤라",
    name: "리플렉션 스킨 글로우 쿠션 파운데이션 15호",
    discount: 19,
    price: 48710,
    thumbnail: U("photo-1596462502278-27bfdc403348", 400),
    coupon: true,
    freeShipping: "conditional",
    likes: "566",
    link: randomLink(),
  },
]

const lush: Product[] = [
  {
    id: "l1",
    brand: "러쉬",
    name: "[선물포장]로즈 - 바디케어 2종 세트",
    price: 32000,
    thumbnail: U("photo-1556228720-195a672e8a03", 400),
    freeShipping: true,
    likes: "1K",
    link: randomLink(),
  },
  {
    id: "l2",
    brand: "러쉬",
    name: "[선물포장]슬리피 - 바디케어 2종 세트",
    price: 38000,
    thumbnail: U("photo-1570172619644-dfd03ed5d881", 400),
    freeShipping: true,
    likes: "2K",
    link: randomLink(),
  },
]

export const editorials: Editorial[] = [
  {
    id: "philips",
    image: U("photo-1554118811-1e0d58224f24", 800),
    title: "필립스 바리스티나×로파서울",
    subtitle: "감각적인 오브제로 나만의 홈카페를 완성해요.",
    products: philips,
  },
  {
    id: "kitchen",
    image: U("photo-1583778176476-4a8b02a64c01", 800),
    title: "여름날의 주방을 다채롭게",
    subtitle: "앙코르입점회에서 만나요.",
    products: kitchen,
  },
  {
    id: "union",
    image: U("photo-1489987707025-afc232f7ea0f", 800),
    title: "유니온 블루 한정 혜택",
    subtitle: "기간 한정 혜택으로 만나요.",
    products: unionBlue,
  },
  {
    id: "rab",
    image: U("photo-1551632811-561732d1e306", 800),
    title: "랩 여름 산행 준비",
    subtitle: "랩 ~20% 혜택으로 준비해요.",
    products: rab,
  },
  {
    id: "hera",
    image: U("photo-1487412720507-e7ab37603c6f", 800),
    title: "새로운 메쉬 파우더",
    subtitle: "헤라 블랙 쿠션의 노하우를 담았어요.",
    products: hera,
  },
  {
    id: "lush",
    image: U("photo-1601049541289-9b1b7bbbfe19", 800),
    title: "향기로운 바디케어",
    subtitle: "특별한 향으로 채운 러쉬 바디케어를 만나요.",
    products: lush,
  },
]

// ---- Product detail derivation ----

// All products across every editorial section, flattened.
export const allProducts: Product[] = editorials.flatMap((e) => e.products)

export function getProductById(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id)
}

const BRAND_DESCRIPTIONS: Record<string, string> = {
  "유니온 블루": "유니온 블루는 데님 리페어샵을 기반으로 실용적이고 편안한 실루엣에 좋은 품질의 옷을 만드는 브랜드입니다.",
  "필립스생활가전": "필립스는 일상을 더 풍요롭게 만드는 혁신적인 생활가전을 선보입니다.",
  헤라: "헤라는 도시적이고 세련된 아름다움을 제안하는 뷰티 브랜드입니다.",
  러쉬: "러쉬는 신선한 핸드메이드 코스메틱을 만드는 브랜드입니다.",
  랩: "랩(Rab)은 극한의 환경에서도 신뢰할 수 있는 아웃도어 기어를 만듭니다.",
}

// Apparel-type brands get a size table; others get a generic spec table.
const APPAREL_BRANDS = ["유니온 블루", "랩"]

function apparelSizeTable(): SizeTable {
  return {
    columns: ["사이즈명 (cm)", "총길이", "어깨 너비", "가슴 너비", "소매 길이"],
    rows: [
      { size: "S", values: ["73.0", "53.0", "56.5", "58.5"] },
      { size: "M", values: ["75.0", "55.0", "59.0", "59.5"] },
      { size: "L", values: ["77.0", "57.0", "61.5", "60.5"] },
      { size: "XL", values: ["79.0", "59.0", "64.0", "61.5"] },
      { size: "XXL", values: ["81.0", "61.0", "66.5", "63.5"] },
    ],
  }
}

function genericSizeTable(): SizeTable {
  return {
    columns: ["구분", "규격", "용량", "구성"],
    rows: [
      { size: "기본", values: ["단일 사이즈", "표준", "본품 1개"] },
      { size: "선물포장", values: ["단일 사이즈", "표준", "본품 + 패키지"] },
    ],
  }
}

const SAMPLE_REVIEWS: Review[] = [
  {
    id: "rv1",
    author: "dlt*******",
    rating: 5,
    option: "[사이즈]M / 170cm, 65kg / 사이즈: 잘 맞아요",
    body: "재질도 좋고 컬러도 좋고 기장도 좋고 세탁도 그냥 세탁기 돌려도 괜찮고 두께도 좋고 배송도 빨라서 좋고 미니멀리즘 추구하는 사람에겐 좋을듯해요",
    date: "2026.05.27",
    image: U("photo-1602810318383-e386cc2a3ccf", 200),
  },
  {
    id: "rv2",
    author: "lac****",
    rating: 4,
    option: "[사이즈]S",
    body: "무엇보다도 색감이 흔하지 않고 시원한 느낌이라 좋아요 그렇다고 너무 부담스럽지 않아서 자주 입고 있습니다. 전체적인 길이도 만족합니다.",
    date: "2026.05.25",
    image: U("photo-1596755094514-f87e34085b2c", 200),
  },
]

function defaultSizeOptions(brand: string): string[] {
  if (APPAREL_BRANDS.includes(brand)) return ["S", "M", "L", "XL", "XXL"]
  return ["기본", "선물포장"]
}

export function getProductDetail(id: string): ProductDetail | undefined {
  const product = getProductById(id)
  if (!product) return undefined

  const discount = product.discount ?? 0
  const originalPrice =
    discount > 0 ? Math.round(product.price / (1 - discount / 100)) : product.price
  const isApparel = APPAREL_BRANDS.includes(product.brand)

  return {
    ...product,
    productNumber: String(2940000 + Number.parseInt(id.replace(/\D/g, "") || "0", 10) * 137 + id.charCodeAt(0)),
    originalPrice,
    rating: 4.5,
    reviewCount: SAMPLE_REVIEWS.length,
    images: [
      product.thumbnail.replace(/w=\d+/, "w=900"),
      U("photo-1489987707025-afc232f7ea0f", 900),
      U("photo-1556228720-195a672e8a03", 900),
    ],
    sizeOptions: defaultSizeOptions(product.brand),
    description:
      "29CB가 아닌 브랜드 홈페이지, 카카오톡, SMS 등을 통한 구매/상담은 운영 정책상 제한돼요. 안전한 거래 환경 유지를 위해, 관련 사례가 확인되면 안전거래센터로 알려주세요.",
    brandDescription:
      BRAND_DESCRIPTIONS[product.brand] ?? `${product.brand}의 감각적인 제품을 29CM에서 만나보세요.`,
    sizeTable: isApparel ? apparelSizeTable() : genericSizeTable(),
    reviews: SAMPLE_REVIEWS,
  }
}
