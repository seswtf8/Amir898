const form = document.getElementById('registerForm');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const userMessage = document.getElementById('message').value.trim();
        const msgDiv = document.getElementById('formMessage');

        if (!fullname || !email || !password) {
            msgDiv.textContent = 'لطفاً همه فیلدهای ضروری را پر کنید.';
            msgDiv.className = 'message error';
            return;
        }
        if (!email.includes('@')) {
            msgDiv.textContent = 'ایمیل معتبر وارد کنید.';
            msgDiv.className = 'message error';
            return;
        }

        let users = JSON.parse(localStorage.getItem('siteUsers') || '[]');
        if (users.some(u => u.email === email)) {
            msgDiv.textContent = 'این ایمیل قبلاً ثبت‌نام کرده است.';
            msgDiv.className = 'message error';
            return;
        }

        users.push({
            fullname: fullname,
            email: email,
            password: btoa(password),
            userMessage: userMessage,
            date: new Date().toLocaleString()
        });
        localStorage.setItem('siteUsers', JSON.stringify(users));
        msgDiv.textContent = تبریک ${fullname}! ثبت‌نام شما با موفقیت انجام شد.;
        msgDiv.className = 'message success';
        form.reset();
        loadUsersList();
        setTimeout(() => { msgDiv.className = 'message'; msgDiv.textContent = ''; }, 4000);
    });
}

function loadUsersList() {
    const usersDiv = document.getElementById('usersList');
    if (!usersDiv) return;
    let users = JSON.parse(localStorage.getItem('siteUsers') || '[]');
    if (users.length === 0) {
        usersDiv.innerHTML = '<p style="color:#666;">هنوز کاربری ثبت‌نام نکرده است.</p>';
        return;
    }
    let html = '<h3 style="margin-bottom:10px;">👥 کاربران ثبت‌نام شده:</h3><ul style="margin-right:20px;">';
    users.forEach(u => {
        html += <li><strong>${u.fullname}</strong> - ${u.email} ${u.userMessage ? - پیام: "${u.userMessage}" : ''}</li>;
    });
    html += '</ul>';
    usersDiv.innerHTML = html;
}

// فعال کردن آیتم منوی جاری بر اساس نام فایل
function highlightCurrentNav() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html') || (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// اجرا پس از بارگذاری صفحه
document.addEventListener('DOMContentLoaded', () => {
    highlightCurrentNav();
    setupRegistration();
    if (document.getElementById('usersList')) {
        loadUsersList();
    }
});
