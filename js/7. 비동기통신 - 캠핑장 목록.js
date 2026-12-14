// 화면이 모두 그려지고 난후 페이제가 로딩되었습니다 메세지 출력
// getList()라는 함수를 호출
// 초기화
window.addEventListener("load", () => {
  //console.log('페이제가 로딩되었습니다');
  // 캠핑장 목록 출력
  getList();
});

// getList()
// 함수가 호출 되었습니다 메세지 출력
/**
 * API를 통해 캠핑장 정보를 조회 하고 화면에 출력합니다
 */
async function getList() {
  //console.log('함수가 호출 되었습니다');
  // fetch 요청(request)의 결과는 응답(response)객체
  let res = await fetch(
    "https://apis.data.go.kr/B551011/GoCamping/basedList?serviceKey=f931aeec3aeefae3b4e96b9ce57db175480644bcacccc5773624b352a1def703&numOfRows=20&pageNo=1&MobileOS=ETC&MobileApp=AppTest&_type=json",
  );

  // res : 응답 객체가 들어있는 변수
  // res.json() : 응답객체의 body영역의 데이터를 자바스크립트 Object로 변환후 반환
  let data = await res.json(); // 요청 응답객체로 부터 데이터를 객체로 변환후 반환
  console.log("data", data);

  // 응답상태코드가 성공이 아니면..
  // res.ok == false 이면 실패
  // !는 false -> true로 반전
  if (!res.ok) {
    // 실패시 실행할 코드..
    let msg = data.OpenAPI_ServiceResponse.cmmMsgHeader.returnAuthMsg;
    let code = data.OpenAPI_ServiceResponse.cmmMsgHeader.returnReasonCode;
    console.log(code, msg);
    alert(`${msg}(에러코드 : ${code})\n관리자에게 문의해주세요`);
  }

  // 데이터를 화면에 출력하기
  let tbody = document.querySelector("#goCamp tbody");
  console.log("goCapm tbody", tbody);
  let list = data.response.body.items.item;
  console.log("list", list);
  let strArr = list.map((item) => {
    // 삼항연산자
    // 조건 ? 참일때 : 거짓일때
    let imgUrl = item.firstImageUrl
      ? item.firstImageUrl
      : "https://www.esquire.co.za/images/noimg.png";

    // 홈페이지 주소가 있으면 홈페이지로 이동하도록 링크를 걸어줌
    if (item.homepage) {
      return `<tr><td>
                <a href="${item.homepage}">${item.facltNm}</a>
                
              </td><td><img src="${imgUrl}" alt=""></td></tr>`;
    } else {
      return `<tr><td>
                ${item.facltNm}
              </td><td><img src="${imgUrl}" alt=""></td></tr>`;
    }
  });
  tbody.innerHTML = strArr.join("");
}
