import getdata from "./utils.js";
const createbutton=document.getElementById("create");

let initdata=async()=>{
    let data=await getdata("http://localhost:3000/blog");
    displaydata(data);
}

let displaydata=(data)=>{
    data.forEach((elem)=>{

    
        let identifier=document.createElement("div");
        identifier.setAttribute("class","identifier");
        
        let title=document.createElement("h2");
        title.innerText=elem.title;
         let del=document.createElement("button");
        del.innerText="Delete";
        let update=document.createElement("button");
        del.addEventListener("click",()=>{
            deleteblog(elem.id);
        })
        update.innerText="Update";
        update.addEventListener("click",()=>{
            updateblog(elem.id);
        })
        let modify=document.createElement("div");
        modify.id="modify";
        modify.append(del,update);

        identifier.append(title,modify);

        let publisher=document.createElement("p");
        publisher.innerText=elem.publisher;
        let uploadtime=document.createElement("p");
        uploadtime.innerText=elem.posted;
        let body=document.createElement("p");
        body.innerText=elem.body;
        let box=document.getElementById("box");
       

        let comments=document.createElement("button");
        comments.innerText="Comments";
        comments.addEventListener("click",()=>{
            readcomments(elem.id)})
        
        let container=document.createElement("div");
        title.addEventListener("click",()=>{
            viewblog(elem.id);
        })
        container.setAttribute("class","container");
        container.append(publisher,identifier,uploadtime,body,comments);
        box.append(container);

    })

}
async function deleteblog(id){
    let response=await fetch (`http://localhost:3000/blog/${id}`,{
        method:"DELETE"
    })
}
function updateblog(id){
    localStorage.setItem("id",id);
    window.location.href="../html/edit.html"

}
function readcomments(id){
    console.log("read comments of this id:"+id);
}
function viewblog(id){
    localStorage.setItem("id",id);
    window.location.href="../html/view.html";
}


function createblog(){
    window.location.href="../html/create.html";
}
initdata();
createbutton.addEventListener("click",createblog)
