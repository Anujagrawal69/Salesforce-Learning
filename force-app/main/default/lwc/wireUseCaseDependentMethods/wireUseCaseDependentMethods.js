import { LightningElement, api, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import ACCOUNT_NAME from '@salesforce/schema/Account.Name';
import getContactUsingAccountName from '@salesforce/apex/ContactController.getContactUsingAccountName';

export default class WireUseCaseDependentMethods extends LightningElement {

    // Fetch Account Name.
    // Based on Account Name, List of Contacts associated to the related Account has to be shown on the Account Record. 

    @api recordId;
    fields = [ACCOUNT_NAME]
    accountName;
    errorMessage;
    contactList;

    @wire (getRecord, {recordId: '$recordId', fields: '$fields'})
    wiredAccount({data, error}){
        if(data){
            this.accountName = data.fields.Name.value;
        } else {
            this.errorMessage = error
        }
    }

    @wire (getContactUsingAccountName, {name: '$accountName'})
    fetchContacts({data, error}){
        if(data){
            this.contactList = data;
        } else {
        }
    }
}