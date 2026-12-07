document.addEventListener("DOMContentLoaded", function() {

    const musicBtn = document.getElementById("musicBtn");
    const myMusic = document.getElementById("myMusic");

    if (!musicBtn || !myMusic) {
        console.log("Tombol atau audio tidak ditemukan!");
        return;
    }

    musicBtn.addEventListener("click", async function() {

        if (myMusic.paused) {
            try {
                await myMusic.play();
                console.log("Musik berhasil diputar!");
            } catch (error) {
                console.log("Gagal memutar musik:", error);
            }
        } else {
            myMusic.pause();
        }

    });

    myMusic.addEventListener("play", function() {
        musicBtn.innerHTML = `
            <svg viewBox="0 0 24 24">
                <path d="M8 5V19M16 5V19"/>
            </svg>
        `;
    });

    myMusic.addEventListener("pause", function() {
        musicBtn.innerHTML = `
            <svg viewBox="0 0 24 24">
                <path d="M7 4.5V19.5L19 12L7 4.5Z"/>
            </svg>
        `;
    });

});