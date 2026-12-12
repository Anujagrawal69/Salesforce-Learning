import { LightningElement } from 'lwc';

export default class LifecycleHooks01 extends LightningElement {
    name = 'Valentina Nappi'
    handleNameChange(){ 
        if(this.name == 'Valentina Nappi'){
            this.name = 'Ava Adams'
        } else 
        this.name = 'Valentina Nappi';
    }

    //below code is commented due to testing of different LWC. You can uncomment it. No worries!
    // constructor(){
    //     super();
    //     console.log('Constructor is called!')
    // }
    // connectedCallback(){
    //     console.log('Connected Callback is called!')
    // }
    // renderedCallback(){
    //     console.log('Rendered Callback is called!')
    // }
    // disconnectedCallback(){
    //     console.log('Component is disconnected!')
    // }
    // errorCallback(error, stack){
    //     console.log(error + '----' + stack);
    // }
}