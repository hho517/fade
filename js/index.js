// $(function () {
//   let total = 4;
//   let i = 0;

//   setInterval(function () {
//     if (i == total - 1) {
//       i = 0;
//     } else {
//       i++;
//     }
//     $(".pic li").stop().fadeOut();
//     $(".pic li").eq(i).stop().fadeIn();
//   }, 2000);
// });

$(function () {
  let total = $(".panel li").length;
  console.log(total);
  // .panel li의 개수파악

  let i = 0;
  // 제이쿼리는 0부터 시작이니까 0을 넣어줌
  start();
  function fade() {
    $(".panel li").fadeOut();
    $(".panel li").eq(i).fadeIn();
    $(".navi li").removeClass("on");
    $(".navi li").eq(i).addClass("on");
  }
  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0;
      } else {
        i++;
      }
      // li는 4개니까 total - 1 하면 3이니까 다시 0으로돌아감  그렇지않으면 i에 +1 한다
      fade();
    }, 2000);
  }

  $(".next").on("click", function () {
    clearInterval(stop);
    if (i == total - 1) {
      i = 0;
    } else {
      i++;
    }

    fade();
    start();
  });

  $(".prev").on("click", function () {
    if (i == total - 4) {
      i = 3;
    } else {
      i--;
    }
    clearInterval(stop);
    fade();
    start();
  });

  $(".navi li").on("click", function () {
    i = $(this).index();
    console.log(i);
    clearInterval(stop);
    fade();
    start();
  });
});
