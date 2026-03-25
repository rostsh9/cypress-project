import { CheckboxPage } from "../../pageObjects/checkboxPage";
import { RadioButtonPage } from "../../pageObjects/radioButtonsPage";
import { TextBoxPage } from "../../pageObjects/textBoxPage"; 

describe('DEMO QA', () => {
  context('Text Box tests', () => {
    beforeEach(() => {
      // cy.visit('/text-box');
      TextBoxPage.visit();
    });

    it('Set input values and validate', () => {
      TextBoxPage.fullNameField.type('Joe');
      TextBoxPage.emailField.type('random@email.com');
      TextBoxPage.currentAddressField.type('Address A');
      TextBoxPage.permanentAddressField.type('Address B');
      TextBoxPage.submitButton.click();
      TextBoxPage.nameOutput.should('have.text', 'Name:Joe');
      TextBoxPage.emailOutput.should('have.text', 'Email:random@email.com');
      TextBoxPage.currentAddressOutput.should('contain.text', 'Current Address :Address A');
      TextBoxPage.permanentAddressOutput.should('contain.text', 'Permananet Address :Address B');
    });

    it.only('Incorrect email format', () => {
      // Set email field to incorrect value
      TextBoxPage.emailField.type('xxx@yyy@zzz.com');
      // Click Submit button
      TextBoxPage.submitButton.click();
      // Validate the red border
      TextBoxPage.emailField.should('have.class', 'field-error');
    });
  });


  context('Check Box tests', () => {
    beforeEach(() => {
      CheckboxPage.visit();
    });

    it.only('xxx', () => {
      // Expand Home Folder
       //Check Desktop folder
      // Expand Documents folder
      // Expand Workspace folder  
      // Expand office
      // Expand downloads
      CheckboxPage.expandCheckbox('Home');
      CheckboxPage.expandCheckbox('Desktop');
      CheckboxPage.expandCheckbox('Documents');
      CheckboxPage.expandCheckbox('WorkSpace');
      CheckboxPage.expandCheckbox('Office');
      CheckboxPage.expandCheckbox('Downloads');

      // Check Notes
      // Check Angular
      // Check Private
      // Check Excel File.doc
      CheckboxPage.checkCheckbox('Notes');
      CheckboxPage.checkCheckbox('Angular');
      CheckboxPage.checkCheckbox('Private');
      CheckboxPage.checkCheckbox('Excel File.doc');
      
      // Validate that we see the message;
      // You have selected : notes angular private excelFile
      // First way: 
      CheckboxPage.resultsOutput.should(
        'contain.text', 
        'You have selected :notesangularprivateexcelFile'
      );

      //Second way:
      CheckboxPage.textSuccess.should('contain.text', 'notes');
      CheckboxPage.textSuccess.should('contain.text', 'angular');
      CheckboxPage.textSuccess.should('contain.text', 'private');
      CheckboxPage.textSuccess.should('contain.text', 'excelFile');
    });
  });


  context('Radio Button tests', () =>{
    beforeEach(() => {
      RadioButtonPage.visit();
    });

    it.only('Radio buttons', () => {
      // Click on Yes button
      RadioButtonPage.yesButton.click();
      // Validate that we sse the message:
      // You have selected Yes
      RadioButtonPage.textSuccessOutput.should('have.text', 'Yes');
      // Click on Impressive button
      RadioButtonPage.impressiveButton.click();
      // Validate that we see the message:
      // You have selected Imperessive
      RadioButtonPage.textSuccessOutput.should('have.text', 'Impressive');
      // Validate that the No button is disabled
      RadioButtonPage.noButton.should('have.class', 'disabled');
      RadioButtonPage.noButton.should('have.attr', 'disabled');
      RadioButtonPage.noButton.should('be.disabled');
    });
  });
});
