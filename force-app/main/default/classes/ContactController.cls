public with sharing class ContactController {
    public static void createContact(String firstName, String lastName, String email){
        Contact c = new Contact();
        if(!String.isBlank(lastName)){
            c.FirstName = firstName;
            c.LastName = lastName;
            c.Email = email;
            insert c;
        }
    }
}