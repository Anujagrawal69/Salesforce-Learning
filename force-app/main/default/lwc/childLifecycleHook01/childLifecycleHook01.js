import { LightningElement, api } from 'lwc';

export default class ChildLifecycleHook01 extends LightningElement {
    @api isSmokingAllowedAtHome;

    constructor(){
        super();
        console.log('Child - Constructor is called!')
    }
    connectedCallback(){
        console.log('Child - Connected Callback is called!')
    }
    renderedCallback(){
        console.log('Child - Rendered Callback is called!')
    }
    disconnectedCallback(){
        console.log('Child - Component is disconnected!')
    }
    errorCallback(error, stack){
        console.log('Child - ' + error + '----' + stack);
    }
}