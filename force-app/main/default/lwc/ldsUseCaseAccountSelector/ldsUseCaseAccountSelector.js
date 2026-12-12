import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountHandler.getAccounts';
import getAccountById from '@salesforce/apex/AccountHandler.getAccountById';
import {publish, MessageContext} from 'lightning/messageService';
import ACCOUNT_CHANNEL from '@salesforce/messageChannel/accountMessageChannel__c';


export default class LdsUseCaseAccountSelector extends LightningElement {

    accountList;
    rawAccountsList;
    errorMessage;
    accountInfo;
    selectedAccountId = null;

    @wire(MessageContext) accountMessageContext;

    @wire(getAccounts)
    getAccountsDetails({data, error}){
        if(data){
            this.rawAccountsList = data;
            this.syncButtonStates();
        } else {
            this.errorMessage = error;
        }
    }

    selectAccountButtonHandler(event){
        const clickedId = event.currentTarget.dataset.id;
        this.selectedAccountId = this.selectedAccountId === clickedId ? null : clickedId;

        this.syncButtonStates();

        getAccountById({id: event.currentTarget.dataset.id})
        .then(data => {
            this.accountInfo = data;
            const payload = {
                accountInfo : this.accountInfo
            }
            publish(this.accountMessageContext, ACCOUNT_CHANNEL, payload);
        })
        .catch(error => {
            console.log('Imperative call to access account info failed!');
        })
    }

    syncButtonStates(){
        this.accountList = this.rawAccountsList.map((acc) => {
            const isSelected = acc.Id === this.selectedAccountId;
            return {
                ...acc,
                isSelected,
                buttonVariant: isSelected ? 'Outline' : 'Brand',
                buttonLabel: isSelected ? 'Close' : 'Open'
            }
        })
    }
}