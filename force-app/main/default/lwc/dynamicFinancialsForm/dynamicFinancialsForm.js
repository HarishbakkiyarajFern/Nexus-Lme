import { LightningElement, track, api } from 'lwc';

export default class DynamicFinancialsForm extends LightningElement {

    // ===== INPUT FROM FLOW =====
        // Usually Application Id
    @api accountId;    // From Flow (Get Records)
    @api applicationId;   // Optional explicit Application Id

    // ===== OUTPUT TO FLOW =====
    @api incomeList = [];
    @api assetList = [];
    @api liabilityList = [];

    // ===== DATA =====
    @track incomes = [];
    @track assets = [];
    @track liabilities = [];

    // ===== OPTIONS =====
    assetTypeOptions = [
        { label: 'Real Estate', value: 'Real Estate' },
        { label: 'Savings', value: 'Savings' },
        { label: 'Investments', value: 'Investments' },
        { label: 'Vehicle', value: 'Vehicle' }
       
    ];

    liabilityTypeOptions = [
        { label: 'Mortgage', value: 'Mortgage' },
        { label: 'Auto Loan', value: 'Auto Loan' },
        { label: 'Credit Card', value: 'Credit Card' },
        {label: 'Personal Loan', value: 'Personal Loan'}
    ];

    // ===== INIT =====
    connectedCallback() {
        this.addIncome();
        this.addAsset();
        this.addLiability();
    }

    generateId() {
        return Date.now() + Math.random();
    }

    // ================= INCOME =================
    addIncome() {
        this.incomes = [...this.incomes, { id: this.generateId(), source: '', amount: null }];
    }

    removeIncome(event) {
        const index = event.target.dataset.index;
        this.incomes.splice(index, 1);
        this.incomes = [...this.incomes];
    }

    handleIncomeChange(event) {
        const index = event.target.dataset.index;
        const field = event.target.name;
        let value = event.target.value;

        if (field === 'amount') {
            value = value ? parseFloat(value) : null;
        }

        this.incomes[index][field] = value;
    }

    // ================= ASSETS =================
    addAsset() {
        this.assets = [...this.assets, { id: this.generateId(), type: '', value: null, description: '' }];
    }

    removeAsset(event) {
        const index = event.target.dataset.index;
        this.assets.splice(index, 1);
        this.assets = [...this.assets];
    }

    handleAssetChange(event) {
        const index = event.target.dataset.index;
        const field = event.target.name;
        let value = event.target.value;

        if (field === 'value') {
            value = value ? parseFloat(value) : null;
        }

        this.assets[index][field] = value;
    }

    // ================= LIABILITIES =================
    addLiability() {
        this.liabilities = [...this.liabilities, { id: this.generateId(), type: '', amount: null, payment: null }];
    }

    removeLiability(event) {
        const index = event.target.dataset.index;
        this.liabilities.splice(index, 1);
        this.liabilities = [...this.liabilities];
    }

    handleLiabilityChange(event) {
        const index = event.target.dataset.index;
        const field = event.target.name;
        let value = event.target.value;

        if (field === 'amount' || field === 'payment') {
            value = value ? parseFloat(value) : null;
        }

        this.liabilities[index][field] = value;
    }

    // ================= FINAL ID RESOLUTION =================
    get applicationIdFinal() {
        return this.applicationId || null;
    }

    get accountIdFinal() {
        return this.accountId || null;
    }

    // ================= FLOW OUTPUT =================
    @api
    validate() {

        // 🔍 DEBUG
        console.log('accountId:', this.accountId);
        console.log('applicationId:', this.applicationId);
        console.log('Final Application Id:', this.applicationIdFinal);
        console.log('Final Account Id:', this.accountIdFinal);

        // ===== MAP DATA =====
        this.incomeList = this.incomes.map(item => ({
           Income_Source__c: item.source,
            Monthly_Amount__c: item.amount,
            Account__c: this.accountIdFinal,
            Application__c: this.applicationIdFinal
        }));

        this.assetList = this.assets.map(item => ({
            Asset_Type__c: item.type,
            Estimated_Value__c: item.value,
            Description__c: item.description,
            Account__c: this.accountIdFinal,
            Application__c: this.applicationIdFinal
        }));

        this.liabilityList = this.liabilities.map(item => ({
            Liability_Type__c: item.type, 
            Amount_Owed__c: item.amount,
            Monthly_Payment__c: item.payment,
            Account__c: this.accountIdFinal,
            Application__c: this.applicationIdFinal
        }));

        return { isValid: true };
    }
}