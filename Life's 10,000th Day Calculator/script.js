// 多语言文本配置
const translations = {
    zh: {
        title: "📅 人生第1万天计算器",
        tagline: "生命中的每一个里程碑都值得被铭记与庆祝",
        birthday_label: "选择你的出生日期：",
        calculate_btn: "计算我的第1万天",
        select_date_hint: "点击选择日期",
        custom_date_hint: "此日期选择器完全支持中英文切换",
        birthday_note: "* 第1万天是从出生当天开始计算的（生日当天为第1天）",
        footer: "✨ 每一个今天都是余生中最年轻的一天",
        result_title: "🎉 你的第1万天里程碑",
        birthday_label_result: "你的生日：",
        today_label: "今天日期：",
        milestone_label: "这是你的第 10,000 天",
        days_until: "距离天数",
        days_passed: "已过去天数",
        age_at_milestone: "当时年龄（岁）",
        weeks_approx: "大约周数",
        future_hint: "📌 小提示：",
        future_hint_text: "你的第1万天将在 {phase} 到来。届时你大约 {age} 岁，可以提前规划如何庆祝这个特殊的日子！",
        past_hint: "🎊 祝贺你！",
        past_hint_text: "你已经度过了人生第1万天里程碑！这是 {phase} 的重要时刻，希望你当时有好好庆祝。",
        share_title: "📤 分享这个特殊时刻",
        share_description: "与朋友分享你的第1万天日期",
        share_weibo: "微博",
        share_twitter: "Twitter",
        share_facebook: "Facebook",
        share_copy: "复制链接",
        copy_success: "链接已复制到剪贴板！",
        // ========== 修正：星期标题改为数组 ==========
        weekdays: ["日", "一", "二", "三", "四", "五", "六"],
        // 月份名称
        monthNames: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
        monthNamesFull: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"],
        clear_btn: "清除",
        today_btn: "今天",
        confirm_btn: "确认",
        error_empty: "请先选择你的出生日期",
        error_future: "出生日期不能是未来时间哦"
    },
    en: {
        title: "📅 10,000th Day Calculator",
        tagline: "Every milestone in life is worth remembering and celebrating",
        birthday_label: "Select your birth date:",
        calculate_btn: "Calculate My 10,000th Day",
        select_date_hint: "Click to select date",
        custom_date_hint: "This date picker fully supports English/Chinese switching",
        birthday_note: "* The 10,000th day is counted from the day of birth (birthday is day 1)",
        footer: "✨ Every today is the youngest day for the rest of your life",
        result_title: "🎉 Your 10,000th Day Milestone",
        birthday_label_result: "Your birthday:",
        today_label: "Today's date:",
        milestone_label: "This is your 10,000th day",
        days_until: "Days until",
        days_passed: "Days passed",
        age_at_milestone: "Age at milestone",
        weeks_approx: "Approx. weeks",
        future_hint: "📌 Tip:",
        future_hint_text: "Your 10,000th day will come during your {phase}. You'll be about {age} years old then - plan ahead to celebrate this special day!",
        past_hint: "🎊 Congratulations!",
        past_hint_text: "You've already passed your 10,000th day milestone! This was an important moment in your {phase}. Hope you celebrated it well.",
        share_title: "📤 Share This Special Moment",
        share_description: "Share your 10,000th day date with friends",
        share_weibo: "Weibo",
        share_twitter: "Twitter",
        share_facebook: "Facebook",
        share_copy: "Copy Link",
        copy_success: "Link copied to clipboard!",
        // ========== 修正：星期标题改为标准三字母缩写数组 ==========
        weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        // 月份名称
        monthNames: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        monthNamesFull: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        clear_btn: "Clear",
        today_btn: "Today",
        confirm_btn: "Confirm",
        error_empty: "Please select your birth date first",
        error_future: "Birth date cannot be in the future"
    }
};

// 当前语言
let currentLang = 'zh';

// 日期选择器相关变量
let currentPickerDate = new Date();
let selectedDate = null;
let selectorYear = new Date().getFullYear();

// 初始化语言
document.addEventListener('DOMContentLoaded', function() {
    // 初始化语言切换按钮
    document.getElementById('lang-zh').addEventListener('click', () => switchLanguage('zh'));
    document.getElementById('lang-en').addEventListener('click', () => switchLanguage('en'));
    
    // 初始化日期选择器
    initDatePicker();
    
    // 如果URL中有日期参数，则自动填充并计算
    const urlParams = new URLSearchParams(window.location.search);
    const dateParam = urlParams.get('birthday');
    if (dateParam) {
        document.getElementById('birthday').value = dateParam;
        const date = new Date(dateParam);
        selectedDate = date;
        updateSelectedDateDisplay();
        calculate10000thDay();
    }
});

