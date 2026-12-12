import { LightningElement} from 'lwc';
import getAccountsByIndustry from '@salesforce/apex/AccountHandler.getAccountsByIndustry';

export default class ShowAccountsByIndustryUsingImperative extends LightningElement {
    industry;
    accountList;
    errorMessage;

    handleAccountSearch(event){
        this.industry = event.target.value;
    }

    searchAccountByIndustry(){
        getAccountsByIndustry({word: this.industry})
        .then(data => {
            console.log('Data Received? ' + data)
            this.accountList = data;
        })
        .catch(error => {
            console.log('Error Received? ' + error)
            this.errorMessage = error.body.message;
        })
    }
}