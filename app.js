// 页面数据
const pages = [
  {
    id: 'page1',
    title: '欢迎页面',
  },
  {
    id: 'page2',
    title: '祝福页面',
    content: '愿你的生日充满欢乐和惊喜！',
    background: 'bg-gradient-to-br from-pink-300 to-purple-400'
  },
  {
    id: 'page3',
    title: '回忆页面',
    content: '每一个生日都是珍贵的回忆，愿这一天成为你最美好的记忆之一。',
    background: 'bg-gradient-to-br from-blue-300 to-teal-400'
  },
  {
    id: 'page4',
    title: '愿望页面',
    content: '在这个特别的日子里，许下你的心愿，让梦想成真！',
    background: 'bg-gradient-to-br from-yellow-300 to-orange-400'
  },
  {
    id: 'page5',
    title: '感恩页面',
    content: '感谢生命中的每一个精彩瞬间，祝你生日快乐！',
    background: 'bg-gradient-to-br from-green-300 to-emerald-400'
  }
];

// 当前页面索引
let currentPageIndex = 0;

// DOM 元素
const app = document.getElementById('app');

// 初始化函数
function init() {
  // 生成所有页面
  generateAllPages();

  // 添加页面切换事件监听
  document.getElementById('toPage2').addEventListener('click', () => {
    navigateToPage(1);
  });

  // 添加键盘导航
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentPageIndex < pages.length - 1) {
      navigateToPage(currentPageIndex + 1);
    } else if (e.key === 'ArrowLeft' && currentPageIndex > 0) {
      navigateToPage(currentPageIndex - 1);
    }
  });

  // 添加触摸滑动导航
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].screenX;
  }, false);

  document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, false);

  function handleSwipe() {
    if (touchEndX < touchStartX - 50 && currentPageIndex < pages.length - 1) {
      navigateToPage(currentPageIndex + 1);
    } else if (touchEndX > touchStartX + 50 && currentPageIndex > 0) {
      navigateToPage(currentPageIndex - 1);
    }
  }
  
  // 添加照片雨样式
  addPhotoRainStyles();
}

// 生成所有页面
function generateAllPages() {
  // 已经有page1，生成其他页面
  for (let i = 1; i < pages.length; i++) {
    createPage(pages[i]);
  }
}

