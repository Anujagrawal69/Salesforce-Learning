import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import ACCOUNT_NAME from '@salesforce/schema/Account.Name'
import ACCOUNT_PHONE from '@salesforce/schema/Account.Phone'
import ACCOUNT_INDUSTRY from '@salesforce/schema/Account.Industry'
import ACCOUNT_SLA from '@salesforce/schema/Account.SLA__c'

export default class LoadRecordWithoutOPField extends LightningElement {

    @api recordId;

    fields = [ACCOUNT_NAME, ACCOUNT_PHONE, ACCOUNT_INDUSTRY, ACCOUNT_SLA];

    @wire (getRecord, {recordId: '$recordId', fields: '$fields'}) accountData;

    get name(){
        return getFieldValue(this.accountData.data, ACCOUNT_NAME);
    }
    get phone(){
        return getFieldValue(this.accountData.data, ACCOUNT_PHONE);
    }
    get industry(){
        return getFieldValue(this.accountData.data, ACCOUNT_INDUSTRY);
    }
    get sla(){
        return getFieldValue(this.accountData.data, ACCOUNT_SLA);
    }
}