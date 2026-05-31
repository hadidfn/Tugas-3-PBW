const api = {
    fetchData() {
        return fetch('data/dataBahanAjar.json')
            .then(response => {
                if (!response.ok) throw new Error("Gagal load JSON. Pastikan jalan di localhost server.");
                return response.json();
            })
            .catch(error => {
                console.error(error);
                alert("Gagal membaca file JSON. Pastikan Anda membukanya melalui web server (misal: Live Server) untuk menghindari CORS.");
            });
    }
};