// 切换语言
function switchLanguage(lang) {
    currentLang = lang;
    
    // 更新按钮状态
    document.getElementById('lang-zh').classList.toggle('active', lang === 'zh');
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    
    // 更新所有带 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // 特殊处理：weekdays 是数组，不直接设置文本
            if (key !== 'weekdays') {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // 更新日期选择器显示
    if (selectedDate) {
        updateSelectedDateDisplay();
    }
    renderCalendar();
    updateYearMonthSelector();
    
    // 如果有结果显示，重新计算以更新结果文本
    const resultElement = document.getElementById('result');
    if (resultElement.style.display !== 'none') {
        calculate10000thDay();
    }
}

// 初始化日期选择器
function initDatePicker() {
    selectorYear = currentPickerDate.getFullYear();
    renderCalendar();
    updateYearMonthSelector();
    
    // 点击页面其他地方关闭选择器
    document.addEventListener('click', function(event) {
        const picker = document.getElementById('custom-date-picker');
        const input = document.getElementById('custom-date-display');
        if (picker && input && !picker.contains(event.target) && !input.contains(event.target)) {
            picker.style.display = 'none';
        }
    });
}

// 切换日期选择器的显示/隐藏
function toggleDatePicker() {
    const picker = document.getElementById('custom-date-picker');
    picker.style.display = picker.style.display === 'block' ? 'none' : 'block';
}

// 切换年/月选择器的显示/隐藏
function toggleYearMonthSelector() {
    const selector = document.getElementById('year-month-selector');
    const content = document.querySelector('.date-picker-content');
    
    if (selector.style.display === 'none' || selector.style.display === '') {
        selector.style.display = 'block';
        content.style.display = 'none';
        updateYearMonthSelector();
    } else {
        selector.style.display = 'none';
        content.style.display = 'block';
    }
}

// 更新年/月选择器
function updateYearMonthSelector() {
    // 更新年份显示
    document.getElementById('current-selector-year').textContent = selectorYear;
    
    // 更新月份显示
    const monthGrid = document.querySelector('.month-grid');
    monthGrid.innerHTML = '';
    
    const monthNames = translations[currentLang].monthNames;
    const currentMonth = currentPickerDate.getMonth();
    
    monthNames.forEach((monthName, index) => {
        const monthItem = document.createElement('div');
        monthItem.className = 'month-item';
        monthItem.setAttribute('data-month', index);
        monthItem.textContent = monthName;
        
        // 标记当前选中的月份
        if (index === currentMonth && selectorYear === currentPickerDate.getFullYear()) {
            monthItem.classList.add('selected-month');
        }
        
        monthItem.onclick = function() { selectMonth(index); };
        monthGrid.appendChild(monthItem);
    });
}

// 渲染日历
function renderCalendar() {
    const year = currentPickerDate.getFullYear();
    const month = currentPickerDate.getMonth();
    
    // 更新标题
    const titleEl = document.getElementById('current-month-year');
    if (currentLang === 'zh') {
        titleEl.textContent = `${year}年${month + 1}月`;
    } else {
        const monthNames = translations[currentLang].monthNamesFull;
        titleEl.textContent = `${monthNames[month]} ${year}`;
    }
    
    // ========== 动态生成星期标题 ==========
    const weekdaysEl = document.querySelector('.weekdays');
    weekdaysEl.innerHTML = '';
    const weekdaysArray = translations[currentLang].weekdays;
    weekdaysArray.forEach(day => {
        const dayEl = document.createElement('span');
        dayEl.textContent = day;
        weekdaysEl.appendChild(dayEl);
    });
    
    // 计算当月第一天和最后一天
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay(); // 0 = 周日, 1 = 周一, ...
    
    // 生成日期网格
    const daysGrid = document.getElementById('calendar-days');
    daysGrid.innerHTML = '';
    
    // 添加上个月的末尾几天
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = 0; i < startingDay; i++) {
        const day = document.createElement('div');
        day.className = 'day other-month';
        day.textContent = prevMonthLastDay - startingDay + i + 1;
        daysGrid.appendChild(day);
    }
    
    // 添加当月所有天
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'day';
        day.textContent = i;
        
        const thisDay = new Date(year, month, i);
        thisDay.setHours(0, 0, 0, 0);
        
        // 标记今天
        if (thisDay.getTime() === today.getTime()) {
            day.classList.add('today');
        }
        
        // 标记已选中的日期
        if (selectedDate && thisDay.getTime() === selectedDate.getTime()) {
            day.classList.add('selected');
        }
        
        // 禁止选择未来日期
        if (thisDay > today) {
            day.classList.add('other-month');
            day.style.cursor = 'not-allowed';
            day.style.opacity = '0.5';
        } else {
            day.onclick = function() { selectDate(thisDay); };
        }
        
        daysGrid.appendChild(day);
    }
    
    // 填充剩余格子
    const totalCells = 42;
    const cellsSoFar = startingDay + daysInMonth;
    for (let i = 1; i <= (totalCells - cellsSoFar); i++) {
        const day = document.createElement('div');
        day.className = 'day other-month';
        day.textContent = i;
        daysGrid.appendChild(day);
    }
}

