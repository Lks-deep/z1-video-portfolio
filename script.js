const copyButton = document.querySelector('#copy-id');
const toast = document.querySelector('#toast');

copyButton.addEventListener('click', async () => {
  const id = '94278545375';
  try {
    await navigator.clipboard.writeText(id);
  } catch {
    const input = document.createElement('textarea');
    input.value = id;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.append(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  copyButton.textContent = '已复制';
  toast.classList.add('show');
  window.setTimeout(() => { copyButton.textContent = '复制'; toast.classList.remove('show'); }, 1800);
});

document.querySelectorAll('video').forEach((video) => {
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach((other) => { if (other !== video) other.pause(); });
  });
});
