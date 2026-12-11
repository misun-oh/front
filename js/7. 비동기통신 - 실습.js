// 1. 화면이 로드된 후 버튼에 클릭이벤트를 추가
window.addEventListener("load", () => {
  // 버튼을 누르면 사용자목록을 조회
  let btn = document.querySelector("[type=button]");
  // 함수를 매개변수로 전달할때 ()를 붙이지 않는다
  btn.addEventListener("click", getUserList);
  getUserList();
});

async function getUserList() {
  console.log("네트워크 통신 시작");
  // 2. 네트워크 통신 userList.json 파일을 요청
  // fetch - 응답 헤더가 넘어오면 처리
  let res = await fetch("/json/userList.json");
  // 3. 요청결과 본문내용을 object로 변환
  // json - 응답 본문이 넘어오면 처리
  let data = await res.json();
  // 4. 화면에 출력
  console.log(data);

  let content = data.userList
    .map((item) => {
      return `<h3>${item.name} ${item.age}<h3>`;
    })
    .join(" ");

  console.log(content);

  document.querySelector("#userDiv").innerHTML += content;
}

// 1. 화면이 로드되면 바로 실행
// 2. 선언적 함수로 정의 해보기
