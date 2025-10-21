document.addEventListener('DOMContentLoaded', function() {
    // 获取当前语言
    function getCurrentLang() {
        const path = window.location.pathname;
        if (path.startsWith('/zh/')) return 'zh';
        if (path.startsWith('/ja/')) return 'ja';
        if (path.startsWith('/ko/')) return 'ko';
        if (path.startsWith('/vi/')) return 'vi';
        if (path.startsWith('/th/')) return 'th';
        if (path.startsWith('/es/')) return 'es';
        if (path.startsWith('/fr/')) return 'fr';
        if (path.startsWith('/de/')) return 'de';
        if (path.startsWith('/ar/')) return 'ar';
        return 'en';
    }
    
    // 切换语言
    function switchLanguage(targetLang) {
        let currentPath = window.location.pathname;
        
        // 移除现有语言前缀
        currentPath = currentPath.replace(/^\/(zh|ja|ko|vi|th|es|fr|de|ar)/, '');
        
        // 构建新URL
        let newPath;
        if (targetLang === 'zh') {
            newPath = '/zh' + currentPath;
        } else if (targetLang === 'ja') {
            newPath = '/ja' + currentPath;
        } else if (targetLang === 'ko') {
            newPath = '/ko' + currentPath;
        } else if (targetLang === 'vi') {
            newPath = '/vi' + currentPath;
        } else if (targetLang === 'th') {
            newPath = '/th' + currentPath;
        } else if (targetLang === 'es') {
            newPath = '/es' + currentPath;
        } else if (targetLang === 'fr') {
            newPath = '/fr' + currentPath;
        } else if (targetLang === 'de') {
            newPath = '/de' + currentPath;
        } else if (targetLang === 'ar') {
            newPath = '/ar' + currentPath;
        }
        else {
            newPath = currentPath;
        }
        
        // 保存语言偏好到localStorage
        localStorage.setItem('preferredLang', targetLang);
        
        // 跳转到新URL
        window.location.href = newPath;
    }
    
    // 初始化语言切换器
    const langSwitcher = document.getElementById('language-switcher');
    if (langSwitcher) {
        const currentLang = getCurrentLang();
        const langSelect = langSwitcher.querySelector('select');
        if (langSelect) {
            langSelect.value = currentLang;
            langSelect.addEventListener('change', function() {
                switchLanguage(this.value);
            });
        }
        
        // 处理语言按钮点击
        const langButtons = langSwitcher.querySelectorAll('[data-lang]');
        langButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const lang = this.getAttribute('data-lang');
                switchLanguage(lang);
            });
        });
    }
    
    // 检查是否需要自动重定向到首选语言
    const preferredLang = localStorage.getItem('preferredLang');
    const currentLang = getCurrentLang();
    
    // 只在首页自动重定向
    if (preferredLang && preferredLang !== currentLang && window.location.pathname === '/') {
        switchLanguage(preferredLang);
    }
});