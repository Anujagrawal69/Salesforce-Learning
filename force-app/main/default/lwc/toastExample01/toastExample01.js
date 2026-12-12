import { LightningElement } from 'lwc';
import createAccountWithName from '@salesforce/apex/ToastController.createAccountWithName';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';

export default class ToastExample01 extends LightningElement {
    accountName;

    accountNameHandler(event){
        this.accountName = event.target.value;
    }

    onCreateHandler(){
        if(this.accountName){
            createAccountWithName({accountName: this.accountName}).then(data => {
            this.showNotification('Successful!', 'Account has been created successfully.', 'success', 'pester');
        }).catch(error => {
            this.showNotification('Error!', 'Something went wrong' + error.body.message, 'error', 'dismissible');
        })
    } else {
        this.showNotification('Error!', 'Please enter account name', 'warning', 'sticky')
    }
    }

    showNotification(title, message, variant, mode){
        const notification = new ShowToastEvent({
            title: title, 
            message: message, 
            variant: variant,
            mode: mode
        })
        this.dispatchEvent(notification);
    }
}