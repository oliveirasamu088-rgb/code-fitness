function showSidebar(){
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex';
}
function hiderSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeSidebar();
    }
});
function showCompanyInfo() {
    alert(`🏢 Nossa Empresa\n📞 (11) 9999-9999\n📧 contato@empresa.com\n📍 Rua Exemplo, 123`);
}