import { useEffect } from 'react';

export function useNavbarScroll() {
  useEffect(() => {
    const update = () => {
      const nav = document.querySelector('.navbar');
      if (!nav) return;
      nav.style.background = window.scrollY > 60 ? 'rgba(10,15,46,0.99)' : 'rgba(10,15,46,0.96)';
    };

    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);
}

export function useFadeAnimations(path) {
  useEffect(() => {
    const faders = document.querySelectorAll('.fade-up');
    if (!faders.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.13 }
    );

    faders.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
}

export function useHeroSlider(path) {
  useEffect(() => {
    const track = document.getElementById('heroBgSlider');
    if (!track) return undefined;

    const slides = [
      {
        tag: 'Payment Processing',
        title: 'Payment Processing & eCommerce',
        desc: 'Solitran makes card processing easier so you can offer cardholders the products they want — chip cards, mobile wallets, and full eCommerce solutions.',
      },
      {
        tag: 'PoS Systems',
        title: 'Point of Sale Systems',
        desc: 'State-of-the-art PoS systems that help you focus on growth — modern terminals with integrated payment processing and real-time reporting.',
      },
      {
        tag: 'Telecom Services',
        title: 'Windstream Telecommunication',
        desc: 'Add lines easily as your business grows. Crystal-clear call quality, spam screening, unlimited local & long-distance — affordable and simple.',
      },
      {
        tag: 'Digital Wallets',
        title: 'eCommerce & Digital Wallet Solutions',
        desc: 'Merchant eCommerce solutions designed to simplify digital card acceptance and drive profitable online growth for your business.',
      },
    ];

    const interval = 4500;
    let current = 0;
    let timer;
    let touchX = 0;

    const dots = document.querySelectorAll('.s-dot');
    const counter = document.getElementById('slideNum');
    const progress = document.getElementById('sliderProgress');
    const prev = document.getElementById('arrowPrev');
    const next = document.getElementById('arrowNext');
    const panel = document.getElementById('slidePanel');
    const tagEl = document.getElementById('slideTag');
    const titleEl = document.getElementById('slideTitle');
    const descEl = document.getElementById('slideDesc');

    const updateText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    const updatePanel = (idx) => {
      if (panel) panel.style.opacity = '0';
      window.setTimeout(() => {
        if (tagEl) tagEl.textContent = slides[idx].tag;
        if (titleEl) titleEl.textContent = slides[idx].title;
        if (descEl) descEl.textContent = slides[idx].desc;
        updateText('heroPanelTag', slides[idx].tag);
        updateText('heroPanelTitle', slides[idx].title);
        updateText('heroPanelDesc', slides[idx].desc);
        if (panel) panel.style.opacity = '1';
      }, 300);
    };

    const startProgress = () => {
      if (!progress) return;
      progress.style.transition = 'none';
      progress.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          progress.style.transition = `width ${interval}ms linear`;
          progress.style.width = '100%';
        });
      });
    };

    const goTo = (idx, restart = true) => {
      current = (idx + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 25}%)`;
      dots.forEach((dot, index) => dot.classList.toggle('active', index === current));
      if (counter) counter.textContent = current + 1;
      updatePanel(current);
      if (restart) {
        clearInterval(timer);
        startProgress();
        timer = setInterval(() => goTo(current + 1, false), interval);
      }
    };

    const onPrev = () => goTo(current - 1);
    const onNext = () => goTo(current + 1);
    const onKey = (event) => {
      if (event.key === 'ArrowLeft') goTo(current - 1);
      if (event.key === 'ArrowRight') goTo(current + 1);
    };
    const onTouchStart = (event) => {
      touchX = event.touches[0].clientX;
    };
    const onTouchEnd = (event) => {
      const diff = touchX - event.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    };

    prev?.addEventListener('click', onPrev);
    next?.addEventListener('click', onNext);
    const dotHandlers = Array.from(dots, (_, index) => () => goTo(index));
    dots.forEach((dot, index) => dot.addEventListener('click', dotHandlers[index]));
    document.addEventListener('keydown', onKey);
    track.addEventListener('touchstart', onTouchStart, { passive: true });
    track.addEventListener('touchend', onTouchEnd, { passive: true });

    startProgress();
    timer = setInterval(() => goTo(current + 1, false), interval);

    return () => {
      clearInterval(timer);
      prev?.removeEventListener('click', onPrev);
      next?.removeEventListener('click', onNext);
      dots.forEach((dot, index) => dot.removeEventListener('click', dotHandlers[index]));
      document.removeEventListener('keydown', onKey);
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('touchend', onTouchEnd);
    };
  }, [path]);
}

export function useContactForm(path) {
  useEffect(() => {
    window.handleSubmit = () => {
      const name = document.getElementById('fname');
      const email = document.getElementById('femail');
      const message = document.getElementById('fmessage');
      const required = [name, email, message].filter(Boolean);

      if (required.some((el) => !el.value.trim())) {
        required.forEach((el) => {
          if (!el.value.trim()) {
            el.style.borderColor = '#e53e3e';
            el.addEventListener('input', () => (el.style.borderColor = ''), { once: true });
          }
        });
        return;
      }

      document.getElementById('successMsg')?.classList.add('show');
      ['fname', 'femail', 'fphone', 'fmessage'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      const service = document.getElementById('fservice');
      if (service) service.selectedIndex = 0;
      window.setTimeout(() => document.getElementById('successMsg')?.classList.remove('show'), 6000);
    };

    return () => {
      delete window.handleSubmit;
    };
  }, [path]);
}

export function useQuoteForm(path) {
  useEffect(() => {
    let currentStep = 1;
    const totalSteps = 3;

    window.setStep = (step) => {
      for (let i = 1; i <= totalSteps; i += 1) {
        document.getElementById(`step${i}`)?.classList.remove('active');
        const progressItem = document.getElementById(`sp${i}`);
        progressItem?.classList.remove('active', 'done');
        if (i < step) progressItem?.classList.add('done');
        if (i === step) progressItem?.classList.add('active');
      }
      document.getElementById(`step${step}`)?.classList.add('active');
      currentStep = step;
    };

    window.nextStep = (from) => {
      if (from === 1) {
        const required = ['q_name', 'q_email'].map((id) => document.getElementById(id)).filter(Boolean);
        if (required.some((el) => !el.value.trim())) {
          required.forEach((el) => {
            if (!el.value.trim()) {
              el.style.borderColor = '#e53e3e';
              el.addEventListener('input', () => (el.style.borderColor = ''), { once: true });
            }
          });
          return;
        }
      }
      if (from < totalSteps) window.setStep(from + 1);
    };

    window.prevStep = (from) => {
      if (from > 1) window.setStep(from - 1);
    };

    window.toggleService = (el) => {
      el.classList.toggle('selected');
    };

    window.submitForm = () => {
      const message = document.getElementById('q_message');
      if (!message?.value.trim()) {
        message.style.borderColor = '#e53e3e';
        message.addEventListener('input', () => (message.style.borderColor = ''), { once: true });
        return;
      }

      const stepProgress = document.getElementById('stepProgress');
      if (stepProgress) stepProgress.style.display = 'none';
      for (let i = 1; i <= totalSteps; i += 1) {
        document.getElementById(`step${i}`)?.classList.remove('active');
      }
      document.getElementById('successScreen')?.classList.add('show');
    };

    if (document.getElementById(`step${currentStep}`)) window.setStep(currentStep);

    return () => {
      delete window.setStep;
      delete window.nextStep;
      delete window.prevStep;
      delete window.toggleService;
      delete window.submitForm;
    };
  }, [path]);
}
