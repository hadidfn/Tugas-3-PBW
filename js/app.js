Vue.filter('currency', function (value) {
    if (isNaN(value)) return value;
    return 'Rp ' + Number(value).toLocaleString('id-ID');
});

Vue.filter('satuan', function (value) {
    return value + ' buah';
});

Vue.filter('tanggal', function (value) {
    if (!value) return '';
    const d = new Date(value);
    const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
});

new Vue({
    el: '#app',
    data: {
        tab: 'stok',
        state: {
            upbjjList: [],
            kategoriList: [],
            pengirimanList: [],
            paket: [],
            stok: [],
            tracking: []
        }
    },
    created() {
        api.fetchData().then(data => {
            if(data) {
                this.state = data;
            }
        });
    },
    methods: {
        confirmDelete(kode) {
            this.$refs.modal.open(kode);
        },
        executeDelete(kode) {
            const index = this.state.stok.findIndex(item => item.kode === kode);
            if (index !== -1) {
                this.state.stok.splice(index, 1);
            }
        },
        saveNewDO(newDoData) {
            this.state.tracking.push(newDoData);
        }
    }
});