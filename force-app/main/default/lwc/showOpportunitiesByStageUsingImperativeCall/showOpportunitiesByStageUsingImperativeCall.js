import { LightningElement } from 'lwc';
import getOpportunitiesByStage from '@salesforce/apex/OpportunityController.getOpportunitiesByStage';

export default class ShowOpportunitiesByStageUsingImperativeCall extends LightningElement {
    opportunityList;
    errorMessage;
    stageName;
    
    handleStage(event){
        this.stageName = event.target.value;
    }

    searchOpportunity(){
        getOpportunitiesByStage({stage: this.stageName})
        .then(data => {
            this.opportunityList = data;
            console.log('No Error Found! Data Received!');
        })
        .catch(error => {
            this.errorMessage = error.body.message;
            console.log('An Error has been occurred!');
        })
    }
}