// ============================================
// منصة تنسيق المساعدات الإنسانية - JavaScript
// ============================================

// بيانات أنواع المساعدات
const servicesData = [
    {
        id: 1,
        name: 'الغذاء',
        icon: 'fas fa-utensils',
        description: 'توفير المواد الغذائية الأساسية والوجبات الجاهزة للعائلات المحتاجة',
        status: 'متوفر'
    },
    {
        id: 2,
        name: 'الدواء',
        icon: 'fas fa-pills',
        description: 'توفير الأدوية والعلاجات الطبية والمستلزمات الطبية',
        status: 'متوفر'
    },
    {
        id: 3,
        name: 'المياه',
        icon: 'fas fa-water',
        description: 'توفير المياه النظيفة والآمنة للشرب والاستخدام اليومي',
        status: 'متوفر'
    },
    {
        id: 4,
        name: 'الإيواء',
        icon: 'fas fa-home',
        description: 'توفير أماكن آمنة للإيواء والسكن المؤقت',
        status: 'ممتلئ'
    }
];

// بيانات مواقع التوزيع
const locationsData = [
    {
        id: 1,
        name: 'مركز شمال غزة',
        region: 'شمال',
        address: 'شارع الشجاعية، شمال غزة',
        phone: '+970-8-2822222',
        hours: '8:00 صباحاً - 4:00 مساءً'
    },
    {
        id: 2,
        name: 'مركز وسط غزة',
        region: 'وسط',
        address: 'شارع عمر المختار، وسط غزة',
        phone: '+970-8-2833333',
        hours: '8:00 صباحاً - 5:00 مساءً'
    },
    {
        id: 3,
        name: 'مركز جنوب غزة',
        region: 'جنوب',
        address: 'شارع الرشيد، خان يونس',
        phone: '+970-8-2844444',
        hours: '9:00 صباحاً - 4:00 مساءً'
    },
    {
        id: 4,
        name: 'مركز رفح',
        region: 'جنوب',
        address: 'شارع الجلاء، رفح',
        phone: '+970-8-2855555',
        hours: '8:00 صباحاً - 3:00 مساءً'
    }
];

// بيانات الجدول الزمني
const scheduleData = [
    {
        day: 'السبت',
        location: 'مركز شمال غزة',
        aid: 'غذاء',
        time: '10:00 صباحاً',
        status: 'available'
    },
    {
        day: 'السبت',
        location: 'مركز وسط غزة',
        aid: 'دواء',
        time: '2:00 مساءً',
        status: 'available'
    },
    {
        day: 'الأحد',
        location: 'مركز جنوب غزة',
        aid: 'مياه',
        time: '9:00 صباحاً',
        status: 'full'
    },
    {
        day: 'الاثنين',
        location: 'مركز رفح',
        aid: 'إيواء',
        time: '11:00 صباحاً',
        status: 'available'
    },
    {
        day: 'الثلاثاء',
        location: 'مركز شمال غزة',
        aid: 'غذاء',
        time: '3:00 مساءً',
        status: 'available'
    }
];

// تهيئة الصفحة عند تحميلها
$(document).ready(function() {
    renderServices();
    renderLocations();
    renderSchedule();
    setupEventListeners();
    setupFormValidation();
});

// ============================================
// دالة عرض أنواع المساعدات
// ============================================
function renderServices() {
    const container = $('#servicesContainer');
    container.empty();

    servicesData.forEach(service => {
        const statusClass = service.status === 'متوفر' ? 'success' : 'warning';
        const statusText = service.status === 'متوفر' ? 'متوفر' : 'ممتلئ';
        
        const card = `
            <div class="col-md-6 col-lg-3">
                <div class="service-card">
                    <i class="${service.icon}"></i>
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                    <span class="badge bg-${statusClass}">${statusText}</span>
                </div>
            </div>
        `;
        container.append(card);
    });

    // إضافة تأثير الظهور
    $('.service-card').hide().fadeIn(500);
}

// ============================================
// دالة عرض مواقع التوزيع
// ============================================
function renderLocations(filterRegion = '') {
    const container = $('#locationsContainer');
    container.empty();

    let filteredLocations = locationsData;
    
    if (filterRegion) {
        filteredLocations = locationsData.filter(loc => loc.region === filterRegion);
    }

    if (filteredLocations.length === 0) {
        container.html('<div class="col-12"><p class="text-center text-muted">لا توجد مواقع في هذه المنطقة</p></div>');
        return;
    }

    filteredLocations.forEach(location => {
        const card = `
            <div class="col-md-6 col-lg-4">
                <div class="location-card">
                    <h4><i class="fas fa-map-marker-alt"></i> ${location.name}</h4>
                    <p><strong>العنوان:</strong> ${location.address}</p>
                    <p><strong>الهاتف:</strong> <a href="tel:${location.phone}">${location.phone}</a></p>
                    <p><strong>ساعات العمل:</strong> ${location.hours}</p>
                    <span class="badge bg-info">المنطقة: ${location.region}</span>
                </div>
            </div>
        `;
        container.append(card);
    });

    // إضافة تأثير الظهور
    $('.location-card').hide().fadeIn(500);
}