// 创建单个页面
function createPage(pageData) {
  const page = document.createElement('div');
  page.id = pageData.id;
  page.className = 'page absolute inset-0 flex flex-col items-center justify-center p-6 opacity-0 pointer-events-none';
  page.style.zIndex = '10';

  // 设置背景
  if (pageData.background) {
    page.classList.add(...pageData.background.split(' '));
  } else {
    page.classList.add('bg-light');
  }

  // 页面标题
  const title = document.createElement('h2');
  title.className = 'text-[clamp(2rem,6vw,3.5rem)] font-birthday font-bold text-white text-shadow mb-8 animate-float text-center';
  title.textContent = pageData.title;
  page.appendChild(title);

  // 页面内容
  const content = document.createElement('div');
  content.className = 'w-full max-w-lg bg-white/20 backdrop-blur-sm rounded-xl p-8 mb-12 text-center shadow-lg';

  const contentText = document.createElement('p');
  contentText.className = 'text-[clamp(1.2rem,4vw,1.8rem)] font-birthday text-white mb-6';
  contentText.textContent = pageData.content;
  content.appendChild(contentText);

  // 添加装饰性元素
  if (pageData.id === 'page2') {
    // 动态生成彩色气球
    const balloonsContainer = document.createElement('div');
    balloonsContainer.className = 'flex flex-wrap justify-center gap-4 mt-6';
    for (let i = 0; i < 8; i++) {
      const balloon = document.createElement('div');
      const colors = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400', 'bg-pink-400', 'bg-orange-400', 'bg-teal-400'];
      balloon.className = `w-12 h-16 ${colors[i % colors.length]} rounded-full relative animate-float`;
      balloon.style.animationDelay = `${i * 0.3}s`;
      balloon.style.animationDuration = `${3 + i * 0.5}s`;

      // 气球线
      const string = document.createElement('div');
      string.className = 'absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-white/60';
      balloon.appendChild(string);

      balloonsContainer.appendChild(balloon);
    }
    content.appendChild(balloonsContainer);
  } else if (pageData.id === 'page3') {
    // 照片墙效果
    const photoWall = document.createElement('div');
    photoWall.className = 'grid grid-cols-2 gap-4 mt-6';
    for (let i = 0; i < 4; i++) {
      const photo = document.createElement('div');
      photo.className = 'aspect-square bg-white/30 rounded-lg overflow-hidden shadow-md transform hover:scale-105 transition-transform';
      photo.style.animationDelay = `${i * 0.2}s`;
      photo.style.animationDuration = '0.5s';

      // 添加实际图片
      const img = document.createElement('img');
      img.src = 'images/photo' + (i+1) + '.png'; // 使用images文件夹中的图片
      img.alt = '回忆照片';
      img.className = 'w-full h-full object-cover';
      photo.appendChild(img);

      photoWall.appendChild(photo);
    }
    content.appendChild(photoWall);
    
    // 添加照片雨效果
    const photoRain = createPhotoRain();
    page.appendChild(photoRain);
  } else if (pageData.id === 'page4') {
    // 许愿输入框
    const wishInput = document.createElement('textarea');
    wishInput.className = 'w-full p-4 rounded-lg bg-white/80 text-dark font-birthday mb-4 focus:outline-none focus:ring-2 focus:ring-accent';
    wishInput.placeholder = '在这里写下你的心愿...';
    wishInput.rows = 3;
    content.appendChild(wishInput);

    // 提交按钮
    const submitBtn = document.createElement('button');
    submitBtn.className = 'px-6 py-3 bg-accent text-dark font-birthday rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1';
    submitBtn.textContent = '许下心愿';
    submitBtn.addEventListener('click', () => {
      if (wishInput.value.trim()) {
        alert('心愿已许下，祝你梦想成真！');
        wishInput.value = '';
      } else {
        alert('请先写下你的心愿');
      }
    });
    content.appendChild(submitBtn);
  } else if (pageData.id === 'page5') {
    // 感恩卡片
    const card = document.createElement('div');
    card.className = 'bg-white/30 backdrop-blur-sm rounded-xl p-6 shadow-lg mt-6';

    const cardText = document.createElement('p');
    cardText.className = 'text-[clamp(1rem,3vw,1.2rem)] font-birthday text-white italic';
    cardText.textContent = '承蒙时光不弃，终究又长大了一岁，愿未来眼里是阳光，笑里是坦荡！';
    card.appendChild(cardText);

    content.appendChild(card);
  }

  page.appendChild(content);

  // 导航按钮
  const navButtons = document.createElement('div');
  navButtons.className = 'flex justify-center gap-4 w-full max-w-lg';

  if (pageData.id !== 'page1') {
    const prevBtn = document.createElement('button');
    prevBtn.className = 'px-6 py-3 bg-white/80 text-dark font-birthday rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center';
    prevBtn.innerHTML = '<i class="fa fa-arrow-left mr-2"></i> 上一页';
    prevBtn.addEventListener('click', () => {
      navigateToPage(currentPageIndex - 1);
    });
    navButtons.appendChild(prevBtn);
  }

  if (pageData.id !== 'page5') {
    const nextBtn = document.createElement('button');
    nextBtn.className = 'px-6 py-3 bg-white/80 text-dark font-birthday rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center';
    nextBtn.innerHTML = '下一页 <i class="fa fa-arrow-right ml-2"></i>';
    nextBtn.addEventListener('click', () => {
      navigateToPage(currentPageIndex + 1);
    });
    navButtons.appendChild(nextBtn);
  } else {
    // 最后一页添加重新开始按钮
    const restartBtn = document.createElement('button');
    restartBtn.className = 'px-6 py-3 bg-accent text-dark font-birthday rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center mx-auto';
    restartBtn.innerHTML = '重新开始 <i class="fa fa-refresh ml-2"></i>';
    restartBtn.addEventListener('click', () => {
      navigateToPage(0);
    });
    navButtons.appendChild(restartBtn);
  }

  page.appendChild(navButtons);

  // 装饰元素
  if (pageData.id !== 'page1') {
    const decorCount = 3;
    for (let i = 0; i < decorCount; i++) {
      const decor = document.createElement('div');
      const size = Math.floor(Math.random() * 30) + 15;
      const posX = Math.floor(Math.random() * 80) + 10;
      const posY = Math.floor(Math.random() * 80) + 10;
      const colors = ['bg-primary', 'bg-secondary', 'bg-accent'];

      decor.className = `absolute w-${size} h-${size} rounded-full ${colors[i % colors.length]} opacity-50 animate-float`;
      decor.style.left = `${posX}%`;
      decor.style.top = `${posY}%`;
      decor.style.animationDelay = `${i * 1}s`;

      page.appendChild(decor);
    }
  }

  app.appendChild(page);
}

