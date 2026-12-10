import { Component } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { CharacterService } from '../services/character-service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AppFilterPipe } from '../pipes/app-filter-pipe';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelect, MatOption } from '@angular/material/select';

@Component({
  imports: [MatExpansionModule, AsyncPipe, MatFormFieldModule, MatIconModule, MatInputModule, AppFilterPipe, FormsModule, CommonModule, MatSelect, MatOption],
  selector: 'app-character-list',
  styleUrl: './character-list.css',
  templateUrl: './character-list.html',
})
export class CharacterList {

  url = 'https://api.disneyapi.dev/character';
  characterData$: Observable<any>;
  searchTerm: string = '';
  selectedValue: string = '';

  constructor(private characterService: CharacterService) {
    this.characterData$ = this.characterService.getData();
  }

  updateSelection(value: string) {
    this.selectedValue = value;
    this.characterService.setCategory(value);
    this.characterData$ = this.characterService.getData();

  }
 
  panelOpenState: any;
}
