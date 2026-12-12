import { LightningElement, api, track } from 'lwc';

export default class ComponentOne extends LightningElement {
    @api name = 'Anuj Agrawal'
    @api team = 'Royal Challengers Bangluru'
    @track personality = {
        behaviour: 'Good', 
        height: '5 feet 4 inches'
    }
    @api tryTHIS = 'hahahaha'
}