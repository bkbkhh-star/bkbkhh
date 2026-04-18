/* ==========================================
   ANTIGRAVITY - 스크립트 (인터랙션 & 애니메이션)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================
     1. 네비게이션 스크롤 효과
  ============================================ */
  const navbar = document.getElementById('navbar');

  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ============================================
     2. 모바일 햄버거 메뉴
  ============================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // 아이콘 애니메이션
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translateY(7px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // 링크 클릭 시 메뉴 닫기
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  /* ============================================
     3. 히어로 파티클 생성
  ============================================ */
  const particleContainer = document.getElementById('hero-particles');

  const createParticle = () => {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // 랜덤 속성 설정
    const size = Math.random() * 4 + 1; // 1~5px
    const left = Math.random() * 100; // 0~100%
    const duration = Math.random() * 15 + 10; // 10~25초
    const delay = Math.random() * 10; // 0~10초 딜레이

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: 0;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: 0;
    `;

    particleContainer.appendChild(particle);

    // 애니메이션 완료 후 재생성
    setTimeout(() => {
      particle.remove();
    }, (duration + delay) * 1000);
  };

  // 초기 파티클 생성
  for (let i = 0; i < 20; i++) {
    createParticle();
  }

  // 주기적으로 파티클 추가
  setInterval(() => {
    if (particleContainer.children.length < 25) {
      createParticle();
    }
  }, 1500);

  /* ============================================
     4. 스크롤 기반 reveal 애니메이션
  ============================================ */

  // reveal 클래스를 추가할 요소들
  const revealElements = [
    // 기능 카드들
    { el: '#feat-card-1', delay: 0 },
    { el: '#feat-card-2', delay: 100 },
    { el: '#feat-card-3', delay: 200 },
    { el: '#feat-card-4', delay: 300 },
    { el: '#feat-card-5', delay: 400 },
    { el: '#feat-card-6', delay: 500 },
    // 제품 이미지들
    { el: '#prod-img-1', delay: 0 },
    { el: '#prod-img-2', delay: 100 },
    { el: '#prod-img-3', delay: 200 },
    // 광고 배너
    { el: '#ad-banner-1', delay: 0 },
    { el: '#ad-banner-2', delay: 150 },
    // 갤러리
    { el: '#gall-item-1', delay: 0 },
    { el: '#gall-item-2', delay: 100 },
    { el: '#gall-item-3', delay: 200 },
    // 가격 카드
    { el: '#price-card-1', delay: 0 },
    { el: '#price-card-2', delay: 150 },
    { el: '#price-card-3', delay: 300 },
    // 스펙 테이블
    { el: '#specs-table', delay: 0 },
  ];

  revealElements.forEach(({ el, delay }) => {
    const element = document.querySelector(el);
    if (element) {
      element.classList.add('reveal');
      if (delay > 0) {
        element.style.transitionDelay = `${delay}ms`;
      }
    }
  });

  // Intersection Observer로 요소가 뷰포트에 들어올 때 애니메이션
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ============================================
     5. 제품 이미지 카드 클릭 인터랙션
  ============================================ */
  const productImgCards = document.querySelectorAll('.product-img-card');

  productImgCards.forEach(card => {
    card.addEventListener('click', () => {
      productImgCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  /* ============================================
     6. 히어로 데이터 카드 실시간 애니메이션
  ============================================ */
  const dataValue = document.querySelector('.data-value');
  const dataTrend = document.querySelector('.data-trend');

  // 시뮬레이션된 혈당 변화
  const bloodGlucoseValues = [
    { value: 98, trend: '↑ 최적', type: 'up' },
    { value: 102, trend: '↑ 상승', type: 'up' },
    { value: 105, trend: '→ 안정', type: 'stable' },
    { value: 101, trend: '↓ 하강', type: 'down' },
    { value: 97, trend: '✓ 최적', type: 'up' },
  ];

  let glucoseIndex = 0;

  const updateGlucose = () => {
    glucoseIndex = (glucoseIndex + 1) % bloodGlucoseValues.length;
    const { value, trend, type } = bloodGlucoseValues[glucoseIndex];

    // 값 업데이트 애니메이션
    if (dataValue) {
      dataValue.style.opacity = '0';
      dataValue.style.transform = 'translateY(-6px)';
      setTimeout(() => {
        dataValue.textContent = `${value} mg/dL`;
        dataValue.style.opacity = '1';
        dataValue.style.transform = 'translateY(0)';
        dataValue.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      }, 300);
    }

    if (dataTrend) {
      dataTrend.textContent = trend;
      dataTrend.className = `data-trend ${type}`;
    }
  };

  setInterval(updateGlucose, 3500);

  /* ============================================
     7. 스무스 앵커 스크롤
  ============================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  /* ============================================
     8. 시차 스크롤 (Parallax) 효과
  ============================================ */
  const heroVisual = document.querySelector('.hero-visual');
  const heroBgGrid = document.querySelector('.hero-bg-grid');

  const handleParallax = () => {
    const scrollY = window.scrollY;

    if (heroVisual) {
      heroVisual.style.transform = `translateY(${scrollY * 0.12}px)`;
    }

    if (heroBgGrid) {
      heroBgGrid.style.transform = `translateY(${scrollY * 0.05}px)`;
    }
  };

  window.addEventListener('scroll', handleParallax, { passive: true });

  /* ============================================
     9. 갤러리 이미지 hover 글로우 효과
  ============================================ */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.zIndex = '10';
    });
    item.addEventListener('mouseleave', () => {
      item.style.zIndex = '';
    });
  });

  /* ============================================
     10. 스펙 테이블 행 호버 하이라이트
  ============================================ */
  document.querySelectorAll('.specs-table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.querySelectorAll('td').forEach(td => {
        td.style.transition = 'background 0.2s ease';
      });
    });
  });

  /* ============================================
     11. 카운터 애니메이션 (히어로 스탯)
  ============================================ */
  const animateCounters = () => {
    // 이미 실행됐으면 스킵
    if (animateCounters.done) return;

    const heroSection = document.getElementById('hero');
    if (!heroSection) return;

    const rect = heroSection.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      animateCounters.done = true;

      const stats = document.querySelectorAll('.stat-number');
      stats.forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(10px)';
        stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        setTimeout(() => {
          stat.style.opacity = '1';
          stat.style.transform = 'translateY(0)';
        }, 800);
      });
    }
  };

  window.addEventListener('scroll', animateCounters, { passive: true });

  /* ============================================
     12. 가격 카드 호버 효과 강화
  ============================================ */
  document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      // 다른 카드들을 약간 어둡게
      document.querySelectorAll('.pricing-card').forEach(otherCard => {
        if (otherCard !== card && !otherCard.classList.contains('pricing-card--featured')) {
          otherCard.style.opacity = '0.65';
          otherCard.style.transition = 'opacity 0.3s ease';
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      document.querySelectorAll('.pricing-card').forEach(otherCard => {
        otherCard.style.opacity = '';
      });
    });
  });

  /* ============================================
     13. 네비게이션 활성 링크 하이라이트
  ============================================ */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const updateActiveNavLink = () => {
    let currentSectionId = '';

    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop <= 100) {
        currentSectionId = section.id;
      }
    });

    navLinkEls.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
        link.style.color = 'var(--color-green)';
      } else {
        link.style.color = '';
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  /* ============================================
     14. 광고 배너 클릭 물결 효과
  ============================================ */
  document.querySelectorAll('.ad-banner').forEach(banner => {
    banner.addEventListener('click', (e) => {
      const ripple = document.createElement('div');
      const rect = banner.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ripple.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: rgba(57, 255, 20, 0.5);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: rippleEffect 0.8s ease-out forwards;
        pointer-events: none;
        z-index: 10;
      `;

      // ripple 키프레임 동적 추가
      if (!document.getElementById('ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
          @keyframes rippleEffect {
            0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(150); opacity: 0; }
          }
        `;
        document.head.appendChild(style);
      }

      banner.style.position = 'relative';
      banner.appendChild(ripple);

      setTimeout(() => ripple.remove(), 800);
    });
  });

  console.log('🚀 Antigravity 웹사이트 초기화 완료');
});
