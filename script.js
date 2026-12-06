// 1. 按钮跳转到关于我
document.getElementById("viewBtn").onclick = function () {
    location.href = "#about";
};

// 2. 技能条动画 + 页面加载逻辑
window.addEventListener('load', function() {
    // 进度条动画
    const bars = document.querySelectorAll(".progress");
    setTimeout(() => {
        bars.forEach(bar => {
            let width = bar.getAttribute("data-width");
            bar.style.setProperty('--progress-width', width);
        });
    }, 3000/*300*/);

    // 加载留言
    showMsg();
});

// 3. 留言板功能
const msgInput = document.getElementById("msgInput");
const sendMsg = document.getElementById("sendMsg");
const msgList = document.getElementById("msgList");

// 读取并显示留言
function showMsg() {
    msgList.innerHTML = "";
    let msgs = JSON.parse(localStorage.getItem("msgs")) || [];
    msgs.forEach((item, index) => {
        let div = document.createElement("div");
        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";
        
        let text = document.createElement("span");
        text.innerText = item;
        
        let delBtn = document.createElement("button");
        delBtn.innerText = "删除";
        delBtn.style.padding = "4px 8px";
        delBtn.style.fontSize = "12px";
        delBtn.onclick = () => deleteMsg(index);
        
        div.appendChild(text);
        div.appendChild(delBtn);
        msgList.appendChild(div);
    });
}

// 提交留言
sendMsg.onclick = function () {
    let val = msgInput.value.trim();
    if (!val) {
        alert("请输入留言内容！");
        return;
    }
    let msgs = JSON.parse(localStorage.getItem("msgs")) || [];
    msgs.push(val);
    localStorage.setItem("msgs", JSON.stringify(msgs));
    msgInput.value = "";
    showMsg();
};

// 删除留言
function deleteMsg(index) {
    let msgs = JSON.parse(localStorage.getItem("msgs")) || [];
    msgs.splice(index, 1);
    localStorage.setItem("msgs", JSON.stringify(msgs));
    showMsg();
}


// 日历核心逻辑
let currentDate = new Date();
let currentYear = currentDate.getFullYear();
let currentMonth = currentDate.getMonth();

// 渲染日历
function renderCalendar(year, month) {
  const calendarDays = document.getElementById('calendarDays');
  const calendarTitle = document.getElementById('calendarTitle');
  
  // 清空原有日期
  calendarDays.innerHTML = '';
  
  // 更新标题
  calendarTitle.textContent = `${year}年${month + 1}月`;
  
  // 当月第一天
  const firstDay = new Date(year, month, 1);
  // 当月最后一天
  const lastDay = new Date(year, month + 1, 0);
  // 当月总天数
  const totalDays = lastDay.getDate();
  // 当月第一天是星期几（0=周日，6=周六）
  const firstDayWeek = firstDay.getDay();
  
  // 上个月最后一天
  const prevLastDay = new Date(year, month, 0);
  const prevTotalDays = prevLastDay.getDate();
  
  // 今日日期
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  const todayDate = today.getDate();
  
  // 填充上月末尾的日期
  for (let i = 0; i < firstDayWeek; i++) {
    const day = prevTotalDays - firstDayWeek + i + 1;
    const dayItem = document.createElement('span');
    dayItem.className = 'day-item other-month';
    dayItem.textContent = day;
    calendarDays.appendChild(dayItem);
  }
  
  // 填充当月日期
  for (let i = 1; i <= totalDays; i++) {
    const dayItem = document.createElement('span');
    dayItem.className = 'day-item';
    dayItem.textContent = i;
    
    // 标记周末
    const week = new Date(year, month, i).getDay();
    if (week === 0 || week === 6) {
      dayItem.classList.add('weekend');
    }
    
    // 标记今日
    if (isCurrentMonth && i === todayDate) {
      dayItem.classList.add('today');
    }
    
    calendarDays.appendChild(dayItem);
  }
  
  // 填充下月开头的日期
  const remainingCells = 42 - (firstDayWeek + totalDays);
  for (let i = 1; i <= remainingCells; i++) {
    const dayItem = document.createElement('span');
    dayItem.className = 'day-item other-month';
    dayItem.textContent = i;
    calendarDays.appendChild(dayItem);
  }
}

// 上一月按钮
document.getElementById('prevMonth').addEventListener('click', () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar(currentYear, currentMonth);
});

// 下一月按钮
document.getElementById('nextMonth').addEventListener('click', () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar(currentYear, currentMonth);
});

// 页面加载时渲染当前月日历
window.addEventListener('load', () => {
  renderCalendar(currentYear, currentMonth);
});


// 时钟函数
function updateClock() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  // 星期映射
  const weekArr = ["星期日","星期一","星期二","星期三","星期四","星期五","星期六"];
  const week = weekArr[now.getDay()];
  // 时分秒补0
  const h = String(now.getHours()).padStart(2,"0");
  const m = String(now.getMinutes()).padStart(2,"0");
  const s = String(now.getSeconds()).padStart(2,"0");

  document.getElementById("clockTime").innerText = `${h}:${m}:${s}`;
  document.getElementById("clockDate").innerText = `${year}年${month}月${day}日 ${week}`;
}
// 立即执行一次
updateClock();
// 每秒刷新
setInterval(updateClock, 1000);


// 获取所有可放大图片 + 遮罩层
const images = document.querySelectorAll('.zoom-img');
const modal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');

// 点击图片 → 打开放大
images.forEach(img => {
  img.addEventListener('click', () => {
    modalImg.src = img.src;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // 禁止背景滚动
  });
});

// 点击遮罩层（图片外区域）→ 关闭
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('show');
    document.body.style.overflow = ''; // 恢复滚动
  }
});




//轮播图
let imgp=document.querySelector('.imgp');
let web=document.querySelector('.web');
let next=document.querySelector('.next');
let prev=document.querySelector('.prev');
let slide=document.querySelector('.slide');
let lis=document.querySelectorAll('.btn li');

//通过遍历数组实现轮播
let imgArr=['1.avif','2.avif','3.avif','4.avif','5.avif'];
let webArr=['BV1kM4y127Li','BV1hQ9JYEEA4','BV1BT4y1W7Aw','BV1oz421q7BB','BV1p84y1P7Z5'];

let count=0;
//切换图片函数，同时切换图片、左下角小点、图片对应的链接
function cutImg(){
    imgp.src = './img/' + imgArr[count];
    web.href='https://www.bilibili.com/video/' + webArr[count];

    for(let i=0;i<lis.length;i++){
        lis[i].className='';
    }
    lis[count].className='active';
}

//定时自动切换
let timer=setInterval(function(){
    count++;
    if(count>imgArr.length-1){
        count=0;
    }
    cutImg();

},2000);


//手动切换图片
//点击右按钮
next.onclick=function(){
    count++;
    if(count>imgArr.length-1){
        count=0;
    }
    cutImg();

}
//点击左按钮
prev.onclick=function(){
    count--;
    if(count<0){
        count=imgArr.length-1;
    }
    cutImg();
}

//当鼠标悬停在图片上时停止自动轮播
slide.onmouseover=function(){
    clearInterval(timer);
}
//鼠标移开时继续轮播
slide.onmouseout=function(){
    timer=setInterval(function(){
    count++;
    if(count>imgArr.length-1){
        count=0;
    }
    cutImg();

},2000);
}

//点击左下角小点，切换到对应图片
for(let i=0;i<lis.length;i++){
    lis[i].onclick=()=>{
        count=i;
        cutImg();
    };
}
