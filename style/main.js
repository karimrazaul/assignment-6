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
      document.getElementById('faq-text').style.display ='none';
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

function loadCategories (){
  
  fetch('https://openapi.programming-hero.com/api/levels/all')
  .then((res)=>res.json())
  .then((data)=>displayLessons(data.data))
}

const loadData =(level_no)=>{
  
  const url=`https://openapi.programming-hero.com/api/level/${level_no}`
  console.log(url)
  fetch(url)
  .then((res)=> res.json())
  .then((data) => displayData(data.data))

}
function displayLessons(data){
  const lessonBtn = document.getElementById('lesson-btn');
  for(let dat of data){
    const lessonDiv = document.createElement('div');
    lessonDiv.innerHTML =`
    <button onclick='loadData(${dat.level_no})' class="btn hover:bg-[#422AD5] hover:text-white"><img src="assets/fa-book-open.png" alt="">${dat.level_no}</button>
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
    return;

  }

  datas.forEach(data=>{
    
    console.log(data)
    const dataCard =document.createElement('word')
    dataCard.innerHTML=`

    <div class="card bg-neutral text-neutral-content w-96">
      <div class="card-body items-center text-center">
        <h2 class="card-title text-xl">${data.word}</h2>
        <p>${data.meaning}</p>
        <br>
        <p class="text-xl">${data.pronunciation}</p>
        <div class="card-actions justify-end gap-38">
          <button class="btn btn-primary"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn btn-ghost"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
    </div>
    
    `;
    cardContainer.append(dataCard);
  })

}


loadCategories();
// loadWord();