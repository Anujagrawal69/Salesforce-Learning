import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountHandler.getAccounts';

export default class WireUseCase extends LightningElement {

    @wire (getAccounts)
    accountList;
}