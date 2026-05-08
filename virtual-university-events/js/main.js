/*
 * JavaScript لوظائف الموقع التفاعلية
 * Virtual University Events Guide - Main JavaScript
 */

// بيانات الفعاليات (وهمية للعرض)
const eventsData = [
    {
        id: 1,
        title: "مهرجان الثقافة الجامعية",
        date: "2024-02-15",
        time: "10:00 ص - 6:00 م",
        location: "المسرح الرئيسي",
        category: "culture",
        description: "احتفالية ثقافية شاملة تعرض التراث والفنون الجامعية",
        image: "https://picsum.photos/seed/culture1/800/600",
        featured: true
    },
    {
        id: 2,
        title: "بطولة كرة القدم الجامعية",
        date: "2024-02-18",
        time: "4:00 م - 8:00 م",
        location: "الملعب الرياضي",
        category: "sports",
        description: "منافسة رياضية بين كليات الجامعة المختلفة",
        image: "https://picsum.photos/seed/sports1/800/600",
        featured: true
    },
    {
        id: 3,
        title: "حفل الموسيقى الربيعي",
        date: "2024-02-20",
        time: "7:00 م - 10:00 م",
        location: "قاعة الفنون",
        category: "music",
        description: "أمسية موسيقية مع فرق طلابية مميزة",
        image: "https://picsum.photos/seed/music1/800/600",
        featured: true
    },
    {
        id: 4,
        title: "يوم العائلة المفتوح",
        date: "2024-02-22",
        time: "9:00 ص - 5:00 م",
        location: "الحديقة الجامعية",
        category: "family",
        description: "فعاليات ترفيهية للعائلات وألعاب للأطفال",
        image: "https://picsum.photos/seed/family1/800/600",
        featured: false
    },
    {
        id: 5,
        title: "مؤتمر التكنولوجيا والابتكار",
        date: "2024-02-25",
        time: "8:00 ص - 4:00 م",
        location: "قاعة المؤتمرات",
        category: "tech",
        description: "عرض أحدث الابتكارات التقنية الطلابية",
        image: "https://picsum.photos/seed/tech1/800/600",
        featured: false
    },
    {
        id: 6,
        title: "ورشة الرسم الحر",
        date: "2024-02-28",
        time: "2:00 م - 6:00 م",
        location: "استوديو الفنون",
        category: "culture",
        description: "ورشة عمل فنية مفتوحة للجميع",
        image: "https://picsum.photos/seed/culture2/800/600",
        featured: false
    }
];

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    
    // تهيئة السلايدر في الصفحة الرئيسية
    initializeSlider();
    
    // تفعيل الفلترة في صفحة الفعاليات
    initializeFilter();
    
    // تفعيل التحقق من النموذج في صفحة اتصل بنا
    initializeContactForm();
    
    // زر الصعود للأعلى
    initializeScrollToTop();
    
    // عرض الفعاليات الديناميكي
    renderEvents();
    
    // حفظ تفضيلات التصنيف في localStorage
    initializeCategoryPreferences();
});

// تهيئة السلايدر
function initializeSlider() {
    const carousel = document.querySelector('#featuredCarousel');
    if (carousel) {
        const carouselInstance = new bootstrap.Carousel(carousel, {
            interval: 4000,
            wrap: true
        });
    }
}

// تفعيل نظام الفلترة
function initializeFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categoryFilter');
    const dateInput = document.getElementById('dateFilter');
    
    // فلترة حسب الأزرار
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterEventsByCategory(category);
            
            // تحديث حالة الأزرار
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // فلترة حسب البحث
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterEventsBySearch(this.value);
        });
    }
    
    // فلترة حسب التصنيف
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            filterEventsByCategory(this.value);
        });
    }
    
    // فلترة حسب التاريخ
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            filterEventsByDate(this.value);
        });
    }
}

// فلترة الفعاليات حسب التصنيف
function filterEventsByCategory(category) {
    const eventsContainer = document.getElementById('eventsGrid');
    if (!eventsContainer) return;
    
    let filteredEvents = eventsData;
    if (category && category !== 'all') {
        filteredEvents = eventsData.filter(event => event.category === category);
    }
    
    renderEventsGrid(filteredEvents, eventsContainer);
    
    // حفظ التفضيل
    if (category && category !== 'all') {
        localStorage.setItem('preferredCategory', category);
    }
}

// فلترة حسب البحث
function filterEventsBySearch(query) {
    const eventsContainer = document.getElementById('eventsGrid');
    if (!eventsContainer) return;
    
    const filteredEvents = eventsData.filter(event => 
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.description.toLowerCase().includes(query.toLowerCase()) ||
        event.location.toLowerCase().includes(query.toLowerCase())
    );
    
    renderEventsGrid(filteredEvents, eventsContainer);
}

// فلترة حسب التاريخ
function filterEventsByDate(date) {
    const eventsContainer = document.getElementById('eventsGrid');
    if (!eventsContainer) return;
    
    const filteredEvents = eventsData.filter(event => event.date === date);
    renderEventsGrid(filteredEvents, eventsContainer);
}

