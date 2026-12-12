public with sharing class ToastController {
    @AuraEnabled
    public static void createAccountWithName(String accountName){
        INSERT new Account(name = accountName);
    }
}
