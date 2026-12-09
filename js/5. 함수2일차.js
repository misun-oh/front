let changeBtn = document.querySelector("#change");
console.log(changeBtn);
// null -> 요소가 스크립트실행 위치보다 나중에 나오기 때문에 선택 되지 않고
// null값이 들어감.
// null.onclick = function(){}

// 이벤트 처리기 등록하기
// 첫번째인자 : 이벤트 종류
// load : 화면에 있는 요소들이 모두 올라온 다음 실행!!
// 두번째인자 : 이벤트 처리함수
// window.addEventListener("load", function () {
//   console.log("load 이벤트가 발생 했습니다.");
//   let changeBtn = document.querySelector("#change");
//   console.log(changeBtn);
//   document.querySelector("p").style.color = "red";
//   document.querySelector("p").style.fontWeight = "800";
// });

// // 함수 이름 뒤에 괄호를 붙이면 함수가 바로 실행 되어 버림
// // 함수를 매개변수로 전달할 경우 함수의 이름만 넣어준다!!!!!
// window.addEventListener("load", changeColor);

function changeColor() {
  document.querySelector("p").style.color = "green";
}

// 익명의함수 또는 함수를 대입
// onload, onclick... : 이벤트 이름
// 함수를 변수에 저장할 경우 ()를 붙이면 안됨
// 함수는 ()를 만나면 바로 실행됨
//window.onload = changeColor();
window.onload = changeColor;
// window.on이벤트 방식은 중복 적용 안됨
window.onload = function () {
  console.log("익명의 함수를 등록 하기");

  // 버튼1을 클릭 하면
  let btn1 = document.querySelector("[value=버튼1]");
  btn1.addEventListener("click", function () {
    document.querySelector("div").innerHTML = "버튼을 클릭!!!";
  });

  // 버튼2을 더블 클릭하면
  let btn2 = document.querySelector("[value=버튼2]");
  btn2.addEventListener("dblclick", function () {
    document.querySelectorAll("div")[1].innerHTML = "버튼을 더블클릭!!!";
  });
};
