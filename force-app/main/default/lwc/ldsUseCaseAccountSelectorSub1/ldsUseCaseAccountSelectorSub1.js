import { LightningElement, wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import ACCOUNT_CHANNEL from '@salesforce/messageChannel/accountMessageChannel__c';

export default class LdsUseCaseAccountSelectorSub1 extends LightningElement {

    accountInfo = null;
    dataReceived = false;
    subscribedLwc;

    @wire(MessageContext) accountMessageContext;

    connectedCallback(){
        this.subscribeToAccountPublisher();
    }

    subscribeToAccountPublisher(){
        this.subscribedLwc = subscribe(this.accountMessageContext, ACCOUNT_CHANNEL, (payload => this.handleAccountInfo(payload)))
    }

    handleAccountInfo(payload){
        if(this.accountInfo == null || this.accountInfo.Id != payload.accountInfo.Id){
            this.accountInfo = payload.accountInfo;
            this.dataReceived = true;
        } else {
            this.dataReceived = false;
            this.accountInfo = null;
        }
    }
}