Vue.component('ba-stock-table', {
    template: '#tpl-stock',
    props: ['stok', 'upbjjList', 'kategoriList'],
    data() {
        return {
            filterUpbjj: '',
            filterKategori: '',
            filterAlert: false,
            sortBy: '',
            editIndex: -1,
            editItem: {},
            newItem: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0 }
        };
    },
    watch: {
        filterUpbjj(newVal) {
            this.filterKategori = ''; 
        }
    },
    computed: {
        filteredAndSortedStock() {
            let result = this.stok;

            if (this.filterUpbjj) result = result.filter(s => s.upbjj === this.filterUpbjj);
            if (this.filterKategori) result = result.filter(s => s.kategori === this.filterKategori);
            if (this.filterAlert) result = result.filter(s => s.qty < s.safety || s.qty == 0);

            if (this.sortBy === 'judul') {
                result = result.slice().sort((a, b) => a.judul.localeCompare(b.judul));
            } else if (this.sortBy === 'stok') {
                result = result.slice().sort((a, b) => a.qty - b.qty);
            } else if (this.sortBy === 'harga') {
                result = result.slice().sort((a, b) => a.harga - b.harga);
            }
            return result;
        }
    },
    methods: {
        resetFilter() {
            this.filterUpbjj = ''; this.filterKategori = ''; this.filterAlert = false; this.sortBy = '';
        },
        startEdit(index, item) {
            this.editIndex = index;
            this.editItem = Object.assign({}, item);
        },
        cancelEdit() {
            this.editIndex = -1;
        },
        saveEdit(index) {
            Object.assign(this.filteredAndSortedStock[index], this.editItem);
            this.editIndex = -1;
        },
        addStock() {
            if (!this.newItem.kode || !this.newItem.judul) return alert("Kode dan Judul wajib diisi");
            this.stok.push(Object.assign({}, this.newItem, { catatanHTML: "<em>Baru</em>" }));
            this.newItem = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0 };
        }
    }
});