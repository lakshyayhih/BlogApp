console.log("hey");
import getdata from "./utils.js";
let id=localStorage.getItem("id")|0;
const url=`http://localhost:3000/blog/${id}`

initdata();

async function  initdata(){
  let data=await getdata(url);
  
  displaydata(data);
}

function displaydata(data){
    document.getElementById("publisher").value=data.publisher;
    document.getElementById("title").value=data.title;
    document.getElementById("content").value=data.body;
}

const submitbutton=document.getElementById("submit");
submitbutton.addEventListener("click",updatedata)

async function updatedata(){
    let databody={
        publisher:document.getElementById("publisher").value,
        title:document.getElementById("title").value,
        body:document.getElementById("content").value
    }
    
    let response=await fetch ( `http://localhost:3000/blog/${id}`,{
        method:"PATCH",
        body:JSON.stringify(databody),
        headers:{
            "Content-Type": "application/json"
        }
    })

    window.location.href="../html/home.html"
}


