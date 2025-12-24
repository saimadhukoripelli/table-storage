let username=document.getElementById("username")
let batch=document.getElementById("batch")
let city=document.getElementById("city")
let btn=document.getElementById("btn")
let table=document.getElementById("table")
let inputdelete=document.getElementById("inputdelete")
let deletebtn =document.getElementById("deletebtn")
let update=document.getElementById("update")
let updatebtn =document.getElementById("updatebtn")
let search =document.getElementById("search")
let searchbtn =document.getElementById("searchbtn")
let pagecontainer=document.getElementById("pagecontainer")
   let currentpage=1;
   let rowsperpage=4;
function getDetails(){
    let data=localStorage.getItem("details")
    if(data==null){
        return[]
    }else{
        return JSON.parse(data)
    }
}
let details=getDetails()



 
function tableHeader(){
    let tr=document.createElement("tr")

table.appendChild(tr)
let th0=document.createElement("th")
th0.textContent="name"
tr.appendChild(th0)
let th1=document.createElement("th")
th1.textContent="Batch"
tr.appendChild(th1)
let th2=document.createElement("th")
th2.textContent="city"
tr.appendChild(th2)
}
tableHeader();
// for(let i of details){
//     createAndAppendRow(i.username,i.batch,i.city)
// }
function displayrows(data){
     table.textContent=""
            tableHeader()
    start=(currentpage-1)*rowsperpage
    end=start+rowsperpage
    let filtereddata=data.slice(start,end)
    for(let i of filtereddata){
        createAndAppendRow(i.username,i.batch,i.city)
    }
      pagecontainer.textContent=""
    for(let i=1;i<=(Math.ceil(data.length/rowsperpage));i++){
        let button=document.createElement("button")
        button.textContent=i;
        pagecontainer.appendChild(button);
        button.onclick=function(){
          
            currentpage=i;
           
            displayrows(data)

        }
    }
}
 displayrows(details);


function createAndAppendRow(username,batch,city){
   
    let tr=document.createElement("tr")
    table.appendChild(tr)
    let td1=document.createElement("td")
    td1.textContent=username
    tr.appendChild(td1)
    let td2=document.createElement("td")
    td2.textContent=batch
    tr.appendChild(td2)
    let td3=document.createElement("td")
    td3.textContent=city
    tr.appendChild(td3)
}
btn.onclick=function(){
    if(username.value==""||batch.value==""||city.value==""){
        alert("please enter all inputs")
        return 
    }
    for(let i of details){
        if(i.username==username.value){
            alert("user allready exist")
            username.value=""
            batch.value=""
            city.value=""
            return;
        }
    }
    let new_data={
        username:username.value,
        batch:batch.value,
        city:city.value

    }
    details.push(new_data)
    localStorage.setItem("details",JSON.stringify(details))

    createAndAppendRow(username.value,batch.value,city.value);
   username.value=""
   batch.value=""
   city.value=""
}
let indexValue;
deletebtn.onclick=function(){
    if(inputdelete.value==""){
        alert("please enter the username")
        return;
    }
    
    
   for(let i=0;i<details.length;i++){
    if(details[i].username==inputdelete.value){
        indexValue=i;
     break;
    }
   }

   if(indexValue>0){
       
       details.splice(indexValue,1)
}
inputdelete.value=""
// table.textContent=""
// tableHeader();
// for(let i of details){
//     createAndAppendRow(i.username,i.batch,i.city)
// }
localStorage.setItem("details",JSON.stringify(details))
currentpage=Math.ceil(indexValue/rowsperpage)

displayrows(details)
}

let updatecount=0;
let indexvalue;
updatebtn.onclick=function(){
    if(update.value==""){
        alert("please enter input update")
        return;
    }
    
   if(updatecount==1){ 
    if(username.value==""||batch.value==""||city.value==""){
        alert("please enter all inputs")
        return ;
    }
    let new_data={
        username:username.value,
        batch:batch.value,
        city:city.value
    }
  
    details.splice(indexvalue,1,new_data)
    // table.textContent="";
    // tableHeader();
    // for(let i of details){
    //     createAndAppendRow(i.username,i.batch,i.city)
    // }


    localStorage.setItem("details",JSON.stringify(details))
    currentpage=Math.ceil(indexvalue/rowsperpage);
    displayrows(details)
    updatecount=0;
    username.value=""
    batch.value=""
    city.value=""
    update.value=""
    updatebtn.textContent="update"
    btn.disabled=false;
    return;
   }



    for(let i of details){

        if(i.username==update.value){
            username.value=i.username;
            batch.value=i.batch;
            city.value=i.city;
            updatebtn.textContent="Save";
            indexvalue=details.indexOf(i);
            break;
        }
    }
    if(indexvalue==undefined){
        alert("user is not found")
        return
    }
    updatecount++;
    btn.disabled=true;
}
 search.onkeyup= function  (event){
    searchbtn.onclick=function(){
   let filtereddata=[]
   for(let i of details){
    if(i.batch.includes(event.target.value)){
        filtereddata.push(i)
    }
   }
//    table.textContent=""
//    tableHeader();
//    for(let i of filtereddata){
//     createAndAppendRow(i.username,i.batch,i.city)
//    }
displayrows(filtereddata)
}
 }