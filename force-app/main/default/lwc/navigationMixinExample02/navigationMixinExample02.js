import { LightningElement } from 'lwc';
import {NavigationMixin} from 'lightning/navigation';

export default class NavigationMixinExample02 extends NavigationMixin(LightningElement) {

    handleLinkedInButton(){
        const pageRef = {
            type : 'standard__webPage',
            attributes: {
                url: 'https://www.linkedin.com'
            }
        }

        this[NavigationMixin.Navigate](pageRef);
    }
} 