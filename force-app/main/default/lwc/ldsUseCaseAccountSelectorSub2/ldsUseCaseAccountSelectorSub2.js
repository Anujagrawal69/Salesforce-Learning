import { LightningElement, wire } from 'lwc';
import {subscribe, MessageContext} from 'lightning/messageService';
import ACCOUNT_CHANNEL from '@salesforce/messageChannel/accountMessageChannel__c';

export default class LdsUseCaseAccountSelectorSub2 extends LightningElement {

    @wire(MessageContext) accountMessageContext;
    accountInfo;
    dataReceived = false;

    connectedCallback(){
        this.subscribeToAccountChannel();
    }

    subscribeToAccountChannel(){
        subscribe(this.accountMessageContext, ACCOUNT_CHANNEL, (payload)=> this.handlePayload(payload));
    }

    handlePayload(payload){
        if(this.accountInfo == null || this.accountInfo.Id != payload.accountInfo.Id){
            this.accountInfo = payload.accountInfo;
            this.dataReceived = true;
        } else {
            this.dataReceived = false;
            this.accountInfo = null;
        }
    }
}