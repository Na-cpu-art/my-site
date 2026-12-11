const frame = document.getElementById("myFrame");

const pages = {
    page1: "./page1.html",
    page2: "./page2.html",
    page3: "./page3.html",
    page4: "./page4.html"
};

Object.keys(pages).forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
        btn.addEventListener("click", function (event) {
            event.preventDefault();
            frame.src = pages[id];
        });
    }
});

const moreBtn = document.querySelector("#btnmore1");
const moreinfo = document.querySelector("#moreinfo1");
if (moreBtn && moreinfo) {
  moreBtn.addEventListener("click", function () {
      moreinfo.classList.toggle("hidden");
      moreBtn.classList.toggle("active");

      if (moreBtn.textContent.trim() === "Read more") {
        moreBtn.textContent = "Show less";
      } else {
        moreBtn.textContent = "Read more";
      }
  });
}
const moreBtn2 = document.querySelector("#btnmore2");
const moreinfo2 = document.querySelector("#moreinfo2");
if (moreBtn2 && moreinfo2) {
  moreBtn2.addEventListener("click", function () {
      moreinfo2.classList.toggle("hidden");
      moreBtn2.classList.toggle("active");

      if (moreBtn2.textContent.trim() === "Read more") {
        moreBtn2.textContent = "Show less";
      } else {
        moreBtn2.textContent = "Read more";
      }
  });
}
const moreBtn3 = document.querySelector("#btnmore3");
const moreinfo3 = document.querySelector("#moreinfo3");
if (moreBtn3 && moreinfo3) {
  moreBtn3.addEventListener("click", function () {
      moreinfo3.classList.toggle("hidden");
      moreBtn3.classList.toggle("active");

      if (moreBtn3.textContent.trim() === "Read more") {
        moreBtn3.textContent = "Show less";
      } else {
        moreBtn3.textContent = "Read more";
      }
  });
}

const first = document.querySelector("#first");
const secound = document.querySelector("#secound");
const firstp = document.querySelector("#firstp");
const secoundp = document.querySelector("#secoundp");
const shuffle = document.querySelector("#shuffle");
const Rarity = document.querySelector(".rarity");
const minichar = document.querySelector("#minichar");
const stateClasses = ["legendary", "epic", "rare", "uncommon", "common"];
const genre = document.querySelector("#genre-name");

function randomreal() {
  return Math.floor(Math.random() * 100) + 1;
}

if (shuffle && first && secound && firstp && secoundp) {
  shuffle.addEventListener("click", function () {
    const x = randomreal();

    if (x >= 85) {
       firstp.textContent = "Xasthur";
      secoundp.textContent = "Sukkubys";
      first.src = "pic/dsbm1.jpeg";
      secound.src = "pic/dsbm2.jpeg";
      minichar.src = "pic/dsbm.png";
      genre.textContent = "DSBM(black metal)"


      Rarity.classList.remove(...stateClasses);
      Rarity.classList.add("legendary");
      Rarity.textContent = "legendary";
    } else if (x >= 64) {
      firstp.textContent = "Slowdive";
      secoundp.textContent = "The Smith";
      first.src = "pic/shoegaze1.jpeg";
      secound.src = "pic/shoegaze2.jpeg";
      minichar.src = "pic/shoegaze.png";
      genre.textContent = "indie/shoegaze"

      Rarity.classList.remove(...stateClasses);
      Rarity.classList.add("rare");
      Rarity.textContent = "rare";

    } else if (x >= 48) {
      firstp.textContent = "Radio head";
      secoundp.textContent = "Arctic monkey";
      first.src = "pic/alt1.jpeg";
      secound.src = "pic/alt2.jpeg";
      minichar.src = "pic/alt.png";
      genre.textContent = "alt-rock"

      Rarity.classList.remove(...stateClasses);
      Rarity.classList.add("common");
      Rarity.textContent = "common";
    } else if (x >= 38) {
    firstp.textContent = "Linkin park";
    secoundp.textContent = "Slipknot";
    first.src = "pic/numetal1.jpeg";
    secound.src = "pic/numetal2.jpeg";
    minichar.src = "pic/numetal.png";
    genre.textContent = "Nu-metal"

    Rarity.classList.remove(...stateClasses);
    Rarity.classList.add("uncommon");
      Rarity.textContent = "uncommon";
    } else if (x >= 20) {
    firstp.textContent = "Skinnypuppy";
    secoundp.textContent = "Gravity kills";
    first.src = "pic/TDP.jpg";
    secound.src = "pic/gravity kills.jpg";
    minichar.src = "pic/industrial.png";
    genre.textContent = "industrial"
    Rarity.classList.remove(...stateClasses);
    Rarity.classList.add("epic");
    Rarity.textContent = "epic";
    } else {
      firstp.textContent = "melanie martinz";
      secoundp.textContent = "lana delray";
      first.src = "pic/pop1.jpeg";
      secound.src = "pic/pop2.jpeg";
      minichar.src = "pic/pop.png";
      genre.textContent = "alt-pop"

      Rarity.classList.remove(...stateClasses);
      Rarity.classList.add("common");
      Rarity.textContent = "common";
    }
  });
}
