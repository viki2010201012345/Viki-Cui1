function toggleThought() {
  const popup = document.getElementById('popupText');
  popup.style.display = (popup.style.display === 'block') ? 'none' : 'block';
}

function playVideo() {
  const video = document.getElementById('syntraVideo');
  if (!video) return;
  video.classList.add('active');
  if (video.paused) {
    video.currentTime = 0;
    video.play();
  }
}

function showDialogue(character) {
  const box = document.getElementById('dialogueBox');
  const spoken = document.getElementById('spokenText');
  const thought = document.getElementById('innerThought');
  if (!box || !spoken || !thought) return;

  box.style.display = 'flex';
  thought.classList.add('hidden');
  thought.innerText = '';

  let delay = 1500;

  if (character === 'boss') {
    spoken.innerText = 'Redo the proposal! Your work is getting sloppier and sloppier!';
    thought.innerText = 'His expression was scary, his voice loud... but why couldn’t I feel his anger?';
  } else if (character === 'friend') {
    spoken.innerText = 'Congrats on passing the accounting exam! A promotion is just around the corner!';
    thought.innerText = 'She truly meant it. I could feel her warmth';
  } else if (character === 'boyfriend') {
    spoken.innerText = "I'm sorry for what I did last week. I know it’s late to apologize, but I regret hurting you. Can we try again?";
    thought.innerText = 'He was so sincere. I could feel how nervous he was.';
    delay = 1500;
  }

  setTimeout(() => {
    thought.classList.remove('hidden');
  }, delay);
}

function closeDialogue() {
  const box = document.getElementById('dialogueBox');
  if (box) box.style.display = 'none';
}

document.querySelectorAll('#page5 .card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('show-eva');
  });
});
function updateSlider(id, valueId) {
  const slider = document.getElementById(id);
  const valueLabel = document.getElementById(valueId);
  slider.addEventListener('input', () => {
    valueLabel.textContent = slider.value + '%';
    
    if (id === 'trust') document.body.style.backgroundColor = `rgba(255,200,200,${slider.value/100})`;
  });
}

updateSlider('trust', 'trustValue');
updateSlider('warmth', 'warmthValue');
updateSlider('authority', 'authorityValue');
updateSlider('harmony', 'harmonyValue');

function goNext(){
  window.location.href = "#page7";
}
['trust','warmth','authority','harmony'].forEach(id=>{
  const input = document.getElementById(id);
  const out = document.getElementById(id + 'Value');
  if (input && out){
    input.addEventListener('input', e => {
      out.textContent = e.target.value + '%';
    });
  }
});
document.getElementById("turnOffBtn").addEventListener("click", function() {
  const blackScreen = document.getElementById("blackScreen");
  const finalText = document.getElementById("finalText");

  blackScreen.style.opacity = "1";
  blackScreen.style.pointerEvents = "auto";

  setTimeout(() => {
    finalText.style.display = "block";
  }, 3000);
});
document.addEventListener("DOMContentLoaded", function() {
  const bgm = document.getElementById("bgm");
  const page9 = document.getElementById("page9");

  window.addEventListener("scroll", function() {
    const rect = page9.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
      if (bgm.paused) {
        bgm.play();
      }
    }
  });
});
