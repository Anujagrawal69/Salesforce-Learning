import { LightningElement, api } from 'lwc';

export default class ContainerComponent extends LightningElement {
    @api productAvailable = false;
    @api productList;
    showProductCount = false;
    productCount;

    get productInStock(){
        return this.productAvailable == 'true'? true: false;
    }

    @api showProductCounts(){
        this.productCount = this.productList.length;
        this.showProductCount = !(this.showProductCount);
    }
}