// عرض الفعاليات في الشبكة
function renderEventsGrid(events, container) {
    container.innerHTML = '';
    
    if (events.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="alert alert-info">
                    <i class="fas fa-info-circle"></i> لا توجد فعاليات مطابقة للبحث
                </div>
            </div>
        `;
        return;
    }
    
    events.forEach(event => {
        const badgeClass = `badge-${event.category}`;
        const categoryNames = {
            'culture': 'ثقافة',
            'sports': 'رياضة',
            'music': 'موسيقى',
            'family': 'عائلي',
            'tech': 'تكنولوجيا'
        };
        
        const cardHTML = `
            <div class="col-md-6 col-lg-4 mb-4 fade-in">
                <div class="card h-100">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge ${badgeClass} mb-2">${categoryNames[event.category]}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text"><i class="far fa-calendar-alt"></i> ${event.date}</p>
                        <p class="card-text"><i class="far fa-clock"></i> ${event.time}</p>
                        <p class="card-text"><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                        <p class="card-text">${event.description}</p>
                        <a href="event.html?id=${event.id}" class="btn btn-primary w-100">التفاصيل</a>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += cardHTML;
    });
}

// عرض الفعاليات العام
function renderEvents() {
    // عرض الفعاليات البارزة في السلايدر
    const featuredEvents = eventsData.filter(e => e.featured);
    const carouselInner = document.querySelector('.carousel-inner');
    
    if (carouselInner && featuredEvents.length > 0) {
        carouselInner.innerHTML = '';
        featuredEvents.forEach((event, index) => {
            const activeClass = index === 0 ? 'active' : '';
            carouselInner.innerHTML += `
                <div class="carousel-item ${activeClass}">
                    <img src="${event.image}" class="d-block w-100" alt="${event.title}">
                    <div class="carousel-caption d-none d-md-block">
                        <h3>${event.title}</h3>
                        <p>${event.description}</p>
                        <a href="event.html?id=${event.id}" class="btn btn-secondary">عرض التفاصيل</a>
                    </div>
                </div>
            `;
        });
    }
    
    // عرض جميع الفعاليات في صفحة الفعاليات
    const eventsGrid = document.getElementById('eventsGrid');
    if (eventsGrid) {
        renderEventsGrid(eventsData, eventsGrid);
    }
    
    // عرض الفعاليات ذات الصلة في صفحة التفاصيل
    const relatedEventsGrid = document.getElementById('relatedEventsGrid');
    if (relatedEventsGrid) {
        const urlParams = new URLSearchParams(window.location.search);
        const currentId = parseInt(urlParams.get('id'));
        const relatedEvents = eventsData.filter(e => e.id !== currentId).slice(0, 3);
        renderEventsGrid(relatedEvents, relatedEventsGrid);
    }
    
    // تحميل تفاصيل الفعالية
    loadEventDetails();
}

// تحميل تفاصيل الفعالية
function loadEventDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = parseInt(urlParams.get('id'));
    
    if (!eventId) return;
    
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return;
    
    const categoryNames = {
        'culture': 'ثقافة',
        'sports': 'رياضة',
        'music': 'موسيقى',
        'family': 'عائلي',
        'tech': 'تكنولوجيا'
    };
    
    document.getElementById('eventTitle').textContent = event.title;
    document.getElementById('eventDate').textContent = event.date;
    document.getElementById('eventTime').textContent = event.time;
    document.getElementById('eventLocation').textContent = event.location;
    document.getElementById('eventCategory').textContent = categoryNames[event.category];
    document.getElementById('eventDescription').textContent = event.description;
    document.getElementById('eventImage').src = event.image;
    
    // تحديث عنوان الصفحة
    document.title = event.title + ' - دليل الفعاليات';
}

// التحقق من نموذج الاتصال
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const alertContainer = document.getElementById('formAlert');
        
        // التحقق من الحقول
        if (!name || !email || !message) {
            showAlert(alertContainer, 'danger', 'يرجى ملء جميع الحقول المطلوبة');
            return;
        }
        
        // التحقق من صحة البريد الإلكتروني
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert(alertContainer, 'danger', 'يرجى إدخال بريد إلكتروني صحيح');
            return;
        }
        
        // محاكاة إرسال ناجح
        showAlert(alertContainer, 'success', 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
        contactForm.reset();
        
        // إخفاء الرسالة بعد 5 ثوانٍ
        setTimeout(() => {
            alertContainer.innerHTML = '';
        }, 5000);
    });
}

// عرض رسائل التنبيه
function showAlert(container, type, message) {
    container.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
}

// زر الصعود للأعلى
function initializeScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// حفظ تفضيلات التصنيف
function initializeCategoryPreferences() {
    const preferredCategory = localStorage.getItem('preferredCategory');
    if (preferredCategory) {
        const activeBtn = document.querySelector(`.filter-btn[data-category="${preferredCategory}"]`);
        if (activeBtn) {
            setTimeout(() => {
                activeBtn.click();
            }, 500);
        }
    }
}

// دعم الوضع الليلي
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
}

// استعادة الوضع الليلي المحفوظ
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}
