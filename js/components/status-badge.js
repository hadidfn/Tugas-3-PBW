Vue.component('status-badge', {
    template: '#tpl-badge',
    props: ['qty', 'safety', 'catatan'],
    computed: {
        statusClass() {
            if (this.qty == 0) return 'text-red';
            if (this.qty < this.safety) return 'text-orange';
            return 'text-green';
        }
    }
});