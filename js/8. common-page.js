// 함수 호출
// 버튼을 눌러서 호출 - 버튼을 선택하고 클릭 이벤트를 적용
// 페이지가 로딩된 이후 호출 - 로드 이벤트가 호출되면 함수를 호출
// addEventListener(이벤트의종류, 콜백함수)
window.addEventListener("load", () => {
  // 페이지블럭을 그리는 함수를 호출
  pageNavi(1, 100);
});

// 페이지블럭의 버튼을 클릭하면 서버에 요청
function getList(pageNo) {
  // 서버에 요청후 총건수를 받아온다
  let totalCnt = 101;
  pageNavi(pageNo, totalCnt);
}