// ============================================
// دالة عرض جدول المواعيد
// ============================================
function renderSchedule() {
    const tbody = $('#scheduleBody');
    tbody.empty();

    scheduleData.forEach(item => {
        const statusClass = item.status === 'available' ? 'available' : 'full';
        const statusText = item.status === 'available' ? 'متاح' : 'ممتلئ';
        
        const row = `
            <tr>
                <td>${item.day}</td>
                <td>${item.location}</td>
                <td>${item.aid}</td>
                <td>${item.time}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            </tr>
        `;
        tbody.append(row);
    });

    // إضافة تأثير الظهور
    $('#scheduleTable tbody tr').hide().fadeIn(500);
}

// ============================================
// إعداد مستمعي الأحداث
// ============================================
function setupEventListeners() {
    // تصفية مواقع التوزيع حسب المنطقة
    $('#locationFilter').on('change', function() {
        const selectedRegion = $(this).val();
        renderLocations(selectedRegion);
    });

    // معالجة نموذج طلب المساعدة
    $('#requestForm').on('submit', function(e) {
        e.preventDefault();
        handleRequestSubmit();
    });

    // معالجة نموذج الاتصال
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        handleContactSubmit();
    });

    // تأثير التمرير السلس (Smooth Scroll)
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });
}

// ============================================
// معالجة تقديم نموذج طلب المساعدة
// ============================================
function handleRequestSubmit() {
    const fullName = $('#fullName').val().trim();
    const phone = $('#phone').val().trim();
    const location = $('#location').val();
    const aidType = $('#aidType').val();
    const description = $('#description').val().trim();

    // التحقق من البيانات
    if (!fullName || !phone || !location || !aidType || !description) {
        showRequestStatus('يرجى ملء جميع الحقول', 'error');
        return;
    }

    // محاكاة إرسال البيانات
    const requestData = {
        name: fullName,
        phone: phone,
        location: location,
        aidType: aidType,
        description: description,
        timestamp: new Date().toLocaleString('ar-SA')
    };

    console.log('بيانات الطلب:', requestData);

    // إظهار رسالة النجاح
    showRequestStatus('تم تقديم طلبك بنجاح! سيتم التواصل معك قريباً.', 'success');

    // تنظيف النموذج
    $('#requestForm')[0].reset();

    // إخفاء الرسالة بعد 5 ثواني
    setTimeout(() => {
        $('#requestStatus').fadeOut();
    }, 5000);
}

// ============================================
// معالجة تقديم نموذج الاتصال
// ============================================
function handleContactSubmit() {
    const name = $('#contactName').val().trim();
    const email = $('#contactEmail').val().trim();
    const message = $('#contactMessage').val().trim();

    // التحقق من البيانات
    if (!name || !email || !message) {
        alert('يرجى ملء جميع الحقول');
        return;
    }

    // التحقق من صيغة البريد الإلكتروني
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('يرجى إدخال بريد إلكتروني صحيح');
        return;
    }

    // محاكاة إرسال البيانات
    const contactData = {
        name: name,
        email: email,
        message: message,
        timestamp: new Date().toLocaleString('ar-SA')
    };

    console.log('بيانات الاتصال:', contactData);

    // إظهار رسالة النجاح
    alert('شكراً لتواصلك معنا! سنرد عليك قريباً.');

    // تنظيف النموذج
    $('#contactForm')[0].reset();
}

// ============================================
// دالة إظهار رسالة الحالة
// ============================================
function showRequestStatus(message, type) {
    const statusDiv = $('#requestStatus');
    statusDiv.removeClass('success error');
    statusDiv.addClass(type);
    statusDiv.text(message);
    statusDiv.fadeIn();
}

// ============================================
// إعداد التحقق من صحة النماذج
// ============================================
function setupFormValidation() {
    // Bootstrap form validation
    const forms = document.querySelectorAll('.needs-validation');
    
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
}

// ============================================
// دوال مساعدة إضافية
// ============================================

// دالة لتنسيق التاريخ
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(date).toLocaleDateString('ar-SA', options);
}

// دالة للبحث السريع في الجدول
function filterTable(tableId, searchTerm) {
    const table = $(`#${tableId}`);
    const rows = table.find('tbody tr');
    
    rows.each(function() {
        const text = $(this).text().toLowerCase();
        if (text.includes(searchTerm.toLowerCase())) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
}

// إضافة تأثير Scroll للأزرار
$(window).on('scroll', function() {
    if ($(this).scrollTop() > 300) {
        // يمكن إضافة تأثيرات إضافية هنا
    }
});

// معالجة الأخطاء العامة
window.onerror = function(msg, url, lineNo, columnNo, error) {
    console.error('خطأ:', msg);
    return false;
};

// ============================================
// ميزة الوضع المظلم (Dark Mode)
// ============================================
$(document).ready(function() {
    const darkModeToggle = $('#darkModeToggle');
    const body = $('body');
    
    // التحقق من التفضيل المحفوظ في localStorage
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.addClass('dark-mode');
        darkModeToggle.html('<i class="fas fa-sun"></i> الوضع المضيء');
    }

    darkModeToggle.on('click', function() {
        body.toggleClass('dark-mode');
        
        if (body.hasClass('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeToggle.html('<i class="fas fa-sun"></i> الوضع المضيء');
        } else {
            localStorage.setItem('darkMode', 'disabled');
            darkModeToggle.html('<i class="fas fa-moon"></i> الوضع المظلم');
        }
    });
});
