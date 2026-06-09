const deliveryNotes = [
  "브랜드(업체) 발송 상품은 상품 페이지에 기재된 판매자 배송 정책을 따르며, 브랜드별로 개별 배송비가 부과될 수 있습니다.",
  "29CM 자체 발송 상품은 오후 2시까지 결제 확인 시 당일 출고되며, 주문 금액이 5만 원 이상일 경우 무료배송, 5만 원 미만일 경우 배송비 3,000원이 추가됩니다.",
  "SPECIAL ORDER, PT(Pre-Order) 등 예약 주문 상품은 상품 페이지 내 판매자가 설정한 배송 정보를 확인해 주시기 바랍니다.",
  "일부 상품 및 제주도를 포함한 도서산간 지역은 추가 배송비가 발생할 수 있으며, 별도 입금을 요청드릴 수 있습니다.",
  "구두, 액세서리, 침구, 액자, 가구 등 제작 기간이 필요한 상품은 상세 페이지 내 안내된 제작 일정을 반드시 확인해 주시기 바랍니다.",
]

const refundNotes = [
  "상품 수령일 다음날부터 7일 이내 교환/환불/반품이 가능합니다.",
  "변심 반품의 경우 왕복배송비를 차감한 금액이 환불되며, 제품 및 포장 상태가 재판매 가능하여야 합니다.",
  "동일상품 또는 동일상품 내 추가금액이 없는 옵션만 교환가능합니다.",
  "상품 불량인 경우는 배송비를 포함한 전액이 환불됩니다.",
  "출고 이후 환불요청 시 상품 회수 후 처리됩니다.",
  "주얼리 등 주문 제작 상품 / 카메라 / 밀봉포장상품 등은 변심에 따른 반품 / 환불이 불가합니다.",
  "일부 완제품으로 수입된 상품의 경우 A/S가 불가합니다.",
  "특정브랜드의 상품설명에 별도로 기입된 교환 / 환불 / AS 기준이 우선합니다.",
]

function NoteBlock({ title, notes }: { title: string; notes: string[] }) {
  return (
    <section>
      <h2 className="text-[22px] font-bold text-foreground">{title}</h2>
      <div className="mt-3 h-0.5 w-full bg-foreground" />
      <ul className="mt-6 flex flex-col gap-3">
        {notes.map((note, i) => (
          <li key={i} className="flex gap-2 text-[14px] leading-relaxed text-muted-foreground">
            <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground" />
            <span>{note}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function DeliveryInfo() {
  return (
    <div className="flex flex-col gap-16">
      <NoteBlock title="배송정보" notes={deliveryNotes} />
      <NoteBlock title="교환, 환불, A/S 안내" notes={refundNotes} />
    </div>
  )
}
