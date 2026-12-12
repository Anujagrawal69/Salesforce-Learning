import { LightningElement } from 'lwc';

export default class ConditionalRendering02 extends LightningElement {

    show1 = false
    show2 = false

    handleClick1(event){
        this.show1 = !this.show1
    }

    handleClick2(event){
        this.show2 = !this.show2
    }
}