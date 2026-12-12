import { LightningElement } from 'lwc';
//Form Factor
import DEVICEINFO from '@salesforce/client/formFactor';
//Internalization
import LANG from '@salesforce/i18n/lang';
import DIR from '@salesforce/i18n/dir';
import LOCALE from '@salesforce/i18n/locale';
import CURRENCY from '@salesforce/i18n/currency';
import TIMEZONE from '@salesforce/i18n/timeZone';
//User
import Id from '@salesforce/user/Id';
import isGuest from '@salesforce/user/isGuest';
//Permissions
import hasViewSetup from '@salesforce/userPermission/ViewSetup';
import hasPSAssigned from '@salesforce/customPermission/Custom_Permission';

export default class ImportUtility2 extends LightningElement {
    deviceInfo = DEVICEINFO;
    language = LANG;
    directionOfText = DIR;
    locale = LOCALE;
    currencyCode = CURRENCY;
    timeZone = TIMEZONE;
    userId = Id;
    isGuestUser = isGuest;
    get hasViewSetupPermission(){
        return hasViewSetup;
    }
    get hasCustomPermssionAssigned(){
        return hasPSAssigned == true?true:false;
    }
}