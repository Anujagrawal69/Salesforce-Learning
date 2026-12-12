import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountHandler.getAccounts';

export default class WireUseCase2 extends LightningElement {
    accountList;
    errorMessage;

    @wire(getAccounts)
    filterAccountData({data, error}){
        if(data){
            this.accountList = data;
            this.errorMessage = 'No Error Found';
        } else {
            this.accountList = null;
            this.errorMessage = error;
        }
    }
}