// 切换月份
function changePickerMonth(delta) {
    currentPickerDate.setMonth(currentPickerDate.getMonth() + delta);
    selectorYear = currentPickerDate.getFullYear();
    renderCalendar();
    updateYearMonthSelector();
}

// 切换选择器年份
function changeSelectorYear(delta) {
    selectorYear += delta;
    updateYearMonthSelector();
}

// 选择月份
function selectMonth(monthIndex) {
    currentPickerDate.setFullYear(selectorYear, monthIndex, 1);
    renderCalendar();
    toggleYearMonthSelector(); // 切换回日期选择器
}

// 选择日期
function selectDate(date) {
    selectedDate = date;
    renderCalendar();
    updateSelectedDateDisplay();
}

// 清除选择
function clearSelectedDate() {
    selectedDate = null;
    document.getElementById('birthday').value = '';
    const hintText = currentLang === 'zh' ? '点击选择日期' : 'Click to select date';
    document.getElementById('selected-date-text').textContent = hintText;
    document.getElementById('custom-date-picker').style.display = 'none';
}

// 选择今天
function selectToday() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectDate(today);
}

// 确认选择
function confirmDateSelection() {
    if (selectedDate) {
        const formattedDate = selectedDate.toISOString().split('T')[0];
        document.getElementById('birthday').value = formattedDate;
        document.getElementById('custom-date-picker').style.display = 'none';
    }
}

