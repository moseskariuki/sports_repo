const header = document.getElementById("header");
const links = document.querySelectorAll(".header > nav > ul > li> a");
console.log(links)
const prods = document.getElementById("prods");
const cats = document.getElementById("cats")
const product = document.getElementById("product");
const category = document.getElementById("category");
const home = document.getElementById("home");
const hero = document.getElementById("hero");

window.addEventListener("scroll", function(){
    if(this.window.scrollY > 100){
        header.style.backgroundColor="white";
        header.style.boxShadow="0px 0px 10px gray"
        links.forEach((link)=>{
            link.style.color="black"
        })
    }else{
        header.style.backgroundColor="transparent";
        header.style.boxShadow="none"
        links.forEach((link)=>{
            link.style.color="white"
        })
    }
})

home.addEventListener("click", function(e){
    e.preventDefault()
    hero.scrollIntoView({behavior:'smooth'})
})
category.addEventListener("click",function(e){
    e.preventDefault()
    cats.scrollIntoView({behavior:"smooth"})
})
product.addEventListener("click",function(e){
    e.preventDefault()
    prods.scrollIntoView({behavior:'smooth'})
})