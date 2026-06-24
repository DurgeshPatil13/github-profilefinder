const input=document.querySelector(".inputbox");
const searchbtn=document.querySelector(".search");
const pfp=document.querySelector(".avatar");
const name1=document.querySelector(".nameheading");
const username=document.querySelector(".username");
const bio1=document.querySelector(".bio");
const repository=document.querySelector(".repos");
const followers1=document.querySelector(".followers");
const following1=document.querySelector(".following");
const place=document.querySelector(".location");
const plink=document.querySelector(".link");
const screenblur=document.querySelector(".overlay");
const loader=document.querySelector(".loader");
function getspinner() {
    screenblur.classList.toggle("hidden");
    loader.classList.toggle("hidden");
}

// function
searchbtn.addEventListener("click",async function getinfo() {
const inputdata=input.value;
if (inputdata === "") return;
getspinner();
const response = await fetch(`https://api.github.com/users/${inputdata}`);
console.log(response);
getspinner();
const data=await response.json();
pfp.src=data.avatar_url;
name1.textContent=data.name;
username.textContent=data.login;
bio1.textContent=data.bio;
repository.textContent=data.public_repos;
followers1.textContent=data.followers ;
following1.textContent=data.following ;
place.textContent=data.location;
plink.href=data.html_url;
})