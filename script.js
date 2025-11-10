// ============================================
// 页面加载完成后初始化
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollEffects();
    initBackToTop();
    initMobileMenu();
    initCurrentYear();
    initProjectModals();
    initImageModal();
});

// ============================================
// 导航栏功能
// ============================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 平滑滚动到锚点
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // 减去导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // 更新活动链接
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // 移动端关闭菜单
                const navMenu = document.getElementById('navMenu');
                const navToggle = document.getElementById('navToggle');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            }
        });
    });
    
    // 根据滚动位置高亮当前导航项
    window.addEventListener('scroll', updateActiveNavLink);
}

// 更新活动导航链接
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section, .hero, .footer');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    // 如果滚动到顶部，高亮首页链接
    if (window.scrollY < 100) {
        current = 'header';
    }
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === '#' + current || (href === '#header' && current === 'header')) {
            link.classList.add('active');
        }
    });
}

// ============================================
// 滚动动画效果
// ============================================
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // 观察所有section
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // 为技能项添加延迟动画
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // 为项目项添加延迟动画
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });
}

// ============================================
// 返回顶部按钮
// ============================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// 移动端菜单切换
// ============================================
function initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // 点击菜单外部关闭菜单
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
}

// ============================================
// 设置当前年份
// ============================================
function initCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ============================================
// 项目模态框（可选功能）
// ============================================
function initProjectModals() {
    const projectItems = document.querySelectorAll('.project-item');
    
    projectItems.forEach(item => {
        // 点击项目卡片时的交互
        item.addEventListener('click', function(e) {
            // 如果点击的是链接，不阻止默认行为
            if (e.target.closest('.project-link')) {
                return;
            }
            
            // 这里可以添加打开项目详情的逻辑
            // 例如：打开模态框、跳转到详情页等
            const projectTitle = item.querySelector('.project-title').textContent;
            console.log('查看项目:', projectTitle);
            
            // 示例：可以在这里添加模态框功能
            // showProjectModal(projectTitle);
        });
    });
}

// ============================================
// 头像加载错误处理
// ============================================
const avatar = document.getElementById('avatar');
if (avatar) {
    avatar.addEventListener('error', function() {
        // 如果头像加载失败，使用SVG占位符
        this.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Crect width=\'200\' height=\'200\' fill=\'%234A90E2\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'Arial, sans-serif\' font-size=\'48\' fill=\'white\'%3E头像%3C/text%3E%3C/svg%3E';
        this.alt = '头像加载失败';
    });
}

// ============================================
// 平滑滚动增强（兼容性处理）
// ============================================
if (!CSS.supports('scroll-behavior', 'smooth')) {
    // 如果不支持CSS平滑滚动，使用JavaScript实现
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const targetPosition = target.offsetTop - 70;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ============================================
// 性能优化：防抖函数
// ============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 优化滚动事件监听
const optimizedScrollHandler = debounce(function() {
    updateActiveNavLink();
    
    const backToTopBtn = document.getElementById('backToTop');
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// ============================================
// 图片模态框功能
// ============================================
function initImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.modal-close');
    const certificateThumbnails = document.querySelectorAll('.certificate-thumbnail');
    
    // 为所有证书缩略图添加点击事件
    certificateThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            const fullImageSrc = this.getAttribute('data-full-image') || this.src;
            const altText = this.getAttribute('alt') || '证书图片';
            
            modalImg.src = fullImageSrc;
            modalCaption.textContent = altText;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // 防止背景滚动
        });
    });
    
    // 点击关闭按钮关闭模态框
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeModal();
        });
    }
    
    // 点击模态框背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // 按ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // 关闭模态框函数
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // 恢复滚动
    }
}

// ============================================
// 控制台欢迎信息
// ============================================
console.log('%c欢迎访问个人简介网站！', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%c如果您对网站有任何建议或问题，欢迎联系我！', 'color: #64748b; font-size: 14px;');

