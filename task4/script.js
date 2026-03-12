 const link = document.querySelector('a');
 link.addEventListener('click', function(event) {
  event.preventDefault();
  const prElement = prompt('Введите новый текст для ссылки:');
  link.textContent = prElement;
 
 })
