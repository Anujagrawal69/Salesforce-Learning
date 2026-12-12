import { LightningElement, track } from 'lwc';

export default class DataBinding01 extends LightningElement {
    name = 'Ravi';
    currentDate = new Date();
    totalScore = 9;
    durationWatchedInHours = 50;

    gender;

    inputHandler(event){
        this.gender = event.target.value;
    }

    _minutesWatched = this.durationWatchedInHours*60;

    get minutesWatched(){
        return `The total minutes watched is ${this._minutesWatched}`;
    }

    set minutesWatched(value){
        this._minutesWatched = (value * 60) > 5000 ? 5000 : 1000;
    }

    handleSetter(event){
        this.minutesWatched = parseInt(event.target.value);
    }
}