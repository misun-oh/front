let numOfRows = 10;
let pagesPerBlock = 5;
/** 파라메터를 이용해서 페이지 블럭을 그리는 함수 
 * #pageDiv요소에 페이지 블럭을 그려줍니다.
*/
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
