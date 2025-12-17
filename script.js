/* ==========================================
   ЧАСТИНА 1: ФОРМА (Працює там, де є форма)
   ========================================== */
const form = document.querySelector('.mystic-form');

if (form) { 
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const ageInput = document.getElementById('age');
    const messageInput = document.getElementById('message');

    form.addEventListener('submit', function (event) {
        let hasErrors = false;
        emailInput.setCustomValidity("");
        ageInput.setCustomValidity("");

        // Валідація Email
        if (emailInput.validity.typeMismatch) {
            emailInput.setCustomValidity("Це не магічна пошта! Перевірте @.");
            emailInput.reportValidity();
            hasErrors = true;
        }

        // Валідація Віку
        if (!hasErrors && ageInput.validity.rangeUnderflow) {
            ageInput.setCustomValidity("Занадто юний вік для таємниць.");
            ageInput.reportValidity();
            hasErrors = true;
        }

        // Валідація Імені (Regex)
        const nameValue = nameInput.value.trim();
        const capitalLetterRegex = /^[A-ZА-ЯІЇЄ]/;
        
        if (!hasErrors) {
            if (!capitalLetterRegex.test(nameValue)) {
                alert("Ім'я має починатися з Великої літери!");
                nameInput.classList.add('error-border');
                hasErrors = true;
            } else {
                nameInput.classList.remove('error-border');
            }
        }

        if (hasErrors) {
            event.preventDefault();
        } else {
            alert("Дані відправлено в астрал!");
        }
    });
}


/* ==========================================
   ЧАСТИНА 2: ЛАБОРАТОРНА ПОШУК (Тільки search.html)
   ========================================== */
const searchInput = document.getElementById('searchInput');

if (searchInput) { 
    
    const contentBlock = document.getElementById('searchable-content');
    const originalText = contentBlock.innerHTML; 
    const stats = document.getElementById('searchStats');

    function clearHighlights() {
        contentBlock.innerHTML = originalText;
        stats.innerText = "";
    }

    // --- Метод indexOf ---
    window.searchWithIndexOf = function() { 
        clearHighlights();
        let searchTerm = searchInput.value;
        if (!searchTerm) return;
        
        let text = contentBlock.innerText.toLowerCase();
        let term = searchTerm.toLowerCase();
        let count = 0;
        let pos = text.indexOf(term);

        while (pos !== -1) {
            count++;
            pos = text.indexOf(term, pos + 1);
        }
        stats.innerText = `indexOf: Знайдено збігів: ${count}`;
        if (count > 0) alert(`Знайдено ${count} згадок!`);
    }

    // --- Метод RegExp ---
    window.searchWithRegExp = function() {
        clearHighlights();
        let searchTerm = searchInput.value;
        if (!searchTerm) return;

        let regex = new RegExp(searchTerm, 'gi');
        let currentHTML = contentBlock.innerHTML;
        
        let matches = currentHTML.match(regex);
        let count = matches ? matches.length : 0;

        if (count > 0) {
            let newHTML = currentHTML.replace(regex, (match) => `<span class="highlight">${match}</span>`);
            contentBlock.innerHTML = newHTML;
            stats.innerText = `RegExp: Підсвічено ${count} фрагментів.`;
        } else {
            stats.innerText = "Нічого не знайдено.";
        }
    }

    // --- Метод JQuery ---
    $(document).ready(function() {
        $('#jquerySearchBtn').click(function() {
            $('#searchable-content').html(originalText);
            
            let term = $('#searchInput').val();
            if (!term) return;

            let regex = new RegExp('(' + term + ')', 'gi');
            let content = $('#searchable-content').html();
            
            if (content.match(regex)) {
                let count = content.match(regex).length;
                $('#searchable-content').html(content.replace(regex, '<span class="highlight">$1</span>'));
                $('#searchStats').text(`JQuery: Знайдено ${count} елементів.`);
            } else {
                $('#searchStats').text(`JQuery: Нічого не знайдено.`);
            }
        });
    });
}


/* ==========================================
   ЧАСТИНА 3: ГЛОБАЛЬНИЙ ПОШУК У ХЕДЕРІ (Без Alert)
   ========================================== */
window.highlightSearch = function() {
    const headerSearchInput = document.getElementById('globalSearchInput');
    if (!headerSearchInput) return;

    const term = headerSearchInput.value.trim(); 
    const contentArea = document.querySelector('.content'); 

    if (!term || !contentArea) {
        return;
    }

    const currentHTML = contentArea.innerHTML;
    const cleanHTML = currentHTML.replace(/<span class="highlight">([^<]+)<\/span>/gi, '$1');
    
    const regex = new RegExp(`(${term})`, 'gi');
    const matches = cleanHTML.match(regex);
    
    if (matches && matches.length > 0) {
        const newHTML = cleanHTML.replace(regex, '<span class="highlight">$1</span>');
        contentArea.innerHTML = newHTML;
        console.log(`Успішний пошук: знайдено ${matches.length} елементів.`);
    } else {
        contentArea.innerHTML = cleanHTML;
        console.log("Нічого не знайдено.");
    }
}

const headerInput = document.getElementById('globalSearchInput');
if (headerInput) {
    headerInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            highlightSearch();
        }
    });
}