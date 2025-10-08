/**
 * tab | tab 컨트롤 함수
 * @param {*} _tablist 
 */
function fnTabControl(_tablist, _tabPanel, _cntClass){
    let tablist = typeof _tablist === "string"
                    ? document.querySelector(_tablist) : _tablist;// 탭버튼 감싸는 영역
    let tabPanel = typeof _tabPanel === "string"
                    ? document.querySelector(_tabPanel) : _tabPanel;// 탭이 제어하는 패널 영역
    let tabs = tablist.querySelectorAll('[role="tab"]');
    let panels = document.querySelectorAll('[role="tabpanel"]');
    let cntClass = _cntClass;// 컨트롤 class(ex. on | active ..)
    let targetBtn = event.target;

    tabs.forEach(tab => { tab.classList.remove(cntClass); });
    panels.forEach(panel => { panel.classList.remove(cntClass); });

    targetBtn.classList.add(cntClass);
    console.log(tabPanel);
    tabPanel.classList.add(cntClass);
}