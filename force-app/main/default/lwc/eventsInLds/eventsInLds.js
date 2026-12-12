import { LightningElement } from 'lwc';

export default class EventsInLds extends LightningElement {
    objectApiName='Case'
    onSubmitHandler(event){
        console.log('The Case record is created! ' + JSON.stringify(event.detail))
    }
    onSuccessHandler(event){
        alert('Case Created Successfully!' + JSON.stringify(event.detail));
    }
}