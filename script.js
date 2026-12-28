// COMPONENTS
import "./components/navbar/navbar.js";
import "./components/cards/schedule/schedule-card.js";

// Initialize Hero Background Video
const initHeroVideo = () => {

    const video = document.querySelector("#hero-video");
    const videoSrc = "https://vz-93622241-402.b-cdn.net/384ac4f4-4ef4-462b-9c00-b1998a65c1ff/playlist.m3u8";

    if (window.Hls && window.Hls.isSupported()) {

        const hls = new window.Hls();

        hls.loadSource(videoSrc);

        hls.attachMedia(video);
    
    }

};
initHeroVideo();

