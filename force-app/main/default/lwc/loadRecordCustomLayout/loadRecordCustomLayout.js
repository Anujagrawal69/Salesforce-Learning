import { LightningElement , api} from 'lwc';

export default class LoadRecordCustomLayout extends LightningElement {
    @api recordId
    objectApiName = "Account"
}