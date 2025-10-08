/**
 * subHeader | 진행단계(Progress) 표시 함수
 */
const subHeader = document.querySelector("#subHeader");

if (subHeader && subHeader.hasAttribute("nowPage")) {
  nowProgressSetting();
}

function nowProgressSetting(){
    const subHeader = document.querySelector('#subHeader');
    const total = Number(subHeader.getAttribute('totalPage'));
    const now = Number(subHeader.getAttribute('nowPage'));

    const percent = (now / total) * 100;
    subHeader.style.setProperty('--progress', percent + '%');
}
