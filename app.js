// チャプターをタップするとその位置から再生。再生中のチャプターをハイライト。
(function () {
  const audio = document.querySelector("audio");
  if (audio) {
    const btns = [...document.querySelectorAll("[data-t]")];
    const now = document.querySelector(".now");
    const toSec = (s) => s.split(":").reduce((a, v) => a * 60 + Number(v), 0);
    btns.forEach((b) => {
      b.addEventListener("click", () => {
        audio.currentTime = toSec(b.dataset.t);
        audio.play();
      });
    });
    audio.addEventListener("timeupdate", () => {
      let cur = null;
      for (const b of btns) if (toSec(b.dataset.t) <= audio.currentTime + 0.5) cur = b;
      btns.forEach((b) => b.classList.toggle("playing", b === cur));
      if (now && cur) now.textContent = "♪ " + cur.querySelector(".l").textContent;
    });
    // 聞く速さ：選んだ速さは他のページでも引き継ぐ
    const sb = [...document.querySelectorAll(".speed button")];
    const setRate = (r) => {
      audio.playbackRate = r; audio.defaultPlaybackRate = r;
      sb.forEach((x) => x.classList.toggle("on", Number(x.dataset.rate) === r));
      try { localStorage.setItem("rate", String(r)); } catch (e) {}
    };
    let saved = 1;
    try { saved = Number(localStorage.getItem("rate")) || 1; } catch (e) {}
    setRate(saved);
    audio.addEventListener("loadedmetadata", () => { audio.playbackRate = audio.defaultPlaybackRate; });
    sb.forEach((b) => b.addEventListener("click", () => setRate(Number(b.dataset.rate))));
  }
  // 画像の拡大表示
  const lb = document.querySelector(".lightbox");
  if (lb) {
    document.querySelectorAll("[data-zoom]").forEach((el) =>
      el.addEventListener("click", () => { lb.querySelector("img").src = el.dataset.zoom; lb.classList.add("open"); })
    );
    lb.addEventListener("click", () => lb.classList.remove("open"));
  }
})();
