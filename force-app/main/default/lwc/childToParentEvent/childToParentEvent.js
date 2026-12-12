import { LightningElement } from 'lwc';

export default class ChildToParentEvent extends LightningElement {
    empDetails;

    isEventReceived = false;
    handleProductDetails(event){
        this.empDetails = event.detail;
        this.isEventReceived = true;
    }
}