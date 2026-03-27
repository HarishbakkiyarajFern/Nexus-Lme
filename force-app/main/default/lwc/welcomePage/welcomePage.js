import { LightningElement ,api} from 'lwc';

export default class WelcomePage extends LightningElement {
    @api recordId;
    handleClick() {
        console.log('hi');
    }
}