// 更新显示文本
function updateSelectedDateDisplay() {
    if (!selectedDate) return;
    
    const displayEl = document.getElementById('selected-date-text');
    if (currentLang === 'zh') {
        displayEl.textContent = `${selectedDate.getFullYear()}年${selectedDate.getMonth()+1}月${selectedDate.getDate()}日`;
    } else {
        const monthNames = translations[currentLang].monthNames;
        displayEl.textContent = `${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
    }
}

// 显示错误信息
function showError(messageKey) {
    const errorEl = document.getElementById('error-message');
    errorEl.textContent = translations[currentLang][messageKey];
    errorEl.style.display = 'block';
    setTimeout(() => { errorEl.style.display = 'none'; }, 5000);
}

// 主计算函数
function calculate10000thDay() {
    // 1. 获取并验证输入
    const birthdayInput = document.getElementById('birthday').value;
    if (!birthdayInput) {
        showError('error_empty');
        return;
    }
    
    const birthday = new Date(birthdayInput);
    const today = new Date();
    
    // 验证日期不是未来
    if (birthday > today) {
        showError('error_future');
        return;
    }
    
    // 2. 计算第1万天
    const tenThousandthDay = new Date(birthday.getTime() + (10000 - 1) * 24 * 60 * 60 * 1000);
    
    // 3. 计算其他数据
    const daysUntil = Math.ceil((tenThousandthDay - today) / (1000 * 60 * 60 * 24));
    const ageAtMilestone = (10000 / 365.25).toFixed(1);
    
    // 4. 判断人生阶段
    let lifePhase = "";
    let lifePhaseEn = "";
    if (ageAtMilestone < 12) {
        lifePhase = "童年时期";
        lifePhaseEn = "childhood";
    } else if (ageAtMilestone < 18) {
        lifePhase = "青少年时期";
        lifePhaseEn = "adolescence";
    } else if (ageAtMilestone < 30) {
        lifePhase = "青年时期";
        lifePhaseEn = "young adulthood";
    } else if (ageAtMilestone < 50) {
        lifePhase = "壮年时期";
        lifePhaseEn = "middle adulthood";
    } else {
        lifePhase = "成熟时期";
        lifePhaseEn = "mature adulthood";
    }
    
    // 5. 根据当前语言格式化日期
    const locale = currentLang === 'zh' ? 'zh-CN' : 'en-US';
    
    const dateFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    };
    
    const shortDateFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    
    const formattedDate = tenThousandthDay.toLocaleDateString(locale, dateFormatOptions);
    const formattedBirthday = birthday.toLocaleDateString(locale, shortDateFormatOptions);
    const formattedToday = today.toLocaleDateString(locale, shortDateFormatOptions);
    
    // 6. 准备分享数据
    const shareUrl = window.location.href.split('?')[0] + '?birthday=' + encodeURIComponent(birthdayInput);
    const shareText = currentLang === 'zh' 
        ? `我的第10,000天将在 ${formattedDate} 到来！快来计算你的第1万天吧！`
        : `My 10,000th day will be on ${formattedDate}! Calculate yours now!`;
    
    // 7. 生成结果HTML
    const t = translations[currentLang];
    const phaseText = currentLang === 'zh' ? lifePhase : lifePhaseEn;
    
    const resultHTML = `
        <h2 class="result-header">${t.result_title}</h2>
        
        <div class="milestone-card">
            <p><strong>${t.birthday_label_result}</strong> ${formattedBirthday}</p>
            <p><strong>${t.today_label}</strong> ${formattedToday}</p>
            <p class="big-date">${formattedDate}</p>
            <p style="text-align: center;">${t.milestone_label}</p>
        </div>
        
        <div class="stats-grid">
            <div class="stat-box">
                <span class="stat-value">${daysUntil > 0 ? daysUntil : 0}</span>
                <span class="stat-label">${daysUntil > 0 ? t.days_until : t.days_passed}</span>
            </div>
            <div class="stat-box">
                <span class="stat-value">${ageAtMilestone}</span>
                <span class="stat-label">${t.age_at_milestone}</span>
            </div>
            <div class="stat-box">
                <span class="stat-value">${Math.floor(10000 / 7)}</span>
                <span class="stat-label">${t.weeks_approx}</span>
            </div>
        </div>
        
        ${daysUntil > 0 ? 
            `<div class="phase-hint">
                <strong>${t.future_hint}</strong> ${t.future_hint_text.replace('{phase}', phaseText).replace('{age}', ageAtMilestone)}
            </div>` 
            : 
            `<div class="phase-hint">
                <strong>${t.past_hint}</strong> ${t.past_hint_text.replace('{phase}', phaseText)}
            </div>`
        }
        
        <div class="share-section">
            <div class="share-title">
                <i class="fas fa-share-alt"></i>
                <span>${t.share_title}</span>
            </div>
            <p style="color: #666; margin-bottom: 1rem;">${t.share_description}</p>
            <div class="share-buttons">
                <a href="https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}" target="_blank" class="share-btn weibo">
                    <i class="fab fa-weibo"></i>
                    <span>${t.share_weibo}</span>
                </a>
                <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}" target="_blank" class="share-btn twitter">
                    <i class="fab fa-twitter"></i>
                    <span>${t.share_twitter}</span>
                </a>
                <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}" target="_blank" class="share-btn facebook">
                    <i class="fab fa-facebook"></i>
                    <span>${t.share_facebook}</span>
                </a>
                <button class="share-btn copy" onclick="copyToClipboard('${shareUrl}')">
                    <i class="fas fa-copy"></i>
                    <span>${t.share_copy}</span>
                </button>
            </div>
            <div id="copy-feedback" class="copy-feedback"></div>
        </div>
    `;
    
    // 8. 更新页面显示
    const resultElement = document.getElementById('result');
    resultElement.innerHTML = resultHTML;
    resultElement.style.display = 'block';
    
    // 9. 更新URL以便分享
    const newUrl = new URL(window.location);
    newUrl.searchParams.set('birthday', birthdayInput);
    window.history.pushState({}, '', newUrl);
    
    // 10. 滚动到结果区域
    resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 复制链接到剪贴板
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        const feedback = document.getElementById('copy-feedback');
        feedback.textContent = translations[currentLang].copy_success;
        feedback.style.display = 'block';
        setTimeout(() => {
            feedback.style.display = 'none';
        }, 3000);
    }).catch(err => {
        console.error('复制失败: ', err);
    });
}

// 键盘支持：按Enter键触发计算
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.activeElement.id === 'custom-date-display') {
        toggleDatePicker();
    }
});