import { LightningElement, api } from 'lwc';

export default class LoadRecord extends LightningElement {
    @api recordId;
    objectApiName = "Account"
    fields = ['Name', 'Phone', 'Industry', 'SLA__c', 'CustomerPriority__c'];
}