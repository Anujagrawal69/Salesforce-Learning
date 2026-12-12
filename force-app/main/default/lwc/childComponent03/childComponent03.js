import { LightningElement, api } from 'lwc';

export default class ChildComponent03 extends LightningElement {

    isChildCalled = false;

    @api handleParentCall(){
        console.log("parent called the child method. :)");
        this.isChildCalled = !this.isChildCalled;
    }
}