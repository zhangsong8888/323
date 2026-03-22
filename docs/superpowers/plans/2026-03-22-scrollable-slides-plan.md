# 滚动式幻灯片实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans

**Goal:** 将固定高度幻灯片改为纵向滚动式布局，解决内容溢出问题

**Architecture:** 修改 CSS 为 min-height + auto height，修改 JS 使用 scrollIntoView 定位

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+)

---

### Task 1: 修改 CSS 布局模型

**Files:**
- Modify: `E:\opencodeproject\presentation.css`

- [ ] **Step 1: 修改 .slide 基础样式**

将 `.slide` 从固定高度改为自适应：

```css
/* 之前 */
.slide {
    width: 100vw;
    height: 100vh;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 30px 50px 140px 50px;
    flex-shrink: 0;
    position: relative;
    overflow: hidden;
}

/* 之后 */
.slide {
    width: 100%;
    min-height: 100vh;
    height: auto;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 40px 60px 80px 60px;
    position: relative;
    overflow-y: auto;
    overflow-x: hidden;
}
```

- [ ] **Step 2: 修改 .slider 容器**

```css
/* 之前 */
.slider {
    display: flex;
    width: 1000vw;
    height: 100vh;
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 之后 */
.slider {
    display: block;
    width: 100%;
    height: 100vh;
    overflow-y: auto;
    overflow-x: hidden;
    scroll-snap-type: y mandatory;
    scroll-behavior: smooth;
}

.slide {
    scroll-snap-align: start;
}
```

- [ ] **Step 3: 恢复字体大小**

```css
/* 恢复标题大小 */
.slide-content h1 {
    font-size: 2.5rem; /* 从 2rem 恢复 */
    margin-bottom: 12px;
}

/* 恢复副标题 */
.slide-subtitle {
    font-size: 1.2rem; /* 从 1rem 恢复 */
    margin-bottom: 32px;
}
```

- [ ] **Step 4: 调整导航栏位置**

```css
.nav-bar {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 100;
    /* 其他样式不变 */
}

/* 恢复 padding，不需要额外底部空间 */
.slide {
    padding: 40px 60px 80px 60px; /* 减少底部 padding */
}
```

- [ ] **Step 5: Commit CSS changes**

```bash
git add presentation.css
git commit -m "feat(css): 改为滚动式布局，恢复字体大小"
```

---

### Task 2: 修改 JavaScript 导航逻辑

**Files:**
- Modify: `E:\opencodeproject\presentation.js`

- [ ] **Step 1: 修改 goToSlide 方法**

```javascript
// 之前
goToSlide(index) {
    if (index < 0 || index >= this.totalSlides || index === this.currentIndex) return;
    
    this.isAnimating = true;
    this.currentIndex = index;
    
    // Update slider position
    this.slider.style.transform = `translateX(-${this.currentIndex * 100}vw)`;
    
    // ...
}

// 之后
goToSlide(index) {
    if (index < 0 || index >= this.totalSlides || index === this.currentIndex) return;
    
    this.isAnimating = true;
    this.currentIndex = index;
    
    // Scroll to slide using scrollIntoView
    this.slides[index].scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'start'
    });
    
    // Update UI
    this.updateUI();
    
    // Reset animation lock
    setTimeout(() => {
        this.isAnimating = false;
    }, 800);
}
```

- [ ] **Step 2: 添加 slides 集合引用**

```javascript
constructor() {
    // ... existing code ...
    this.slides = document.querySelectorAll('.slide');
    
    this.init();
}
```

- [ ] **Step 3: 添加滚动监听**

```javascript
init() {
    this.createProgressDots();
    this.bindEvents();
    this.updateUI();
    
    // 添加滚动监听，更新当前页码
    this.bindScrollListener();
}

bindScrollListener() {
    this.slider.addEventListener('scroll', () => {
        if (this.isAnimating) return;
        
        const scrollTop = this.slider.scrollTop;
        const slideHeight = window.innerHeight;
        const newIndex = Math.round(scrollTop / slideHeight);
        
        if (newIndex !== this.currentIndex && newIndex >= 0 && newIndex < this.totalSlides) {
            this.currentIndex = newIndex;
            this.updateUI();
        }
    }, { passive: true });
}
```

- [ ] **Step 4: Commit JS changes**

```bash
git add presentation.js
git commit -m "feat(js): 改为 scrollIntoView 导航，添加滚动监听"
```

---

### Task 3: 测试验证

**Files:**
- 浏览器测试

- [ ] **Step 1: 打开浏览器测试**

```bash
start "E:/opencodeproject/presentation.html"
```

- [ ] **Step 2: 验证功能**

测试清单：
- [ ] 所有10页可以正常显示
- [ ] 内容无溢出，可滚动查看
- [ ] 键盘导航正常（↑↓←→空格）
- [ ] 导航点点击正常
- [ ] 页码显示正确
- [ ] 响应式布局正常

- [ ] **Step 3: 修复发现的问题**（如有）

- [ ] **Step 4: Commit 修复**

```bash
git add .
git commit -m "fix: 修复测试发现的问题"
```

---

### Task 4: 推送到 GitHub

**Files:**
- 推送到远程

- [ ] **Step 1: Push 到 GitHub**

```bash
git push origin master
```

- [ ] **Step 2: 验证推送成功**

检查 https://github.com/zhangsong8888/323 是否更新

---

## 验收标准

- [ ] 所有内容可完整显示，无溢出
- [ ] 导航栏不遮挡内容
- [ ] 键盘/鼠标/触摸导航正常
- [ ] 进度点和页码正确显示
- [ ] 推送到 GitHub 成功
