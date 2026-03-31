$(document).ready(function() {

    SyntaxHighlighter.defaults['toolbar'] = false;
    SyntaxHighlighter.all();

});

document.addEventListener("DOMContentLoaded", function () {
    // Sayfa tamamen yüklendiğinde
    window.onload = function () {
        const preloader = document.getElementById("preloader");
        const mainContent = document.getElementById("main-content");

        // 2 saniye beklet
        setTimeout(() => {
            // Preloader'ı yavaşça gizle
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.display = "none";

                // Ana içeriği göster
                mainContent.classList.remove("hidden");
                mainContent.classList.add("visible");
            }, 500); // CSS geçiş süresiyle senkronize
        }, 2000); // 2 saniye bekleme süresi
    };
});