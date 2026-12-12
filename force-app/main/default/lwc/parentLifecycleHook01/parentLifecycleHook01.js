import { LightningElement } from 'lwc';

export default class ParentLifecycleHook01 extends LightningElement {
    isSmokingAllowed = true;
    
    constructor(){
        super();
        console.log('Parent - Constructor is called!')
    }
    connectedCallback(){
        console.log('Parent - Connected Callback is called!')
    }
    renderedCallback(){
        console.log('Parent - Rendered Callback is called!')
    }
    disconnectedCallback(){
        console.log('Parent - Component is disconnected!')
    }
    errorCallback(error, stack){
        console.log('Parent - ' + error + '----' + stack);
    }

    handleParentClick(){
        this.isSmokingAllowed = false;
    }
}