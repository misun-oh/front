console.log("js파일 연결됨!");

// 문서가 로드된 이후에 스크립트를 실행
// 초기화 함수
window.addEventListener("load", function () {
  // 화면에 요소를 선택 할 수 있다
  // alert("msg2");
  let btn = document.querySelector(".btn");
  // console.log("btn", btn);

  // 로그인 버튼이 클릭 되었으면 콘솔에 로그 남기기
  btn.addEventListener("click", function (e) {
    // submit버튼의 경우 submit버튼이 가지고 있는 기본 이벤트를 제거
    // 이벤트가 발생하면 함수의 첫번째 인자로 event객체를 전달
    e.preventDefault();
    console.log("로그인 버튼이 클릭 되었습니다.");

    let email = document.querySelector("#email");
    // 사용자의 입력값을 체크 : 유효성 검사(validation Check)
    // 이메일이 빈 문자열이면 메세지를 출력
    if (email.value == "") {
      console.log("이메일은 필수 입력 값입니다.");
      // 이벤트가 발생한 요소
      console.log("e.target", e.target);
      // input필드가 가지고 있는 속성
      email.placeholder = "이메일을 입력해주세요";
      // 이전요소형제를 선택
      email.previousElementSibling.innerHTML = "이메일은 필수 입력값 입니다.";
      //email.previousElementSibling.style.color = "red";

      // 클래스 속성의 값을 추가하거나 제거하기
      email.previousElementSibling.
    }
  });
});

// alert("msg");
