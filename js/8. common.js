// 페이지당 게시물의 수
let numOfRows = 10;
let pagesPerBlock = 5;

window.addEventListener("load", () => {
  // 페이지당 게시물의 수가 변경되면 페이지 블럭이 다시 로드 될수 있도록처리
  let numOfRowsSel = document.querySelector("#numOfRows");
  if (numOfRowsSel) {
    numOfRowsSel.addEventListener("change", () => {
      console.log("change 이벤트 발생!!!!!!!! 으악");
      numOfRows = numOfRowsSel.value;
      pageNavi(1, 105);
    });
  }

  // 페이지 블럭당 페이지의 수가 변경되면(= change이벤트가 발생하면) 페이지 블럭을 다시 로드
  let pagesPerBlockSel = document.querySelector("#pagesPerBlock");
  if (pagesPerBlockSel) {
    pagesPerBlockSel.addEventListener("change", () => {
      pagesPerBlock = pagesPerBlockSel.value;
      pageNavi(1, 105);
    });
  }
});
/** 파라메터를 이용해서 페이지 블럭을 그리는 함수
 * #pageDiv요소에 페이지 블럭을 그려줍니다.
 */
// totalCnt : 게시물의 총건수
// numOfRows : 페이지당 게시물의수
function pageNavi(pageNo, totalCnt) {
  numOfRows = document.querySelector("select").value;
  console.log("numOfRows", numOfRows);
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
    // 현재 페이지번호에 스타일을 적용
    let curr = pageNo == i ? "curr" : "";
    content += `<input type="button" value=${i} class="${curr}" onclick="getList(${i})">`;
  }
  content +=
    endPage < realEnd
      ? `<input type="button" value="▶" onclick="getList(${endPage + 1})">`
      : "";
  pageDiv.innerHTML = content;
}
