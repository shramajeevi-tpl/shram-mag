// import june_2023 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2023-06.pdf";
// import july_2023 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2023-07.pdf";
// import august_2023 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2023-08.pdf";
// import september_2023 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2023-09.pdf";
// import october_2023 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2023-10.pdf";
// import november_2023 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2023-11.pdf";
// import december_2023 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2023-12.pdf";
// import january_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-01.pdf";
// import february_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-02.pdf";
// import march_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-03.pdf";
// import april_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-04.pdf";
// import may_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-05.pdf";
// import june_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-06.pdf";
// import july_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-07.pdf";
// import august_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-08.pdf";
// import september_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-09.pdf";
// import october_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-10.pdf";
// import november_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-11.pdf";
// import december_2024 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2024-12.pdf";
// import january_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-01.pdf";
// import february_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-02.pdf";
// import march_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-03.pdf";
// import april_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-04.pdf";
// import may_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-05.pdf";
// import june_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-06.pdf";
// import july_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-07.pdf";
// import august_2025 from "https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - 2025-08.pdf";


export const editionsList = (() => {
    const editions = [];
    const start = new Date(2023, 5); 
    const end = new Date(2025, 7);  

    for (let d = new Date(start); d <= end; d.setMonth(d.getMonth() + 1)) {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const edition = `${year}-${month}`;
        const filePath = `https://shramajeevidata.blob.core.windows.net/shram-mags/ಶ್ರಮಜೀವಿ ಕೃಷಿ - ${edition}.pdf`;
        editions.push({ edition, filePath });
    }
    return editions;
})();
