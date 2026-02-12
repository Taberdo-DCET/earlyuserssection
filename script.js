document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("marqueeTrack");
    
    // We clone the content to ensure the loop is seamless.
    // The CSS animation moves to -50% (the width of the original content).
    // Once it hits -50%, it snaps back to 0 instantaneously.
    
    if (track) {
        const content = track.innerHTML;
        track.innerHTML = content + content; // Duplicate content exactly once
    }
});