window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    document.body.classList.add("loaded");
    setTimeout(() => { loader.style.opacity = "0"; }, 1000);
    setTimeout(() => { loader.style.display = "none"; }, 1800);
});

const modal = document.getElementById('qrisModal');
function openQRIS(){ modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeQRIS(){ modal.classList.remove('open'); document.body.style.overflow = ''; }

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

function copyText(id, btnElement) {
    const textToCopy = document.getElementById(id).innerText.trim();
    const defaultIcon = btnElement.querySelector('.copy-default-icon');
    const doneIcon = btnElement.querySelector('.copy-done-icon');
    const btnTextSpan = btnElement.querySelector('span');

    const tempInput = document.createElement('input');
    tempInput.value = textToCopy;
    tempInput.style.position = 'absolute';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999);
    
    try {
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        
        defaultIcon.style.display = 'none';
        doneIcon.style.display = 'block';
        btnTextSpan.textContent = 'Tersalin';
        btnElement.style.background = 'rgba(34, 197, 94, 0.3)';
        
        showToast(); 
        
        setTimeout(() => {
            defaultIcon.style.display = 'block';
            doneIcon.style.display = 'none';
            btnTextSpan.textContent = 'Salin';
            btnElement.style.background = '';
        }, 2000);
        
    } catch(err) {
        document.body.removeChild(tempInput);
        alert('Gagal copy. Tap lama nomornya: ' + textToCopy);
    }
}

function downloadQRIS() {
    const img = document.getElementById('qrisImg');
    const link = document.createElement('a');
    link.href = img.src;
    link.download = 'QRIS-Vinzz.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
