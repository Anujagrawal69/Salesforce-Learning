import { LightningElement } from 'lwc';
import JerryImage from '@salesforce/resourceUrl/Jerry_Image';
import SHOWINPROD from '@salesforce/label/c.Show_In_Prod';
import SVGONE from '@salesforce/resourceUrl/SVG_One';


export default class ImportUtility extends LightningElement {
    src = JerryImage;
    get showSvg(){
        return SVGONE;
    }

    get show(){
        return SHOWINPROD == 'true'? true:false;
    }
}