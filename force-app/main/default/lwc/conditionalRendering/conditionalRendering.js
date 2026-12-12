import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {
    showCartoons = true
    showDoraemon = false
    showSinchan = false
    showBen10 = false

    handle1(event){
        this.showDoraemon = true;
        this.showSinchan = false;
        this.showBen10 = false;
    }
    handle2(event){
        this.showDoraemon = false;
        this.showSinchan = true;
        this.showBen10 = false;
    }
    handle3(event){
        this.showDoraemon = false;
        this.showSinchan = false;
        this.showBen10 = true;
    }
}