const btnSection = document.querySelector(".btn-tab-container");
const tabBtns = document.querySelectorAll(".tab-btn");
const content = document.querySelectorAll(".flex-tab-info");
const btnTabInfo = document.querySelector(".btn-tab-info");
const existVersion = document.querySelectorAll(".exist-version");
const listVersion = document.querySelectorAll(".list-version");
const copyDiv = document.querySelectorAll(".copyDiv");

btnSection.addEventListener("click", (e) => {
  console.log(e.target.dataset.id);
  const id = e.target.dataset.id;
  const element = document.getElementById(id);
  if (element) {
    content.forEach((item) => {
      item.classList.remove("active-section");
    });
    element.classList.add("active-section");

    tabBtns.forEach((tab) => {
      tab.classList.remove("active-tab");
    });
    e.target.classList.add("active-tab");
    // Dynamic Height for some element
    const contentHeight = element.getBoundingClientRect().height;
    btnTabInfo.style.height = `${contentHeight}px`;

    listVersion.forEach((item, index) => {
      if (item[index]) {
        const listVersionHeight = item.getBoundingClientRect().height;
        existVersion[index].style.height = `${listVersionHeight}px`;
      }
    });
  }
});

window.addEventListener("loadeddata", () => {
  content.forEach((item) => {
    const contentHeight = item.getBoundingClientRect().height;
    btnTabInfo.style.height = `${contentHeight}px`;
  });
});

copyDiv.forEach((item) => {
  item.addEventListener("click", () => {
    console.log(item.nextElementSibling);
    const textContent = item.nextElementSibling.textContent;
    navigator.clipboard.writeText(textContent).then(() => {
      item.innerHTML = `<i class="bi bi-clipboard2-check-fill"></i>`;
      setTimeout(() => {
        item.innerHTML = `<i class="bi bi-copy">`;
      }, 1000);
    });
  });
});
