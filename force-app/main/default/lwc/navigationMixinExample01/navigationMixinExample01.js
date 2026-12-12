import { LightningElement } from 'lwc';
import {NavigationMixin} from 'lightning/navigation';

export default class NavigationMixinExample01 extends NavigationMixin(LightningElement) {
    handleRecordPageClick(){
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                objectApiName: "Contact",
                recordId: "003ak000024e6fQAAQ",
                actionName: 'view'
            }
        })
    }
    handleListViewClick(){
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: "Contact",
                actionName: "list"
            },
            state: {
                filterName: 'BulkMessageContacts'
            }
        })
    }
    handleWebPageClick(){
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: "https://www.youtube.com/"
            }
        })
    }
}