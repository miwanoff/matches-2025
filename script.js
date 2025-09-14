"use script";
let n = 13;

while (n > 0) {
  alert("You turn!");
  let m = prompt("Get the matches (1-3)");
  n -= m;
  alert(`mathes ${n}`);
  // to do alert хто виграв
  alert("My turn!");
  let random = Math.floor(Math.random() * 3) + 1;
  // to do забрати random сірників
  // to do alert хто виграв
}
// to do alert попрощатися
