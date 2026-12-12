import { LightningElement } from 'lwc';
import {NavigationMixin} from 'lightning/navigation';

export default class NavigationMixinExample03GenerateUrl extends NavigationMixin(LightningElement) {

    toastNotificationUrl;

    connectedCallback(){
        const pageRef = {
            type: 'standard__navItemPage',
            attributes: {
                apiName: 'Toast_Notification'
            }
        }
        this[NavigationMixin.GenerateUrl](pageRef)
        .then(url => {
            this.toastNotificationUrl = url;
        })
        .catch(error => {
            console.log('URL Generation Error!');
        })
    }
}