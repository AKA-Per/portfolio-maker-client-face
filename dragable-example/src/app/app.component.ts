import { CdkDragDrop, transferArrayItem } from '@angular/cdk/drag-drop';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  section1Items = [
    { text: 'Item 1 - Section 1' },
    { text: 'Item 2 - Section 1' }
  ];

  section2Items = [
    { text: 'Item 1 - Section 2' },
    { text: 'Item 2 - Section 2' }
  ];

  drop(event: CdkDragDrop<any[]>, section: string) {
    console.log(section, "SECTION");
    console.log(event.previousContainer, event.container);
    // if (event.previousContainer === event.container) {
    //   return; // No need to transfer if the item was dropped in the same list
    // }
    console.log(section, "SECTION");
    console.log(event.previousContainer, event.container);
    
    
    // Transfer item to the new section
    if (section === 'section1') {
      transferArrayItem(event.previousContainer.data, this.section2Items, event.previousIndex, event.currentIndex);
    } else if (section === 'section2') {
      transferArrayItem(event.previousContainer.data, this.section1Items, event.previousIndex, event.currentIndex);
    }
  }
}
