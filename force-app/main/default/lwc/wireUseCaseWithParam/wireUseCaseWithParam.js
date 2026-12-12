import { LightningElement, wire } from 'lwc';
import getAccountsByIndustry from '@salesforce/apex/AccountHandler.getAccountsByIndustry';

export default class WireUseCaseWithParam extends LightningElement {

    accountList;
    errorMessage;
    industry = 'Energy'

    @wire(getAccountsByIndustry, {word : '$industry'})
    filterAccountsData({data, error}){
        try{
            if(data){
                this.accountList = data;
                this.errorMessage = 'No Error Found!'
            } else {
                this.accountList = null;
                this.errorMessage = error.body.message;
            }
        } catch(error){
            console.log('Unhandled Exception occured: ' + error);
        }
    }
}