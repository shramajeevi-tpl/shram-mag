export const editionsList = (() => {
    const editions = [];
    const start = new Date(2023, 5); 
    const end = new Date(2026, 10);  

    for (let d = new Date(start); d <= end; d.setMonth(d.getMonth() + 1)) {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const edition = `${year}-${month}`;
        const filePath = `https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - ${edition}.pdf`;
        editions.push({ edition, filePath });
    }
    return editions;
})();
