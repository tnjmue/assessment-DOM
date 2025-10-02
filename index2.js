function displayUsers(users) {
  
  const app = document.querySelector('#app');
  const ul = document.createElement('ul');
  const fragment = document.createDocumentFragment();

  users.forEach(user => {
    const li = document.createElement('li');
    li.textContent = user;
    li.classList.add('user-item');
    fragment.appendChild(li);
  });

  ul.appendChild(fragment);
  app.appendChild(ul);

};


const usernames = ['Anahi', 'Victor', 'Isabella', 'Diogo'];

displayUsers(usernames);


//SOLUTION:

/* function displayUsers(users) {
  // 1
  const div = document.getElementById("app");
  const ul = document.createElement("ul");
  div.appendChild(ul);

  // 2
  users.forEach((el) => {
    // 3
    const newLi = document.createElement('li');
    
    newLi.innerHTML = el;
    newLi.className = "user-item";
    ul.appendChild(newLi);
  });
}; */