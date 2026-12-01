//task 1
let society_name=document.getElementById('boardTitle');
society_name.innerHTML='welcome, <span style="font-weight:bold">abc society</span>'

let date=document.getElementById('boardDate');
date.innerHTML='<span>Updated: 12 Nov</span>';

//task 2

let noticeList=document.querySelector("li.urgent");
noticeList.style.color='red';
noticeList.style.fontWeight='bold';
noticeList.style.backgroundColor='yellow';

//task 3

let text=document.getElementById('newNotice').value;
noticeList.innerHTML+= "<li>" + text + "</li>";

//task 4

let count=3;
count=count+1;

let nc = document.getElementById('noticeCount');
nc.innerHTML="Total notice: " + count;

if(count > 3){
    society_name.style.color="red";
}
