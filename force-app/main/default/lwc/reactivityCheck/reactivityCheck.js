import { LightningElement } from 'lwc';

export default class ReactivityCheck extends LightningElement {
    myAddress = '305, Surya PG'

    myPersonalDetails = [
        {
            "id": 1, "secondMessage": "hello Bhai log",
            "someOtherDetails": [
                { "id": 1, "festivalName": "Makar Sakar Aunti" },
                { "id": 2, "festivalName": "holi" },
                { "id": 3, "festivalName": "Christmas" }
            ]
        }

    ]

    handleReactivity() {
        this.myAddress = '604, Sai Sharan PG'
        this.myPersonalDetails[0].secondMessage = "bolo bhai!"
        this.myPersonalDetails[0].someOtherDetails[1].festivalName = "Diwali"
    }
}