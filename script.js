const nameInput = document.getElementById('nameInput');
const priceInput = document.getElementById('priceInput');
const addBtn = document.getElementById('addBtn');
const products = document.getElementById('products');

addBtn.addEventListener('click', function() {
  const nameValue = nameInput.value.trim();
  const priceValue = priceInput.value.trim();

  if (!nameValue || !priceValue) {
    alert('Пожалуйста, заполните все поля!');
    return; 
  }

  const card = document.createElement('div');
  card.className = 'card';
  
  const info = document.createElement('p');
  info.textContent = `Товар: ${nameValue} | Цена: ${priceValue}`;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';
  
  deleteBtn.addEventListener('click', function(event) {
    event.stopPropagation(); 
    card.remove(); 
  });

  card.addEventListener('click', function() {
    card.style.backgroundColor = 'lightgreen';
  });

  card.append(info, deleteBtn);
  products.append(card);

  nameInput.value = '';
  priceInput.value = '';
});