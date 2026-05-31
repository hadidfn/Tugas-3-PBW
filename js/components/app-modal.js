Vue.component('app-modal', {
    template: '#tpl-modal',
    data() {
        return {
            isOpen: false,
            deleteKode: ''
        };
    },
    methods: {
        open(kode) {
            this.deleteKode = kode;
            this.isOpen = true;
        },
        close() {
            this.isOpen = false;
        },
        confirm() {
            this.$emit('confirm', this.deleteKode);
            this.close();
        }
    }
});