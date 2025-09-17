const openNav = document.querySelector(".open-btn");
const closeNav = document.querySelector(".close-btn");
const menu = document.querySelector(".nav-list");

openNav.addEventListener("click", () => {
  menu.classList.add("show");
});

closeNav.addEventListener("click", () => {
  menu.classList.remove("show");
});

// Fixed Nav
const navBar = document.querySelector(".nav");
const navHeight = navBar.getBoundingClientRect().height;
window.addEventListener("scroll", () => {
  const scrollHeight = window.pageYOffset;
  if (scrollHeight > navHeight) {
    navBar.classList.add("fix-nav");
  } else {
    navBar.classList.remove("fix-nav");
  }
});

// Scroll To
const links = [...document.querySelectorAll(".scroll-link")];
links.map((link) => {
  if (!link) return;
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const id = e.target.getAttribute("href").slice(1);

    const element = document.getElementById(id);
    const fixNav = navBar.classList.contains("fix-nav");
    let position = element.offsetTop - navHeight;

    window.scrollTo({
      top: position,
      left: 0,
    });

    navBar.classList.remove("show");
    menu.classList.remove("show");
    document.body.classList.remove("show");
  });
});








  // document.getElementById("item1").textContent=subtotal_sub1;

  let item1_count1=document.getElementById("item_count1").textContent;
function incr1(){
  item1_count1++;
  document.getElementById("item_count"+"1").textContent=item1_count1;
  // document.getElementById("item_count1").textContent=item1_count1;
  let item1_price=document.getElementById("item_price1").textContent;
let item1_count=document.getElementById("item_count1").textContent;

let subtotal_sub1=item1_price*item1_count;
// subtotal_sub1=subtotal_sub1*2;
  document.getElementById("item1").textContent=subtotal_sub1;

}

function decr1(){
  if(item1_count1>=1){
  item1_count1--;}
  document.getElementById("item_count1").textContent=item1_count1;
  
   item1_price=document.getElementById("item_price1").textContent;
item1_count=document.getElementById("item_count1").textContent;
subtotal_sub1=item1_count*item1_price;
// let subtotal_sub1=item1_price*item1_count;
  document.getElementById("item1").textContent=subtotal_sub1;


}


let item2_count2=document.getElementById("item_count2").textContent;
function incr2(){
  item2_count2++;
  document.getElementById("item_count"+"2").textContent=item2_count2;
  // document.getElementById("item_count2").textContent=item2_count2;
  let item2_price=document.getElementById("item_price2").textContent;
let item2_count=document.getElementById("item_count2").textContent;

let subtotal_sub2=item2_price*item2_count;
// subtotal_sub1=subtotal_sub1*2;
  document.getElementById("item2").textContent=subtotal_sub2;

}

function decr2(){
  if(item2_count2>=1){
  item2_count2--;}
  document.getElementById("item_count2").textContent=item2_count2;
  
   item2_price=document.getElementById("item_price2").textContent;
item2_count=document.getElementById("item_count2").textContent;
subtotal_sub2=item2_count*item2_price;
// let subtotal_sub1=item1_price*item1_count;
  document.getElementById("item2").textContent=subtotal_sub2;


}


let item3_count3=document.getElementById("item_count3").textContent;
function incr3(){
  item3_count3++;
  document.getElementById("item_count"+"3").textContent=item3_count3;
  // document.getElementById("item_count2").textContent=item2_count2;
  let item3_price=document.getElementById("item_price3").textContent;
let item3_count=document.getElementById("item_count3").textContent;

let subtotal_sub3=item3_price*item3_count;
// subtotal_sub1=subtotal_sub1*2;
  document.getElementById("item3").textContent=subtotal_sub3;

}

function decr3(){
  if(item3_count3>=1){
  item3_count3--;}
  document.getElementById("item_count3").textContent=item3_count3;
  
   item3_price=document.getElementById("item_price3").textContent;
item3_count=document.getElementById("item_count3").textContent;
subtotal_sub3=item3_count*item3_price;
// let subtotal_sub1=item1_price*item1_count;
  document.getElementById("item3").textContent=subtotal_sub3;


}



let item4_count4=document.getElementById("item_count4").textContent;
function incr4(){
  item4_count4++;
  document.getElementById("item_count"+"4").textContent=item4_count4;
  // document.getElementById("item_count2").textContent=item2_count2;
  let item4_price=document.getElementById("item_price4").textContent;
let item4_count=document.getElementById("item_count4").textContent;

let subtotal_sub4=item4_price*item4_count;
// subtotal_sub1=subtotal_sub1*2;
  document.getElementById("item4").textContent=subtotal_sub4;

}

function decr4(){
  if(item4_count4>=1){
  item4_count4--;}
  document.getElementById("item_count4").textContent=item4_count4;
  
   item4_price=document.getElementById("item_price4").textContent;
item4_count=document.getElementById("item_count4").textContent;
subtotal_sub4=item4_count*item4_price;
// let subtotal_sub1=item1_price*item1_count;
  document.getElementById("item4").textContent=subtotal_sub4;


}


let item5_count5=document.getElementById("item_count5").textContent;
function incr5(){
  item5_count5++;
  document.getElementById("item_count"+"5").textContent=item5_count5;
  // document.getElementById("item_count2").textContent=item2_count2;
  let item5_price=document.getElementById("item_price5").textContent;
let item5_count=document.getElementById("item_count5").textContent;

let subtotal_sub5=item5_price*item5_count;
// subtotal_sub1=subtotal_sub1*2;
  document.getElementById("item5").textContent=subtotal_sub5;

}

function decr5(){
  if(item5_count5>=1){
  item5_count5--;}
  document.getElementById("item_count5").textContent=item5_count5;
  
   item5_price=document.getElementById("item_price5").textContent;
item5_count=document.getElementById("item_count5").textContent;
subtotal_sub5=item5_count*item5_price;
// let subtotal_sub1=item1_price*item1_count;
  document.getElementById("item5").textContent=subtotal_sub5;


}
