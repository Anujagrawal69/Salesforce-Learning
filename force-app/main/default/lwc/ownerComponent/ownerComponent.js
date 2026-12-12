import { LightningElement } from 'lwc';

export default class OwnerComponent extends LightningElement {
    productList = [
        {id: '1', name: 'Samsung S25 FE', rating: '5/5'},
        {id: '2', name: 'Oppo Reno 14', rating: '4.7/5'},
        {id: '3', name: 'Vivo T4 Ultra', rating: '4.5/5'}
    ]

    handleContainerCall(){
        this.template.querySelector('c-container-component').showProductCounts();
    }
}