// 修改后的 createPhotoRain 函数
function createPhotoRain() {
  const photoRainContainer = document.createElement('div');
  photoRainContainer.id = 'photo-rain';
  photoRainContainer.className = 'absolute inset-0 pointer-events-none z-20';
  
  // 创建多个照片雨滴
  const totalPhotos = 10; // 假设您总共有10张图片
  for (let i = 0; i < 30; i++) //雨滴数量
    {
    const photo = document.createElement('div');
    photo.className = 'absolute w-16 h-16 rounded-lg overflow-hidden opacity-80';
    
    // 循环选择照片，使用所有图片
    const photoIndex = (i % totalPhotos) + 1;
    photo.innerHTML = `<img src="images/photo${photoIndex}.png" alt="回忆照片" class="w-full h-full object-cover">`;
    
    // 设置初始位置和动画
    const leftPos = Math.random() * 100;
    photo.style.left = `${leftPos}%`;
    photo.style.top = '-100px';
    
    // 添加动画样式
    const animationDuration = 3 + Math.random() * 5;
    const animationDelay = Math.random() * 5;
    
    photo.style.animation = `photoRainFall ${animationDuration}s linear ${animationDelay}s infinite`;
    photoRainContainer.appendChild(photo);
  }
  
  return photoRainContainer;
}

// 替换原有的 addPhotoRainStyles 函数
function addPhotoRainStyles() {
  // 检查是否已经添加过样式
  if (document.getElementById('photo-rain-styles')) return;
  
  const style = document.createElement('style');
  style.id = 'photo-rain-styles';
  style.textContent = `
    @keyframes photoRainFall {
      0% {
        transform: translateY(-100px) rotate(0deg);
      }
      70% {
        transform: translateY(calc(100vh - 150px)) rotate(360deg);
        animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
      }
      80% {
        transform: translateY(calc(100vh - 120px)) rotate(360deg);
        animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
      }
      85% {
        transform: translateY(calc(100vh - 135px)) rotate(360deg);
        animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
      }
      90% {
        transform: translateY(calc(100vh - 125px)) rotate(360deg);
        animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
      }
      100% {
        transform: translateY(calc(100vh - 130px)) rotate(360deg);
      }
    }
  `;
  document.head.appendChild(style);
}

// 导航到指定页面
function navigateToPage(index) {
  if (index < 0 || index >= pages.length) return;

  // 隐藏当前页面
  const currentPage = document.getElementById(pages[currentPageIndex].id);
  currentPage.classList.add('page-exit');
  currentPage.classList.remove('page-enter-active');

  // 延迟显示新页面
  setTimeout(() => {
    currentPage.classList.add('opacity-0', 'pointer-events-none');
    currentPage.classList.remove('page-exit', 'page-exit-active');

    // 更新当前页面索引
    currentPageIndex = index;

    // 显示新页面
    const newPage = document.getElementById(pages[currentPageIndex].id);
    newPage.classList.remove('opacity-0', 'pointer-events-none');
    newPage.classList.add('page-enter');

    setTimeout(() => {
      newPage.classList.add('page-enter-active');
      newPage.classList.remove('page-enter');
    }, 50);

    // 添加页面切换动画效果
    addPageTransitionEffect();
  }, 500);
}

// 添加页面切换动画效果
function addPageTransitionEffect() {
  // 创建粒子效果
  const particleCount = 30;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const size = Math.floor(Math.random() * 15) + 5;
    const colors = ['bg-primary', 'bg-secondary', 'bg-accent', 'bg-white'];

    particle.className = `fixed w-${size} h-${size} rounded-full ${colors[Math.floor(Math.random() * colors.length)]}`;
    particle.style.left = `${Math.floor(Math.random() * 100)}%`;
    particle.style.top = `${Math.floor(Math.random() * 100)}%`;
    particle.style.zIndex = '100';
    particle.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out forwards`;
    particle.style.opacity = '0.7';

    document.body.appendChild(particle);

    // 动画结束后移除粒子
    setTimeout(() => {
      particle.remove();
    }, 3000);
  }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);

// 响应式处理
window.addEventListener('resize', () => {
  // 调整元素大小或位置以适应新窗口尺寸
});