Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: ['trackingData'],
    data() {
        return {
            searchQuery: '',
            resultData: {},
            hasSearched: false,
            newProgress: ''
        };
    },
    computed: {
        resultFound() {
            return Object.keys(this.resultData).length > 0;
        }
    },
    methods: {
        searchData() {
            this.resultData = {};
            this.hasSearched = true;
            if(!this.searchQuery) return;
            
            this.trackingData.forEach(item => {
                const docKey = Object.keys(item)[0];
                const docData = item[docKey];
                
                if (docKey === this.searchQuery || docData.nim === this.searchQuery) {
                    this.$set(this.resultData, docKey, docData);
                }
            });
        },
        resetSearch() {
            this.searchQuery = '';
            this.resultData = {};
            this.hasSearched = false;
        },
        addProgress(perjalananArray) {
            if(!this.newProgress) return;
            const now = new Date();
            const timeStr = `${now.getFullYear()}-${('0'+(now.getMonth()+1)).slice(-2)}-${('0'+now.getDate()).slice(-2)} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
            
            perjalananArray.push({
                waktu: timeStr,
                keterangan: this.newProgress
            });
            this.newProgress = '';
        }
    }
});