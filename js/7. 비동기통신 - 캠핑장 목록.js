// 화면이 모두 그려지고 난후 페이제가 로딩되었습니다 메세지 출력
// getList()라는 함수를 호출
// 초기화
window.addEventListener("load", () => {
  //console.log('페이제가 로딩되었습니다');
  // 캠핑장 목록 출력
  getList(10);
});

// 전역변수
// 페이지당 게시물의 수
const numOfRows = 20;
const pagesPerBlock = 5;
/**
 * API를 통해 캠핑장 정보를 조회 하고 화면에 출력합니다
 */
async function getList(pageNo = 1) {
  // 쿼리스트링을 쉽게 작성하는 객체
  // serviceKey=f931aeec3aeefae3b4e96b9ce57db175480644bcacccc5773624b352a1def703
  // &numOfRows=${numOfRows}&pageNo=${pageNo}&MobileOS=ETC&MobileApp=AppTest&_type=json
  const baseURL = "https://apis.data.go.kr/B551011/GoCamping/basedList";
  const params = new URLSearchParams();
  params.append(
    "serviceKey",
    "f931aeec3aeefae3b4e96b9ce57db175480644bcacccc5773624b352a1def703",
  );
  params.append("numOfRows", numOfRows);
  params.append("pageNo", pageNo);
  params.append("MobileOS", "ETC");
  params.append("MobileApp", "AppTest");
  params.append("_type", "json");

  //console.log('함수가 호출 되었습니다');
  // fetch 요청(request)의 결과는 응답(response)객체
  let res = await fetch(`${baseURL}?${params.toString()}`);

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

  // 페이지 블럭을 그리기 위한 데이터
  let totalCnt = data.response.body.totalCount;

  let strArr = list.map((item) => {
    // 홈페이지 주소가 있으면 캠핑장이름에 링크를
    // 없으면 캠핑장 이름을 출력
    let homepage = item.homepage
      ? `<a href="${item.homepage}">${item.facltNm}</a>`
      : item.facltNm;
    // 삼항연산자
    // 조건 ? 참일때 : 거짓일때
    let imgUrl = item.firstImageUrl
      ? item.firstImageUrl
      : "https://www.esquire.co.za/images/noimg.png";

    // 홈페이지 주소가 있으면 홈페이지로 이동하도록 링크를 걸어줌
    return `<tr><td>${homepage}</td>
              <td><img src="${imgUrl}" alt=""></td></tr>`;
  });
  // 캠핑장 리스트를 화면에 출력
  tbody.innerHTML = strArr.join("");

  // 페이징 처리
  // 11페이지까지 있는 게시판
  //pageNavi(1, 5, 105, 10);
  pageNavi(pageNo, totalCnt);
}

// 페이지 번호를 파라메터로 전달 받아서 pageNo요소의 값을 변경하고 폼을 전송하는 함수(메서드)
function go(pageNo) {
  document.querySelector("[name=pageNo]").value = pageNo;
  // 폼을 이용해서 서버에 요청!
  campForm.submit();
}
/** 파라메터를 이용해서 페이지 블럭을 그리는 함수 */
// totalCnt : 게시물의 총건수
// numOfRows : 페이지당 게시물의수
function pageNavi(pageNo, totalCnt) {
  let pageDiv = document.querySelector("#pageDiv");

  console.log("pagesPerBlock", pagesPerBlock);
  // 블럭의 끝번호
  let endPage = Math.ceil(pageNo / pagesPerBlock) * pagesPerBlock;
  // 블럭의 시작번호
  let startPage = endPage - (pagesPerBlock - 1);
  // 블럭의 진짜 끝번호를 구하기
  let realEnd = Math.ceil(totalCnt / numOfRows);
  endPage = endPage > realEnd ? realEnd : endPage;

  let content = "";
  content +=
    startPage != 1
      ? `<input type="button" value="◀" onclick="getList(${startPage - 1})">`
      : "";
  for (let i = startPage; i <= endPage; i++) {
    content += `<input type="button" value=${i} onclick="getList(${i})">`;
  }
  content +=
    endPage < realEnd
      ? `<input type="button" value="▶" onclick="getList(${endPage + 1})">`
      : "";
  pageDiv.innerHTML = content;
}
