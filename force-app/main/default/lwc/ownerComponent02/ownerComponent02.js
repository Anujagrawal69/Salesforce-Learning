import { LightningElement } from 'lwc';

export default class OwnerComponent02 extends LightningElement {
    productList = [
        {productId : 1, productName : "Lenovo Ideapad Slim 3", productRating: "High"},
        {productId : 2, productName : "Lenovo Thinkpadpad", productRating: "Medium"},
        {productId : 3, productName : "DELL Inc", productRating: "Low"}
    ]

    isAvailable;

    get isProductAvailable(){
        return this.productList.length == 0 ? false:true;
    }
}