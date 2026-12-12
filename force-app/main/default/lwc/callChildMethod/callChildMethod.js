import { LightningElement } from 'lwc';

export default class CallChildMethod extends LightningElement {

    handleCallChildMethod(event){
        this.template.querySelector('c-child-component-03').handleParentCall();
    }
}