function loadNav() {
    
    const navPlaceholder = document.getElementById('nav-placeholder');
    
    if (navPlaceholder) {
       
        fetch("header.html")
            .then(response => response.text())
            .then(data => {
               
                navPlaceholder.innerHTML = data;
            })
            .catch(error => {
                console.error('Error loading navigation:', error);
            });
    }
}

window.onload = loadNav;