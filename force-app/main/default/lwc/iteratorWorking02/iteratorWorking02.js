import { LightningElement } from 'lwc';

export default class IteratorWorking02 extends LightningElement {
    taskList = [
        {taskNumber: 1, taskName: 'Learn Salesforce Development', taskPriority: 'High'},
        {taskNumber: 2, taskName: 'Implement/Practise', taskPriority: 'Medium'},
        {taskNumber: 3, taskName: 'Prepare Notes', taskPriority: 'Low'}
    ]
}