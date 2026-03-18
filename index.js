// menu
var beranda= document.getElementById("beranda");
var profil= document.getElementById("profil");
var artikel= document.getElementById("artikel");
var galery= document.getElementById("galery");
var vidio= document.getElementById("vidio");
// isi
var brd= document.getElementById("brd");
var prfil= document.getElementById("prfil");
var artkl= document.getElementById("artkl");
var galry= document.getElementById("galry");
var vdio= document.getElementById("vdio");
// daftargambar
var myfamely= document.getElementById("myfamely");
var myfreds=document.getElementById("myfreds");
var photo=document.getElementById("photo");
// gambarnya
var fy=document.getElementById("fy");
var fs=document.getElementById("fs");
var ui=document.getElementById("ui")
beranda.addEventListener("click", function(){
    brd.style.display="block";
    prfil.style.display="none";
    artkl.style.display="none";
    galry.style.display="none";
    vdio.style.display="none";
})
profil.addEventListener("click", function(){
    brd.style.display="none";
    prfil.style.display="block";
    artkl.style.display="none";
    galry.style.display="none";
    vdio.style.display="none";
})
artikel.addEventListener("click", function(){
    brd.style.display="none";
    prfil.style.display="none";
    artkl.style.display="block";
    galry.style.display="none";
    vdio.style.display="none";
})
galery.addEventListener("click", function(){
    brd.style.display="none";
    prfil.style.display="none";
    artkl.style.display="none";
    galry.style.display="block";
    vdio.style.display="none";
})
vidio.addEventListener("click", function(){
    brd.style.display="none";
    prfil.style.display="none";
    artkl.style.display="none";
    galry.style.display="none";
    vdio.style.display="block";
})
myfamely.addEventListener("click" ,function(){
    fy.style.display="block";
    fs.style.display="none";
    ui.style.display="none";
})
myfreds.addEventListener("click" ,function(){
    fy.style.display="none";
    fs.style.display="block";
    ui.style.display="none";
})
photo.addEventListener("click",function(){
    fy.style.display="none";
    fs.style.display="none";
    ui.style.display="block";
})