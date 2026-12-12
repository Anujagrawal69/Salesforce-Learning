import { LightningElement } from 'lwc';

export default class ChildEventTrigger extends LightningElement {
    empDetails;
    get isEmpDetailsAvailable(){
        return this.empDetails == undefined? false: true
    }

    handleClick(){        
        this.empDetails = {empId: 2440829, empName: 'Anuj Agrawal'}
        const productEvent = new CustomEvent('productdetails', {
            detail: this.empDetails
        });
        
        this.dispatchEvent(productEvent);
    }
}