document.addEventListener('DOMContentLoaded', () => {
    
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;

    if(localStorage.getItem('theme') === 'dark') {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    }

    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    const nameInput = document.getElementById('username-input');
    const greetingMsg = document.getElementById('greeting-msg');

    nameInput.addEventListener('input', (event) => {
        const name = event.target.value.trim();
        if (name) {
            greetingMsg.textContent = `Вітаємо, ${name}!`;
        } else {
            greetingMsg.textContent = '';         }
    });

    const commentForm = document.getElementById('comment-form');
    const authorInput = document.getElementById('comment-author');
    const textInput = document.getElementById('comment-text');
    const commentsList = document.getElementById('comments-container');

    commentForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const newCommentItem = document.createElement('li');
        newCommentItem.style.marginBottom = "10px";
        newCommentItem.style.borderBottom = "1px solid #ccc";

        const authorEl = document.createElement('strong');
        authorEl.textContent = authorInput.value + ": ";

        const textEl = document.createElement('span');
        textEl.textContent = textInput.value;

        newCommentItem.appendChild(authorEl);
        newCommentItem.appendChild(textEl);

        commentsList.appendChild(newCommentItem);

        authorInput.value = '';
        textInput.value = '';
    });

    const loadHtmlBtn = document.getElementById('load-html-btn');
    const htmlContainer = document.getElementById('html-content-container');

    loadHtmlBtn.addEventListener('click', () => {
        fetch('https://web2025-test-data.ikto.net/news-block.html')
            .then(response => {
                if (!response.ok) throw new Error("Помилка мережі");
                return response.text();
            })
            .then(html => {
                htmlContainer.innerHTML = html; s
            })
            .catch(err => {
                htmlContainer.innerHTML = `<span style="color:red">Не вдалося завантажити дані: ${err.message}</span>`;
            });
    });

    const loadJsonBtn = document.getElementById('load-json-btn');
    const jsonContainer = document.getElementById('json-content-container');

    loadJsonBtn.addEventListener('click', () => {
        fetch('https://web2025-test-data.ikto.net/schedule.json')
            .then(response => {
                if (!response.ok) throw new Error("Помилка мережі");
                return response.json(); 
            })
            .then(data => {
                jsonContainer.innerHTML = ''; 
                const list = document.createElement('ul');
                
                // Проходимось по масиву schedule
                data.schedule.forEach(item => {
                    const listItem = document.createElement('li');
                    // Форматування: Час - Подія
                    listItem.textContent = `${item.time} - ${item.event}`;
                    list.appendChild(listItem);
                });
                
                jsonContainer.appendChild(list);
            })
            .catch(err => {
                jsonContainer.innerHTML = `<span style="color:red">Не вдалося завантажити дані: ${err.message}</span>`;
            });
    });

});