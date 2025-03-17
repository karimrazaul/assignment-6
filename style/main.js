document.getElementById('faq-btn').addEventListener('click', function(){
  document.getElementById('faq-text').style.display ='block';
  document.getElementById('easy').style.display = 'none';
  document.getElementById('learn').style.display = 'none';
  document.getElementById('lesson').style.display = 'none';
})

document.getElementById('learn-btn').addEventListener('click', function(){
  document.getElementById('learn').style.display ='block';
  document.getElementById('lesson').style.display = 'block';
  document.getElementById('easy').style.display = 'none';
  document.getElementById('faq-text').style.display = 'none';
})

document.getElementById('get-btn').addEventListener('click', function(){
  const pin = document.getElementById('pin').value;
  const convertedPin = parseInt(pin);
  const name = document.getElementById('name').value;
   
  if(name===name){
    if(convertedPin===123456){
      document.getElementById('faq-text').style.display ='block';
      document.getElementById('easy').style.display = 'none';
      document.getElementById('learn').style.display = 'block';
      document.getElementById('lesson').style.display = 'block';
    }
    else{
      alert('invalid pin')
    }

  }
  else{
    alert('text')
  }
  

})
function removeActiveClass(){
  const activeButtons =document.getElementsByClassName('active');
  for(let btn of activeButtons){
    btn.classList.remove('active');
  }
  
}

const showLoader =() =>{
  document.getElementById('loader').classList.remove('hidden')
  document.getElementById('lesson-btn').classList.add('hidden')
}
const hideLoader =() =>{
  document.getElementById('loader').classList.add('hidden')
  document.getElementById('lesson-btn').classList.remove('hidden')
}

function loadWord(){
  
  fetch('https://openapi.programming-hero.com/api/level/5')
  .then((response) =>response.json())
  .then(data=> displayData(data.data))
}
// {
//   "id": 102,
//   "level_no": 2,
//   "lessonName": "Everyday Words"
// }
const details =(cardId)=>{
  
  // console.log(cardId);
  const url= `https://openapi.programming-hero.com/api/word/${cardId}`;
  fetch(url)
  .then((res)=>res.json())
  .then((data)=> dataDetails(data.data))
}
const dataDetails = (data) => {
  // console.log(data)
  document.getElementById('data_details').showModal();
  const detailsContainer =document.getElementById('details_container')
  detailsContainer.innerHTML =`

 <div class="card w-96 bg-base-100 card-xl shadow-sm">
  <div class="card-body">
    <h2 class="card-title">${data.word}  ${data.pronunciation}</h2>
    
    <p>${data.meaning}</p>
    <p>${data.sentence}</p>
    <p>${data.synonymes}</p>
    
    <div class="justify-end card-actions">
      <button class="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
  `
}

function loadCategories (){
  
  fetch('https://openapi.programming-hero.com/api/levels/all')
  .then((res)=>res.json())
  .then((data)=>displayLessons(data.data))
  
}

const loadData =(level_no)=>{

  showLoader();
  const url=`https://openapi.programming-hero.com/api/level/${level_no}`
  // console.log(url)
  fetch(url)
  .then((res)=> res.json())
  .then((data) => {
    removeActiveClass();

    const clickedButton = document.getElementById(`btn-${level_no}`);
    clickedButton.classList.add('active')
    
    displayData(data.data);
  })

}

function displayLessons(data){
  const lessonBtn = document.getElementById('lesson-btn');
  for(let dat of data){
    const lessonDiv = document.createElement('div');
    lessonDiv.innerHTML =`
    <button id='btn-${dat.level_no}' onclick='loadData(${dat.level_no})' class="btn hover:bg-[#422AD5] hover:text-white text-[#422AD5]"><img class='hover_img' src="assets/fa-book-open.png" alt="">
   Lesson- ${dat.level_no} </button>
    `;
    lessonBtn.append(lessonDiv)
  }
  

}

// {
//   "id": 4,
//   "level": 5,
//   "word": "Diligent",
//   "meaning": "পরিশ্রমী",
//   "pronunciation": "ডিলিজেন্ট"
// }


const displayData=(datas)=>{
  const cardContainer =document.getElementById('card-container');

  cardContainer.innerHTML='';

  if(datas.length==0){
    cardContainer.innerHTML=`
    <div class="col-span-full flex flex-col justify-center items-center py-20 ">
      <img class="w-[120px]" src="assets/alert-error.png" alt="">
      <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="text-3xl font-bold">নেক্সট Lesson এ যান</h2>
    </div>
    `
    hideLoader()
    return;

  }

  datas.forEach(data=>{
    
    // console.log(data)
    const dataCard =document.createElement('word')
    dataCard.innerHTML=`

    <div class="card bg-slate-100 text-black border-none rounded-xl  w-120 h-60">
      <div class="card-body items-center text-center ">
        <h2 class="card-title text-xl">${data.word}</h2>
        <p>${data.meaning}</p>
        <br>
        <p class="text-xl">${data.pronunciation}</p>
        <div class="card-actions justify-end gap-68">
          <button onclick= details('${data.id}') class="btn btn-primary"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn btn-ghost"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
    </div>
    
    `;
    cardContainer.append(dataCard);
  })
  hideLoader();

}


loadCategories();
// loadWord();