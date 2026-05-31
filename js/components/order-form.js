Vue.component('order-form', {
    template: '#tpl-order',
    props: ['paket', 'ekspedisi', 'trackingData'],
    data() {
        return {
            form: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: null,
                tanggal: new Date().toISOString().slice(0,10)
            },
            totalHarga: 0
        };
    },
    watch: {
        'form.paket'(newVal) {
            if (newVal) {
                this.totalHarga = newVal.harga;
            } else {
                this.totalHarga = 0;
            }
        }
    },
    computed: {
        generatedDo() {
            const year = new Date().getFullYear();
            const count = (this.trackingData ? this.trackingData.length + 1 : 1).toString().padStart(3, '0');
            return `DO${year}-${count}`;
        }
    },
    methods: {
        submitOrder() {
            if (!this.form.nim || !this.form.nama || !this.form.paket || !this.form.ekspedisi) {
                return alert("Mohon lengkapi data pemesanan!");
            }
            
            const newDo = {
                nim: this.form.nim,
                nama: this.form.nama,
                status: "Proses Packing",
                ekspedisi: this.form.ekspedisi,
                tanggalKirim: this.form.tanggal,
                paket: this.form.paket.kode,
                total: this.totalHarga,
                perjalanan: [
                    { waktu: new Date().toLocaleString(), keterangan: "Pesanan Dibuat" }
                ]
            };
            
            const wrap = {};
            wrap[this.generatedDo] = newDo;
            
            this.$emit('save-do', wrap);
            alert("Berhasil disimpan!");
            this.form.nim = ''; this.form.nama = ''; this.form.paket = null;
        }
    }
});