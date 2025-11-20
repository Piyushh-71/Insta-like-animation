let img = document.querySelector("img");
let like = document.querySelector("i");
let main = document.querySelector("main");

img.addEventListener("dblclick", function () {
  console.log("button clicked");
  like.style.display = "block";
  like.style.transition = "all ease 0.98s";
  like.style.scale = "0.9";
  setTimeout(() => {
    like.style.opacity = 1;
    like.style.scale = "1.1";
  }, 0.1);
  setTimeout(() => {
    let r = Math.floor(Math.random() * 47);
    like.style.transform = "translate(-50%, -310%) ";
    like.style.rotate = r + "deg";
  }, 300);

  setTimeout(() => {
    like.style.display = "none";
    like.style.transform = "translate(-50%, -50%) ";
  }, 1300);
});
main.addEventListener("mousemove", function () {
  main.style.$gradientColors = `("${"#091E3A"}", "${"#2F80ED"}","${"#2D9EE0"}")`;
  main.style.$animationDuration = "1s";
  main.style.$gradientAngle = 90 + "deg";
});
