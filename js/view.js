
import getdata from "./utils.js";
let id=localStorage.getItem("id")|0;
let url=`http://localhost:3000/blog/${id}`;


initdata();
let box=document.getElementById("box");


async function initdata(){
     let data=await getdata(url);
     displaydata(data);
}

function displaydata(data){
    let post=document.getElementById("post")
    let author=document.createElement("p");
    author.innerText=data.publisher;
    let title=document.createElement("h2");
    title.innerText=data.title;
    let content=document.createElement("p");
    content.innerText=data.body;
    let uploadtime=document.createElement("p");
    uploadtime.innerText=data.posted;


    post.append(author,title,content,uploadtime)
    let comments=document.getElementById("comments");
    let comment=document.createElement("p");
    comment.innerText=data.comments;

    comments.append(comment)




    
}
