import { LightningElement } from 'lwc';

export default class ComponentThree extends LightningElement {
    domain;
    name = 'Anuj Agrawal'
    age = 24
    gender = 'Male'

    onchangeHandler(event){
        this.domain = event.target.value;
        console.log('event target value:' + event.target.value)
        console.log('event detail value:' + event.detail.value)
        console.log('event target:' + event.target)
        console.log('event target:' + JSON.stringify(event.target))
        console.log('event detail:' + event.detail)
        console.log('event detail:' + JSON.stringify(event.detail))
    }   

    _calculatePoints;

    get calculatePoints(){
        return this._calculatePoints;
    }

    set calculatePoints(value){
        this._calculatePoints = value*10 > 1000 ? 5000 : value*10;
    }

    doSomething(event){
        this.calculatePoints = event.target.value;
    }

}