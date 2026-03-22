
document.addEventListener('DOMContentLoaded', () => {
    const printBtn = document.querySelector('.print-pdf-btn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            const url = this.getAttribute('data-url');
            
            if (!url) {
                console.error("Błąd: Brak adresu URL do pliku PDF.");
                return;
            }

            const iframe = document.createElement('iframe');
            
          
            iframe.style.position = 'fixed';
            iframe.style.right = '0';
            iframe.style.bottom = '0';
            iframe.style.width = '0';
            iframe.style.height = '0';
            iframe.style.border = 'none';
            
          
            iframe.src = url; 

            document.body.appendChild(iframe);

            iframe.onload = () => {
                iframe.contentWindow.focus();
                iframe.contentWindow.print();

                setTimeout(() => {
                    document.body.removeChild(iframe);
                }, 1000);
            };
        });
    }
});