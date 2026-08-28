function openHeart() {

    const heart = document.getElementById("heart");
    const message = document.getElementById("message");

    heart.classList.add("open");

    setTimeout(() => {
        message.classList.add("show");
    }, 700);
}