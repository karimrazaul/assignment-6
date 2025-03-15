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
