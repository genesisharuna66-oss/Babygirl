// Valentine "Yes grows until it bursts" - personalized for Eniola
(() => {
  const yes = document.getElementById('yes');
  const no = document.getElementById('no');
  const burstArea = document.getElementById('burst-area');
  const message = document.getElementById('message');
  const card = document.getElementById('card');

  let scale = 1;
  const increment = 0.18;       // how much the yes grows per click
  const burstThreshold = 3.0;   // scale at which it bursts
  let hasBurst = false;

  const emojiPool = ['🎉','💖','🥳','😍','💐','🌟','🍬','💝','🩷','✨'];
  const confettiColors = ['#FF6B9A','#FFD166','#06D6A0','#4D96FF','#FF87B6','#F94144'];

  // Grow the Yes button
  yes.addEventListener('click', (e) => {
    if (hasBurst) return;
    scale = +(scale + increment).toFixed(3);
    yes.style.transform = `scale(${scale})`;
    yes.classList.add('pop');
    setTimeout(()=> yes.classList.remove('pop'), 420);

    if (scale >= burstThreshold) {
      triggerBurst(e);
    } else {
      message.textContent = `You made it bigger! Keep going... (${Math.round(scale * 100)}%)`;
    }
  });

  // No button dodges the pointer
  no.addEventListener('mouseenter', () => {
    // move to a random position inside card
    const pad = 18;
    const rect = card.getBoundingClientRect();
    const btnRect = no.getBoundingClientRect();
    const x = Math.random() * (rect.width - btnRect.width - pad*2) + pad;
    const y = Math.random() * (rect.height - btnRect.height - pad*2) + pad + 10;
    no.style.position = 'absolute';
    no.style.left = `${x}px`;
    no.style.top = `${y}px`;
  });

  // If someone actually clicks No, respond playfully but firmly
  no.addEventListener('click', () => {
    // playful "scary" response with emojis
    message.innerHTML = "<strong>No is not an option! 😈👻💀🕷️</strong";

    // shake the card for a quick playful effect
    card.animate([
      { transform: 'translateX(0)' },
      { transform: 'translateX(-10px)' },
      { transform: 'translateX(10px)' },
      { transform: 'translateX(0)' }
    ], { duration: 500, iterations: 1, easing: 'cubic-bezier(.36,.07,.19,.97)' });

    // subtle pulse on the message
    message.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.08)' },
      { transform: 'scale(1)' }
    ], { duration: 500, easing: 'ease-out' });
  });

  function triggerBurst(clickEvent) {
    hasBurst = true;
    message.textContent = "Bursting... 💥";
    // hide the yes button gently
    yes.style.transition = 'transform 600ms ease, opacity 500ms';
    yes.style.transform = `scale(${scale * 1.06})`;
    yes.style.opacity = '0.02';

    // center origin for burst (use yes button center)
    const yesRect = yes.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const originX = yesRect.left + yesRect.width / 2 - cardRect.left;
    const originY = yesRect.top + yesRect.height / 2 - cardRect.top;

    // create mixed confetti and emoji pieces
    const pieces = 48;
    for (let i = 0; i < pieces; i++) {
      const isEmoji = Math.random() > 0.46;
      if (isEmoji) {
        createEmoji(originX, originY);
      } else {
        createConfetti(originX, originY);
      }
    }

    // final message after a short delay
    setTimeout(() => {
      message.innerHTML = `<strong>Eniola said YES! 💘 Happy Valentine's Day, my babygirl!</strong>`;
      showBigHeart();
    }, 900);

    // optional gentle reset after several seconds (so she can replay)
    setTimeout(resetScene, 8000);
  }

  function rand(min, max){ return Math.random() * (max - min) + min; }

  function createEmoji(x, y) {
    const span = document.createElement('span');
    span.className = 'emoji';
    span.textContent = emojiPool[Math.floor(Math.random() * emojiPool.length)];
    burstArea.appendChild(span);
    // random trajectory
    const angle = rand(-Math.PI, Math.PI);
    const speed = rand(70, 360);
    const tx = Math.cos(angle) * speed;
    const ty = Math.sin(angle) * speed - rand(20,120); // biased up
    const rot = `${Math.floor(rand(-720,720))}deg`;
    const duration = rand(1200, 2200);

    // position near origin
    span.style.left = `${x}px`;
    span.style.top = `${y}px`;
    span.style.opacity = '1';
    span.style.fontSize = `${rand(18,34)}px`;
    span.style.transform = `translate(0px,0px) rotate(0deg)`;
    span.style.transition = `transform ${duration}ms cubic-bezier(.15,.8,.25,1), opacity ${duration}ms linear`;

    // force layout and then move
    requestAnimationFrame(() => {
      span.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot})`;
      span.style.opacity = '0';
    });

    // remove after animation
    setTimeout(()=> span.remove(), duration + 60);
  }

  function createConfetti(x, y) {
    const d = document.createElement('div');
    d.className = 'confetti';
    burstArea.appendChild(d);
    d.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    const angle = rand(-Math.PI, Math.PI);
    const speed = rand(120, 500);
    const tx = Math.cos(angle) * speed;
    const ty = Math.sin(angle) * speed - rand(50,200);
    const rot = `${Math.floor(rand(-1080,1080))}deg`;
    const duration = rand(1200, 2200);
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    d.style.opacity = '1';
    d.style.transform = `translate(0px,0px) rotate(0deg)`;
    d.style.transition = `transform ${duration}ms cubic-bezier(.15,.8,.25,1), opacity ${duration}ms linear`;

    requestAnimationFrame(() => {
      d.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot})`;
      d.style.opacity = '0';
    });

    setTimeout(()=> d.remove(), duration + 60);
  }

  function showBigHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'absolute';
    heart.style.left = '50%';
    heart.style.top = '36%';
    heart.style.transform = 'translate(-50%,-50%) scale(0)';
    heart.style.fontSize = '96px';
    heart.style.pointerEvents = 'none';
    burstArea.appendChild(heart);
    heart.animate([
      { transform: 'translate(-50%,-50%) scale(0)', opacity: 0 },
      { transform: 'translate(-50%,-50%) scale(1.12)', opacity: 1, offset: 0.7 },
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }
    ], { duration: 900, easing:'cubic-bezier(.2,.9,.2,1)'});
    setTimeout(()=> heart.remove(), 4000);
  }

  function resetScene(){
    // small reset to allow replay
    burstArea.innerHTML = '';
    hasBurst = false;
    scale = 1;
    yes.style.transform = 'scale(1)';
    yes.style.opacity = '1';
    yes.style.transition = '';
    message.textContent = "Want to try again? Click Yes!";
    // reset No button to original position
    no.style.position = '';
    no.style.left = '';
    no.style.top = '';
  }

})();